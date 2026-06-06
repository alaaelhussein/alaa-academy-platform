// ============================================================
// MODULE 10 — SOLUTIONS (copie dans un fichier .test.js)
// ============================================================
import { describe, it, expect, beforeEach } from 'vitest';
import { calculerTVA, validerEmail, grouperPar, paginer } from './mini-projet/utils.js';

// SOLUTION 1
describe('calculerTVA', () => {
  it('applique 20% par défaut', () => {
    expect(calculerTVA(100)).toBe(120);
  });
  it('applique un taux de 10%', () => {
    expect(calculerTVA(100, 10)).toBe(110);
  });
  it('lance RangeError si prix négatif', () => {
    expect(() => calculerTVA(-10)).toThrow(RangeError);
  });
});

// SOLUTION 2
describe('validerEmail', () => {
  it('valide un email correct', () => {
    expect(validerEmail('alice@example.com')).toBe(true);
  });
  it('rejette sans @', () => {
    expect(validerEmail('aliceexample.com')).toBe(false);
  });
  it('rejette sans domaine après le point', () => {
    expect(validerEmail('alice@example.')).toBe(false);
  });
  it('rejette si pas une string', () => {
    expect(validerEmail(123)).toBe(false);
    expect(validerEmail(null)).toBe(false);
  });
});

// SOLUTION 3
describe('grouperPar', () => {
  const data = [
    { nom: 'Alice', dept: 'RH' },
    { nom: 'Bob',   dept: 'Tech' },
    { nom: 'Carol', dept: 'RH' },
  ];

  it('groupe correctement par département', () => {
    const result = grouperPar(data, 'dept');
    expect(result.RH).toHaveLength(2);
    expect(result.Tech).toHaveLength(1);
    expect(result.RH[0].nom).toBe('Alice');
  });

  it('retourne {} pour un tableau vide', () => {
    expect(grouperPar([], 'dept')).toEqual({});
  });
});

// SOLUTION 4
describe('paginer', () => {
  const data = Array.from({ length: 25 }, (_, i) => i + 1);

  it('page 1 : hasNext=true, hasPrev=false', () => {
    const r = paginer(data, 1, 10);
    expect(r.hasNext).toBe(true);
    expect(r.hasPrev).toBe(false);
    expect(r.items[0]).toBe(1);
  });

  it('dernière page : hasNext=false', () => {
    expect(paginer(data, 3, 10).hasNext).toBe(false);
  });

  it('page 0 → RangeError', () => {
    expect(() => paginer(data, 0)).toThrow(RangeError);
  });
});

// SOLUTION 5
class Panier {
  #items = [];
  ajouter(p, qte = 1) {
    if (qte <= 0) throw new RangeError("Quantité invalide");
    const ex = this.#items.find(i => i.id === p.id);
    if (ex) ex.qte += qte; else this.#items.push({ ...p, qte });
  }
  supprimer(id) {
    const av = this.#items.length;
    this.#items = this.#items.filter(i => i.id !== id);
    return this.#items.length < av;
  }
  get total() { return this.#items.reduce((a, i) => a + i.prix * i.qte, 0); }
  get nbArticles() { return this.#items.reduce((a, i) => a + i.qte, 0); }
  vider() { this.#items = []; }
}

describe('Panier', () => {
  let panier;
  const laptop = { id: 1, nom: 'Laptop', prix: 900 };
  const souris = { id: 2, nom: 'Souris', prix: 30  };

  beforeEach(() => { panier = new Panier(); }); // réinitialise avant chaque test

  it('ajoute un produit', () => {
    panier.ajouter(laptop);
    expect(panier.total).toBe(900);
    expect(panier.nbArticles).toBe(1);
  });

  it('incrémente la quantité si produit déjà présent', () => {
    panier.ajouter(laptop);
    panier.ajouter(laptop);
    expect(panier.nbArticles).toBe(2);
    expect(panier.total).toBe(1800);
  });

  it('lance RangeError si qte <= 0', () => {
    expect(() => panier.ajouter(laptop, 0)).toThrow(RangeError);
    expect(() => panier.ajouter(laptop, -1)).toThrow(RangeError);
  });

  it('supprimer retourne true si produit existait', () => {
    panier.ajouter(laptop);
    expect(panier.supprimer(1)).toBe(true);
    expect(panier.supprimer(99)).toBe(false);
  });

  it('total est correct avec plusieurs produits', () => {
    panier.ajouter(laptop, 2);
    panier.ajouter(souris, 3);
    expect(panier.total).toBe(900 * 2 + 30 * 3); // 1890
  });

  it('vider remet total à 0', () => {
    panier.ajouter(laptop);
    panier.vider();
    expect(panier.total).toBe(0);
    expect(panier.nbArticles).toBe(0);
  });
});
