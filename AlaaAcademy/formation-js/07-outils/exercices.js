// ============================================================
// MODULE 07 — EXERCICES : Outils & Environnement
// Exécute avec : node exercices.js
// ============================================================

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — console avancée
// ---------------------------------------------------------
// Utilise les différentes méthodes de console pour afficher :
//   - un message normal
//   - un warning
//   - une erreur
//   - un tableau de données avec console.table
//   - mesure le temps d'une boucle 1 million d'itérations

const donnees = [
  { produit: "Laptop",  prix: 899, stock: 5 },
  { produit: "Souris",  prix: 29,  stock: 42 },
  { produit: "Clavier", prix: 79,  stock: 18 },
];

// TODO: console.log, console.warn, console.error
// TODO: console.table(donnees)
// TODO: console.time / boucle / console.timeEnd


// ---------------------------------------------------------
// EXERCICE 2 🟢 Facile — lire un fichier JSON (Node.js)
// ---------------------------------------------------------
// Lis le fichier donnees.json (dans le même dossier)
// et affiche chaque entrée

// TODO: require('fs') et require('path')
// TODO: construis le chemin avec path.join(__dirname, 'donnees.json')
// TODO: readFileSync + JSON.parse
// TODO: boucle et affiche


// ---------------------------------------------------------
// EXERCICE 3 🟡 Moyen — générer un rapport texte
// ---------------------------------------------------------
// À partir du fichier donnees.json lu en exercice 2,
// génère un rapport.txt avec le format :
//   === RAPPORT DU JJ/MM/AAAA ===
//   - Laptop : 899€ (5 en stock)
//   - Souris  : 29€ (42 en stock)
//   Total en stock : 65 unités
//   Valeur totale : 4967€

// TODO: compose la chaîne rapport
// TODO: fs.writeFileSync('rapport.txt', rapport, 'utf-8')
// TODO: affiche "Rapport généré : rapport.txt"


// ---------------------------------------------------------
// EXERCICE 4 🟡 Moyen — utiliser dayjs (npm)
// ---------------------------------------------------------
// Installe dayjs : npm install dayjs
// Puis affiche :
//   - la date d'aujourd'hui au format "DD MMMM YYYY"
//   - la date dans 30 jours
//   - le nombre de jours depuis le 1er janvier de cette année

// TODO: const dayjs = require('dayjs');
// TODO: affiche les 3 dates


// ---------------------------------------------------------
// EXERCICE 5 🔴 Difficile — script autonome complet
// ---------------------------------------------------------
// Crée un script Node.js qui :
//   1. Lit donnees.json
//   2. Filtre les produits en rupture de stock (stock === 0)
//   3. Génère un rapport_rupture.txt avec ces produits
//   4. Affiche un résumé dans la console avec console.table

// TODO: combine tout ce que tu as appris
