// ============================================================
// MODULE 07 — SOLUTIONS (Node.js)
// node solutions.js
// ============================================================
const fs   = require('fs');
const path = require('path');

// SOLUTION 1 — console avancée
const donnees = [
  { produit: "Laptop",  prix: 899, stock: 5  },
  { produit: "Souris",  prix: 29,  stock: 42 },
  { produit: "Clavier", prix: 79,  stock: 0  },
];

console.log("Bienvenue dans le Module 07");
console.warn("⚠️ N'oublie pas de créer ton .gitignore !");
console.error("❌ Ceci est un exemple d'erreur simulée");
console.table(donnees);

console.time("boucle-million");
let somme = 0;
for (let i = 0; i < 1_000_000; i++) somme += i;
console.timeEnd("boucle-million");
console.log("Somme :", somme);


// SOLUTION 2 — lire donnees.json
const cheminDonnees = path.join(__dirname, 'mini-projet', 'donnees.json');
let produits = [];

if (fs.existsSync(cheminDonnees)) {
  const contenu = fs.readFileSync(cheminDonnees, 'utf-8');
  produits = JSON.parse(contenu);
  produits.forEach(p => {
    console.log(`${p.nom} : ${p.prix}€ (${p.stock} en stock)`);
  });
}


// SOLUTION 3 — générer rapport.txt
if (produits.length > 0) {
  const date = new Date().toLocaleDateString('fr-FR');
  const totalStock  = produits.reduce((acc, p) => acc + p.stock, 0);
  const valeurTotale = produits.reduce((acc, p) => acc + p.prix * p.stock, 0);

  const lignes = produits.map(p => `  - ${p.nom} : ${p.prix}€ (${p.stock} en stock)`).join('\n');

  const rapport = [
    `=== RAPPORT DU ${date} ===`,
    lignes,
    `  Total en stock : ${totalStock} unités`,
    `  Valeur totale  : ${valeurTotale}€`,
  ].join('\n');

  const sortie = path.join(__dirname, 'mini-projet', 'rapport.txt');
  fs.writeFileSync(sortie, rapport, 'utf-8');
  console.log("✅ Rapport généré :", sortie);
}


// SOLUTION 4 — dayjs (npm install dayjs d'abord)
try {
  const dayjs = require('dayjs');
  require('dayjs/locale/fr');
  dayjs.locale('fr');

  const maintenant    = dayjs();
  const dans30Jours   = maintenant.add(30, 'day');
  const debutAnnee    = dayjs().startOf('year');
  const joursDepuis   = maintenant.diff(debutAnnee, 'day');

  console.log("Aujourd'hui :", maintenant.format('DD MMMM YYYY'));
  console.log("Dans 30 jours :", dans30Jours.format('DD MMMM YYYY'));
  console.log(`Jours depuis le 1er janvier : ${joursDepuis}`);
} catch {
  console.warn("dayjs non installé — lance : npm install dayjs");
}
