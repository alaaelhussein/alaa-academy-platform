// ============================================================
// MODULE 10 — EXERCICES : Tests Unitaires
// Crée un fichier exercices.test.js et écris les tests dedans
// npm install -D vitest  puis  npm test
// ============================================================

// ---------------------------------------------------------
// Les fonctions à tester sont dans mini-projet/utils.js
// Importe-les : import { ... } from './mini-projet/utils.js'
// ---------------------------------------------------------

// EXERCICE 1 🟢 Facile — Écrire 3 tests pour calculerTVA
// TODO: describe('calculerTVA', () => {
//   it('... taux 20% par défaut', ...)
//   it('... taux personnalisé 10%', ...)
//   it('... lance erreur si prix négatif', ...)
// })


// EXERCICE 2 🟢 Facile — Tester validerEmail
// TODO: au moins 4 tests :
//   - email valide
//   - sans @
//   - sans domaine
//   - pas une string


// EXERCICE 3 🟡 Moyen — Tester grouperPar
// Crée ton propre tableau de données
// et teste que le groupement est correct


// EXERCICE 4 🟡 Moyen — Tester paginer
// TODO: teste :
//   - page 1 correcte (items, hasNext=true, hasPrev=false)
//   - dernière page (hasNext=false)
//   - page invalide (page=0) → RangeError


// EXERCICE 5 🔴 Difficile — Tester une classe
// Écris des tests pour cette classe :

class Panier {
  #items = [];

  ajouter(produit, qte = 1) {
    if (qte <= 0) throw new RangeError("Quantité invalide");
    const existant = this.#items.find(i => i.id === produit.id);
    if (existant) existant.qte += qte;
    else this.#items.push({ ...produit, qte });
  }

  supprimer(id) {
    const avant = this.#items.length;
    this.#items = this.#items.filter(i => i.id !== id);
    return this.#items.length < avant; // true si supprimé
  }

  get total() {
    return this.#items.reduce((acc, i) => acc + i.prix * i.qte, 0);
  }

  get nbArticles() {
    return this.#items.reduce((acc, i) => acc + i.qte, 0);
  }

  vider() { this.#items = []; }
}

// TODO: describe('Panier', () => {
//   it('ajouter un produit', ...)
//   it('ajouter le même produit deux fois incrémente la quantité', ...)
//   it('lance RangeError si qte <= 0', ...)
//   it('supprimer retourne true si produit existait', ...)
//   it('total est correct', ...)
//   it('vider remet total à 0', ...)
// })
