# Module 10 — Tests Unitaires

## Pourquoi tester ?

En production, les bugs coûtent cher. Un test unitaire :
- Vérifie qu'une fonction fait exactement ce qu'elle doit faire
- Te protège quand tu **modifies** du code (régression)
- Sert de **documentation vivante** du comportement attendu
- Exigé dans tous les projets pro / entretiens techniques

---

## 1. Outil : Vitest

Vitest = le testeur moderne pour les projets Vite/Node. Compatible Jest (même API).

```bash
npm create vite@latest mon-projet -- --template vanilla
cd mon-projet
npm install -D vitest
```

Dans `package.json` :
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "coverage": "vitest run --coverage"
  }
}
```

---

## 2. Anatomie d'un test

```js
// math.test.js
import { describe, it, expect } from 'vitest';
import { additionner, diviser } from './math.js';

describe('additionner', () => {
  it('additionne deux nombres positifs', () => {
    expect(additionner(2, 3)).toBe(5);
  });

  it('additionne avec un nombre négatif', () => {
    expect(additionner(-1, 3)).toBe(2);
  });
});

describe('diviser', () => {
  it('divise correctement', () => {
    expect(diviser(10, 2)).toBe(5);
  });

  it('lance une erreur si diviseur = 0', () => {
    expect(() => diviser(10, 0)).toThrow('Division par zéro');
  });
});
```

**Structure :**
- `describe()` — groupe de tests (une fonctionnalité)
- `it()` ou `test()` — un test individuel
- `expect(valeur)` — ce qu'on vérifie
- `.toBe()` — comparaison stricte

---

## 3. Les matchers essentiels

```js
// Égalité
expect(2 + 2).toBe(4);                      // ===
expect({ a: 1 }).toEqual({ a: 1 });         // deep equal (objets)
expect(val).not.toBe(null);                  // négation

// Types / présence
expect(val).toBeTruthy();
expect(val).toBeFalsy();
expect(val).toBeNull();
expect(val).toBeUndefined();
expect(val).toBeDefined();

// Nombres
expect(0.1 + 0.2).toBeCloseTo(0.3);        // pour les flottants
expect(5).toBeGreaterThan(3);
expect(5).toBeLessThanOrEqual(5);

// Strings
expect("bonjour").toContain("jour");
expect("hello").toMatch(/^h/);

// Tableaux
expect([1, 2, 3]).toContain(2);
expect([1, 2, 3]).toHaveLength(3);
expect([1, 2]).toEqual(expect.arrayContaining([1]));

// Fonctions / erreurs
expect(() => fn()).toThrow();
expect(() => fn()).toThrow('message exact');
expect(() => fn()).toThrow(TypeError);

// Async
await expect(fetchData()).resolves.toEqual({ ok: true });
await expect(fetchBad()).rejects.toThrow('404');
```

---

## 4. Tests asynchrones

```js
import { it, expect, vi } from 'vitest';

// Option 1 : async/await
it('fetche les données', async () => {
  const data = await fetchUsers();
  expect(data).toHaveLength(10);
  expect(data[0]).toHaveProperty('name');
});

// Option 2 : mock d'une API (ne pas faire de vrais appels en test)
it('affiche une erreur si fetch échoue', async () => {
  vi.spyOn(global, 'fetch').mockRejectedValueOnce(new Error('Network error'));
  await expect(fetchUsers()).rejects.toThrow('Network error');
  vi.restoreAllMocks();
});
```

---

## 5. Mocks & Spies

```js
import { vi } from 'vitest';

// Mock d'une fonction
const fn = vi.fn();
fn("arg1");
expect(fn).toHaveBeenCalledWith("arg1");
expect(fn).toHaveBeenCalledTimes(1);

// Mock d'un module
vi.mock('./utils.js', () => ({
  calculerTVA: vi.fn(() => 100),
}));

// Spy : surveille une vraie fonction sans la remplacer
const spy = vi.spyOn(console, 'log');
maFonction(); // appelle console.log à l'intérieur
expect(spy).toHaveBeenCalled();
spy.mockRestore();
```

---

## 6. Couverture de code (coverage)

```bash
npm run coverage
```

Génère un rapport indiquant quel % de ton code est couvert par les tests :
- **Lines** : lignes exécutées
- **Branches** : toutes les branches if/else testées
- **Functions** : fonctions testées

> En production : viser 70-80% minimum. 100% n'est pas toujours rentable.

---

## Résumé — les 5 règles des bons tests

1. **Un test = une chose** — teste un seul comportement par `it()`
2. **ARANGE / ACT / ASSERT** — prépare les données, exécute, vérifie
3. **Noms clairs** — `"diviser retourne une erreur si diviseur = 0"` pas `"test 3"`
4. **Indépendants** — l'ordre des tests ne doit pas compter
5. **Rapides** — pas de vrais appels réseau (utilise des mocks)
