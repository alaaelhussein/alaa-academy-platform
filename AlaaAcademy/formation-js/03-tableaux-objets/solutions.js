// ============================================================
// MODULE 03 — SOLUTIONS
// ============================================================

const produits = [
  { id: 1, nom: "Laptop",   prix: 899, categorie: "informatique" },
  { id: 2, nom: "Casque",   prix: 49,  categorie: "audio"        },
  { id: 3, nom: "Clavier",  prix: 79,  categorie: "informatique" },
  { id: 4, nom: "Souris",   prix: 29,  categorie: "informatique" },
  { id: 5, nom: "Enceinte", prix: 149, categorie: "audio"        },
  { id: 6, nom: "Webcam",   prix: 59,  categorie: "informatique" },
];

// SOLUTION 1 — filter
const produitsAbordables = produits.filter(p => p.prix < 100);
console.log(produitsAbordables.map(p => p.nom)); // ["Casque", "Clavier", "Souris", "Webcam"]

// SOLUTION 2 — map
const nomsEnMajuscules = produits.map(p => p.nom.toUpperCase());
console.log(nomsEnMajuscules);

// SOLUTION 3 — reduce + find
const panier = [2, 4, 6];
const totalPanier = panier.reduce((acc, id) => {
  const produit = produits.find(p => p.id === id); // trouve le produit
  return acc + (produit ? produit.prix : 0);
}, 0);
console.log("Total panier :", totalPanier); // 137

// SOLUTION 4 — Destructuring
for (const { nom, prix, categorie } of produits) {
  console.log(`${nom} → ${prix}€ (${categorie})`);
}

// SOLUTION 5 — Grouper par catégorie avec reduce
const parCategorie = produits.reduce((acc, produit) => {
  const cat = produit.categorie;
  if (!acc[cat]) acc[cat] = []; // crée le tableau si absent
  acc[cat].push(produit);
  return acc;
}, {});
console.log(parCategorie);

// BONUS — Spread
const laptop = produits[0];
const laptopEnPromo = { ...laptop, prix: 749, promo: true };
console.log(laptop);        // prix: 899
console.log(laptopEnPromo); // prix: 749, promo: true
