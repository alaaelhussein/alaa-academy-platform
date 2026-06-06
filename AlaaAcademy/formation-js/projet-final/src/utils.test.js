// ============================================================
// utils.test.js — Tests du projet final (MODULE 10)
// npm test
// ============================================================
import { describe, it, expect } from 'vitest';
import {
  formatPrix,
  formatMarketCap,
  formatVariation,
  classeVariation,
  determinerCategorie,
  trierActifs,
  filtrerActifs,
} from './utils.js';

describe('formatPrix', () => {
  it('formate un prix > 1000 sans décimales', () => {
    expect(formatPrix(45000)).toContain('45');
    expect(formatPrix(45000)).toContain('$');
  });

  it('formate un prix entre 1 et 1000 avec 2 décimales', () => {
    expect(formatPrix(1.23)).toContain('1');
    expect(formatPrix(1.23)).toContain('$');
  });

  it('formate un micro-prix avec 6 décimales', () => {
    expect(formatPrix(0.000123)).toContain('$');
  });

  it('retourne — si valeur invalide', () => {
    expect(formatPrix(NaN)).toBe('—');
    expect(formatPrix(null)).toBe('—');
    expect(formatPrix('abc')).toBe('—');
  });
});

describe('formatVariation', () => {
  it('affiche + pour une valeur positive', () => {
    expect(formatVariation(5.23)).toBe('+5.23%');
  });

  it('affiche - pour une valeur négative', () => {
    expect(formatVariation(-2.5)).toBe('-2.50%');
  });

  it('affiche +0.00% pour zéro', () => {
    expect(formatVariation(0)).toBe('+0.00%');
  });

  it('retourne — si invalide', () => {
    expect(formatVariation(NaN)).toBe('—');
    expect(formatVariation(null)).toBe('—');
  });
});

describe('classeVariation', () => {
  it('retourne positif pour > 0', () => {
    expect(classeVariation(5)).toBe('positif');
  });

  it('retourne negatif pour < 0', () => {
    expect(classeVariation(-3)).toBe('negatif');
  });

  it('retourne neutre pour 0', () => {
    expect(classeVariation(0)).toBe('neutre');
  });

  it('retourne neutre si invalide', () => {
    expect(classeVariation(NaN)).toBe('neutre');
  });
});

describe('formatMarketCap', () => {
  it('formate en T$ pour les trillions', () => {
    expect(formatMarketCap(1.2e12)).toContain('T$');
  });

  it('formate en B$ pour les milliards', () => {
    expect(formatMarketCap(500e9)).toContain('B$');
  });

  it('formate en M$ pour les millions', () => {
    expect(formatMarketCap(5e6)).toContain('M$');
  });

  it('retourne — si invalide', () => {
    expect(formatMarketCap(null)).toBe('—');
  });
});

describe('determinerCategorie', () => {
  it('retourne crypto pour bitcoin', () => {
    expect(determinerCategorie('bitcoin')).toBe('crypto');
  });

  it('retourne autre pour un id inconnu', () => {
    expect(determinerCategorie('sp500')).toBe('autre');
  });
});

describe('trierActifs', () => {
  const actifs = [
    { id: 'a', nom: 'A', symbole: 'AA', marketCap: 100, variation: 5 },
    { id: 'b', nom: 'B', symbole: 'BB', marketCap: 500, variation: -2 },
    { id: 'c', nom: 'C', symbole: 'CC', marketCap: 250, variation: 10 },
  ];

  it('trie par marketCap décroissant par défaut', () => {
    const sorted = trierActifs(actifs);
    expect(sorted[0].id).toBe('b');
    expect(sorted[2].id).toBe('a');
  });

  it('trie par variation croissant', () => {
    const sorted = trierActifs(actifs, 'variation', 'asc');
    expect(sorted[0].id).toBe('b'); // -2 en premier
  });

  it('ne modifie pas le tableau original', () => {
    const original = [...actifs];
    trierActifs(actifs, 'marketCap');
    expect(actifs).toEqual(original);
  });
});

describe('filtrerActifs', () => {
  const actifs = [
    { id: 'bitcoin',  nom: 'Bitcoin',  symbole: 'BTC' },
    { id: 'ethereum', nom: 'Ethereum', symbole: 'ETH' },
    { id: 'dogecoin', nom: 'Dogecoin', symbole: 'DOGE' },
  ];

  it('filtre par nom', () => {
    expect(filtrerActifs(actifs, 'bit')).toHaveLength(1);
    expect(filtrerActifs(actifs, 'bit')[0].id).toBe('bitcoin');
  });

  it('filtre par symbole', () => {
    expect(filtrerActifs(actifs, 'eth')).toHaveLength(1);
  });

  it('est insensible à la casse', () => {
    expect(filtrerActifs(actifs, 'BTC')).toHaveLength(1);
  });

  it('retourne tout si terme vide', () => {
    expect(filtrerActifs(actifs, '')).toHaveLength(3);
  });

  it('retourne [] si aucun résultat', () => {
    expect(filtrerActifs(actifs, 'zzz')).toHaveLength(0);
  });
});
