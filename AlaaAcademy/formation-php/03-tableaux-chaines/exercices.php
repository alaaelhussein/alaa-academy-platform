<?php
/**
 * Formation PHP — Module 03 : Tableaux & Chaînes
 * Exercices — php -S localhost:8000 puis http://localhost:8000/exercices.php
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Exercices — Module 03</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.7}h1{color:#f0c419}h2{color:#f0c419;margin:1.5rem 0 .5rem}.todo{background:#1e3a5f;border-left:3px solid #79c0ff;padding:.8rem;margin:.5rem 0;border-radius:4px}</style></head><body>";
echo "<h1>📦 Exercices — Module 03 : Tableaux &amp; Chaînes</h1>";

// ── Ex 1 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 1 🟢 — Prénoms (sort, unique, implode)</h2>";
echo "<div class='todo'>TODO : Partant du tableau de prénoms suivant :
\$prenoms = ['Alice', 'Bob', 'alice', 'CHARLIE', 'bob', 'Diana'];
1. Normalisez en minuscules avec array_map()
2. Supprimez les doublons avec array_unique()
3. Triez par ordre alphabétique avec sort()
4. Affichez le résultat avec implode(', ', ...)</div>";

// ── Ex 2 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 2 🟢 — Notes (moyenne, min, max)</h2>";
echo "<div class='todo'>TODO : \$notes = ['Alice'=>18, 'Bob'=>12, 'Charlie'=>15, 'Diana'=>9, 'Eve'=>17];
Calculez et affichez : la moyenne, la note min et max avec le nom de l'étudiant associé.</div>";

// ── Ex 3 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 3 🟡 — Catalogue produits</h2>";
echo "<div class='todo'>TODO : \$produits = [
  ['nom'=>'PHP Book', 'prix'=>29.99, 'categorie'=>'livre'],
  ['nom'=>'Clavier',  'prix'=>89.99, 'categorie'=>'hardware'],
  ['nom'=>'MySQL Book','prix'=>24.99,'categorie'=>'livre'],
  ['nom'=>'Souris',   'prix'=>49.99, 'categorie'=>'hardware'],
];
1. Filtrer les livres uniquement avec array_filter()
2. Appliquer -20% sur les hardware avec array_map()
3. Calculer le total du panier avec array_reduce()</div>";

// ── Ex 4 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 4 🟡 — Parser un CSV</h2>";
echo "<div class='todo'>TODO : Parsez cette chaîne CSV en tableau associatif :
\$csv = 'nom,age,ville\nAlice,30,Paris\nBob,25,Lyon\nCharlie,35,Marseille';
Résultat attendu : [['nom'=>'Alice','age'=>'30','ville'=>'Paris'], ...]</div>";

// ── Ex 5 🔴 ───────────────────────────────────────────────
echo "<h2>Exercice 5 🔴 — array_group_by()</h2>";
echo "<div class='todo'>TODO : Implémentez array_group_by(array \$tableau, string \$cle): array
qui groupe les éléments par la valeur de \$cle.
Exemple : grouper les produits par 'categorie'
→ ['livre'=>[...], 'hardware'=>[...]]</div>";

echo "</body></html>";
