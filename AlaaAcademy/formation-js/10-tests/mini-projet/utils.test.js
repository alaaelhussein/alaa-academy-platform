// ============================================================
// MODULE 10 — Tests Unitaires avec Vitest
// npm install -D vitest  puis  npm test
// ============================================================
import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  additionner, diviser,
  validerEmail, validerAge,
  grouperPar, paginer,
  calculerTVA, calculerRemise,
  fetchUser,
} from './utils.js';

// ============================================================
// TESTS : Calculs de base
// ============================================================
describe('additionner', () => {
  it('additionne deux entiers positifs', () => {
    expect(additionner(2, 3)).toBe(5);
  });

  it('additionne avec un négatif', () => {
    expect(additionner(-5, 3)).toBe(-2);
  });

  it('additionne deux décimaux', () => {
    expect(additionner(0.1, 0.2)).toBeCloseTo(0.3); // pas toBe (flottant)
  });

  it('lance TypeError si les arguments ne sont pas des nombres', () => {
    expect(() => additionner("2", 3)).toThrow(TypeError);
    expect(() => additionner(null, 3)).toThrow("Nombres requis");
  });
});

describe('diviser', () => {
  it('divise correctement', () => {
    expect(diviser(10, 2)).toBe(5);
    expect(diviser(7, 2)).toBe(3.5);
  });

  it('lance une erreur pour division par zéro', () => {
    expect(() => diviser(10, 0)).toThrow("Division par zéro");
  });

  it('gère les négatifs', () => {
    expect(diviser(-10, 2)).toBe(-5);
  });
});

// ============================================================
// TESTS : Validation
// ============================================================
describe('validerEmail', () => {
  it('valide un email correct', () => {
    expect(validerEmail('alice@example.com')).toBe(true);
    expect(validerEmail('a+b@domain.co.uk')).toBe(true);
  });

  it('rejette les emails invalides', () => {
    expect(validerEmail('pas-un-email')).toBe(false);
    expect(validerEmail('manque@domaine')).toBe(false);
    expect(validerEmail('')).toBe(false);
  });

  it('retourne false si pas une string', () => {
    expect(validerEmail(42)).toBe(false);
    expect(validerEmail(null)).toBe(false);
  });
});

describe('validerAge', () => {
  it('valide un âge correct', () => {
    expect(validerAge(25)).toBe(true);
    expect(validerAge(0)).toBe(true);
    expect(validerAge(150)).toBe(true);
  });

  it('lance TypeError si pas un nombre', () => {
    expect(() => validerAge("25")).toThrow(TypeError);
    expect(() => validerAge(25.5)).toThrow(TypeError);
  });

  it('lance RangeError si hors limites', () => {
    expect(() => validerAge(-1)).toThrow(RangeError);
    expect(() => validerAge(151)).toThrow(RangeError);
  });
});

// ============================================================
// TESTS : Manipulation de données
// ============================================================
const produits = [
  { id: 1, categorie: 'info', nom: 'Laptop' },
  { id: 2, categorie: 'audio', nom: 'Casque' },
  { id: 3, categorie: 'info', nom: 'Souris' },
];

describe('grouperPar', () => {
  it('groupe par catégorie', () => {
    const result = grouperPar(produits, 'categorie');
    expect(result).toHaveProperty('info');
    expect(result).toHaveProperty('audio');
    expect(result.info).toHaveLength(2);
    expect(result.audio).toHaveLength(1);
  });

  it('retourne un objet vide si tableau vide', () => {
    expect(grouperPar([], 'categorie')).toEqual({});
  });
});

describe('paginer', () => {
  const data = Array.from({ length: 25 }, (_, i) => i + 1);

  it('retourne la première page correctement', () => {
    const { items, page, totalPages, hasNext, hasPrev } = paginer(data, 1, 10);
    expect(items).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(page).toBe(1);
    expect(totalPages).toBe(3);
    expect(hasNext).toBe(true);
    expect(hasPrev).toBe(false);
  });

  it('retourne la dernière page correctement', () => {
    const { items, hasNext } = paginer(data, 3, 10);
    expect(items).toEqual([21, 22, 23, 24, 25]);
    expect(hasNext).toBe(false);
  });

  it('lance RangeError si page < 1', () => {
    expect(() => paginer(data, 0)).toThrow(RangeError);
  });
});

// ============================================================
// TESTS : Calculs financiers
// ============================================================
describe('calculerTVA', () => {
  it('applique 20% de TVA par défaut', () => {
    expect(calculerTVA(100)).toBe(120);
    expect(calculerTVA(899)).toBe(1078.8);
  });

  it('applique un taux personnalisé', () => {
    expect(calculerTVA(100, 10)).toBe(110);
    expect(calculerTVA(100, 0)).toBe(100);
  });

  it('lance RangeError si prix négatif', () => {
    expect(() => calculerTVA(-10)).toThrow(RangeError);
  });
});

describe('calculerRemise', () => {
  it('applique une remise de 10%', () => {
    expect(calculerRemise(100, 10)).toBe(90);
  });

  it('gère une remise de 0%', () => {
    expect(calculerRemise(100, 0)).toBe(100);
  });

  it('gère une remise de 100%', () => {
    expect(calculerRemise(100, 100)).toBe(0);
  });

  it('lance RangeError si remise invalide', () => {
    expect(() => calculerRemise(100, -5)).toThrow(RangeError);
    expect(() => calculerRemise(100, 101)).toThrow(RangeError);
  });
});

// ============================================================
// TESTS ASYNC avec Mock fetch
// ============================================================
describe('fetchUser', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('retourne un utilisateur valide', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, name: 'Leanne Graham', email: 'leanne@example.com' }),
    });

    const user = await fetchUser(1);
    expect(user).toHaveProperty('name', 'Leanne Graham');
    expect(user).toHaveProperty('email');
    expect(fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1');
  });

  it('lance une erreur si utilisateur non trouvé', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
    });

    await expect(fetchUser(999)).rejects.toThrow('Utilisateur 999 non trouvé');
  });
});
