// ============================================================
// MODULE 06 — EXERCICES : Modules & Classes
// ============================================================

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — Classe Produit
// ---------------------------------------------------------
// Crée une classe Produit avec :
//   - constructor(nom, prix, stock)
//   - méthode appliquerRemise(pct) → diminue le prix
//   - getter disponible → true si stock > 0
//   - méthode toString() → "Laptop — 899€ (en stock)"

// TODO: écris la classe Produit
class Produit {
  // TODO: constructor
  // TODO: appliquerRemise
  // TODO: get disponible
  // TODO: toString
}

const laptop = new Produit("Laptop", 899, 5);
console.log(laptop.disponible);       // true
laptop.appliquerRemise(10);           // -10%
console.log(laptop.prix);             // 809.1
console.log(laptop.toString());       // "Laptop — 809.1€ (en stock)"

const rupture = new Produit("Casque", 49, 0);
console.log(rupture.disponible);      // false
console.log(rupture.toString());      // "Casque — 49€ (rupture)"


// ---------------------------------------------------------
// EXERCICE 2 🟡 Moyen — Classe Panier (héritage non requis)
// ---------------------------------------------------------
// Crée une classe Panier avec :
//   - constructor() → tableau interne d'articles vide
//   - ajouter(produit, quantite) → ajoute { produit, quantite }
//   - supprimer(nomProduit) → filtre le tableau
//   - get total() → somme des prix * quantités
//   - get nbArticles() → total des quantités
//   - afficher() → console.table des articles

// TODO: écris la classe Panier
class Panier {
  // TODO
}

const panier = new Panier();
panier.ajouter(laptop, 1);
panier.ajouter(rupture, 2);
console.log(panier.total);      // 809.1 + 49*2 = 907.1
console.log(panier.nbArticles); // 3
panier.afficher();
panier.supprimer("Casque");
console.log(panier.nbArticles); // 1


// ---------------------------------------------------------
// EXERCICE 3 🟡 Moyen — Sérialisation JSON
// ---------------------------------------------------------
// Sauvegarde le panier dans localStorage en JSON,
// puis recrée-le depuis le JSON.

// TODO: sauvegarde panier.articles en JSON dans localStorage
// TODO: relis depuis localStorage et affiche le total recalculé
// Note: après JSON.parse, les objets n'ont plus les MÉTHODES de classe
//       → tu dois re-créer les instances Produit

function sauvegarderPanier(panier) {
  // TODO: JSON.stringify + localStorage.setItem
}

function chargerPanier() {
  // TODO: localStorage.getItem + JSON.parse
  // TODO: recrée les instances Produit depuis les données brutes
  // TODO: retourne un nouveau Panier avec les articles rechargés
}


// ---------------------------------------------------------
// EXERCICE 4 🔴 Difficile — Classe d'erreur custom
// ---------------------------------------------------------
// Crée une classe StockInsuffisantError extends Error
// Modifie Panier.ajouter() pour lancer cette erreur
// si on essaie d'ajouter plus que le stock disponible

// TODO: classe StockInsuffisantError
class StockInsuffisantError extends Error {
  // TODO: constructor(produit, demandeé, disponible)
}

// TODO: modifie Panier.ajouter() pour vérifier le stock
// TODO: entoure l'appel d'un try/catch qui attrape StockInsuffisantError

try {
  panier.ajouter(laptop, 100); // laptop a 5 en stock → erreur
} catch (err) {
  // TODO: affiche un message clair si c'est StockInsuffisantError
}
