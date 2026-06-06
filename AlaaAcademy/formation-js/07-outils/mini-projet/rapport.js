// ============================================================
// MODULE 07 — Mini-Projet : Script de rapport Node.js
// Usage : node rapport.js
// ============================================================
const fs   = require('fs');
const path = require('path');

// Charger les données
const fichierDonnees = path.join(__dirname, 'donnees.json');
const produits = JSON.parse(fs.readFileSync(fichierDonnees, 'utf-8'));

const maintenant = new Date();
const dateStr = maintenant.toLocaleDateString('fr-FR');
const heureStr = maintenant.toLocaleTimeString('fr-FR');

// Calculs avec reduce, filter, map (révision modules précédents)
const totalArticles = produits.length;
const enStock       = produits.filter(p => p.stock > 0);
const enRupture     = produits.filter(p => p.stock === 0);
const totalUnites   = produits.reduce((acc, p) => acc + p.stock, 0);
const valeurTotale  = produits.reduce((acc, p) => acc + p.prix * p.stock, 0);
const prixMoyen     = Math.round(produits.reduce((acc, p) => acc + p.prix, 0) / totalArticles);

// Stats par catégorie
const parCategorie = produits.reduce((acc, p) => {
  if (!acc[p.categorie]) acc[p.categorie] = { nb: 0, valeur: 0 };
  acc[p.categorie].nb++;
  acc[p.categorie].valeur += p.prix * p.stock;
  return acc;
}, {});

// Construction du rapport texte
const separateur = '─'.repeat(50);

const lignesProduits = produits.map(p => {
  const dispo = p.stock > 0 ? `${p.stock} en stock` : '⚠ RUPTURE';
  return `  ${p.nom.padEnd(12)} ${String(p.prix + '€').padStart(6)}   ${dispo}`;
}).join('\n');

const lignesRupture = enRupture.length > 0
  ? enRupture.map(p => `  ▸ ${p.nom}`).join('\n')
  : '  Aucun produit en rupture.';

const lignesCategories = Object.entries(parCategorie)
  .map(([cat, { nb, valeur }]) => `  ${cat.padEnd(15)} ${nb} article(s)   ${valeur}€`)
  .join('\n');

const rapport = `
${separateur}
  RAPPORT INVENTAIRE
  Généré le ${dateStr} à ${heureStr}
${separateur}

RÉSUMÉ GLOBAL
  Total références    : ${totalArticles}
  En stock            : ${enStock.length}
  En rupture          : ${enRupture.length}
  Unités totales      : ${totalUnites}
  Valeur totale       : ${valeurTotale}€
  Prix moyen          : ${prixMoyen}€

${separateur}
DÉTAIL PAR PRODUIT
${lignesProduits}

${separateur}
PRODUITS EN RUPTURE
${lignesRupture}

${separateur}
RÉPARTITION PAR CATÉGORIE
${lignesCategories}

${separateur}
`.trim();

// Affichage console
console.log(rapport);
console.log('\n');

// Affichage tableau
console.log('📊 Vue tableau :');
console.table(produits.map(p => ({
  Nom:       p.nom,
  Prix:      `${p.prix}€`,
  Stock:     p.stock,
  Catégorie: p.categorie,
  Valeur:    `${p.prix * p.stock}€`,
})));

// Écrire le fichier rapport
const sortie = path.join(__dirname, 'rapport.txt');
fs.writeFileSync(sortie, rapport, 'utf-8');
console.log(`\n✅ Rapport sauvegardé : ${sortie}`);

// Écrire le rapport de rupture
const sortieRupture = path.join(__dirname, 'rapport_rupture.txt');
const contenuRupture = enRupture.length > 0
  ? `Ruptures de stock — ${dateStr}\n\n${enRupture.map(p => `- ${p.nom} (${p.categorie}) : ${p.prix}€`).join('\n')}`
  : `Aucune rupture — ${dateStr}`;
fs.writeFileSync(sortieRupture, contenuRupture, 'utf-8');
console.log(`✅ Rapport ruptures : ${sortieRupture}`);
