// ============================================================
// MODULE 03 — EXERCICES : Tableaux & Objets
// ============================================================

const produits = [
  { id: 1, nom: "Laptop",    prix: 899,  categorie: "informatique" },
  { id: 2, nom: "Casque",    prix: 49,   categorie: "audio"        },
  { id: 3, nom: "Clavier",   prix: 79,   categorie: "informatique" },
  { id: 4, nom: "Souris",    prix: 29,   categorie: "informatique" },
  { id: 5, nom: "Enceinte",  prix: 149,  categorie: "audio"        },
  { id: 6, nom: "Webcam",    prix: 59,   categorie: "informatique" },
];

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — filter
// ---------------------------------------------------------
// Filtre les produits dont le prix est inférieur à 100

// TODO: utilise .filter()
const produitsAbordables = // TODO

console.log(produitsAbordables);
// Attendu: Casque(49), Clavier(79), Souris(29), Webcam(59)


// ---------------------------------------------------------
// EXERCICE 2 🟢 Facile — map
// ---------------------------------------------------------
// Transforme le tableau de produits en tableau de NOMS en majuscules

// TODO: utilise .map()
const nomsEnMajuscules = // TODO

console.log(nomsEnMajuscules);
// Attendu: ["LAPTOP", "CASQUE", "CLAVIER", "SOURIS", "ENCEINTE", "WEBCAM"]


// ---------------------------------------------------------
// EXERCICE 3 🟡 Moyen — reduce
// ---------------------------------------------------------
// Calcule le prix total de tous les produits dans le panier
// Le panier contient les ids : [2, 4, 6]

const panier = [2, 4, 6]; // ids des produits

// TODO: trouve chaque produit par son id, puis calcule la somme totale
// Indice: combine .find() pour récupérer le produit, puis .reduce() pour sommer
const totalPanier = // TODO

console.log("Total panier :", totalPanier); // 49 + 29 + 59 = 137


// ---------------------------------------------------------
// EXERCICE 4 🟡 Moyen — Destructuring
// ---------------------------------------------------------
// Pour chaque produit, affiche "Laptop → 899€ (informatique)"
// en utilisant le destructuring dans la boucle

// TODO: boucle + destructuring
for (const produit of produits) {
  const { nom, prix, categorie } = // TODO
  console.log(`${nom} → ${prix}€ (${categorie})`);
}


// ---------------------------------------------------------
// EXERCICE 5 🔴 Difficile — Grouper par catégorie
// ---------------------------------------------------------
// Transforme le tableau en objet groupé par catégorie :
// {
//   informatique: [ {id:1,...}, {id:3,...}, ... ],
//   audio:        [ {id:2,...}, {id:5,...} ]
// }

// TODO: utilise .reduce() — l'accumulateur commence avec {}
const parCategorie = produits.reduce((acc, produit) => {
  // TODO: si acc[produit.categorie] n'existe pas, crée un tableau vide
  // TODO: pousse le produit dans acc[produit.categorie]
  // TODO: retourne acc
}, {});

console.log(parCategorie);


// ---------------------------------------------------------
// BONUS — Spread & Rest
// ---------------------------------------------------------
// Crée un nouveau produit en "fusionnant" un produit existant
// avec des nouvelles propriétés (sans modifier l'original)

const laptop = produits[0]; // { id:1, nom:"Laptop", prix:899, categorie:"informatique" }

// TODO: crée laptopEnPromo avec ...spread, en changeant le prix à 749 et ajoutant promo: true
const laptopEnPromo = // TODO

console.log(laptop);        // prix: 899 (non modifié)
console.log(laptopEnPromo); // prix: 749, promo: true
