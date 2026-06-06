<?php
/**
 * Formation PHP — Module 03 : Solutions Tableaux & Chaînes
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Solutions — Module 03</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.8}h1{color:#f0c419}h2{color:#f0c419;margin:1.5rem 0 .5rem}.sol{background:#162116;border-left:3px solid #3fb950;padding:1rem;margin:.6rem 0;border-radius:6px}.expl{background:#1a1a2e;border-left:3px solid #8892be;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#b0b9e8}</style></head><body>";
echo "<h1>✅ Solutions — Module 03 : Tableaux &amp; Chaînes</h1>";

// ── Solution 1 ────────────────────────────────────────────
echo "<h2>Solution 1 🟢 — Prénoms</h2>";
$prenoms = ['Alice', 'Bob', 'alice', 'CHARLIE', 'bob', 'Diana'];
// strtolower normalise la casse avant la déduplication
$normalises = array_map('strtolower', $prenoms);
// array_unique compare en mode string — dépend de la casse, d'où la normalisation
$uniques = array_unique($normalises);
// sort() réindexe et trie
sort($uniques);
echo "<div class='sol'>" . htmlspecialchars(implode(', ', $uniques)) . "</div>";
echo "<div class='expl'>🔍 array_map('strtolower', ...) applique la fonction built-in strtolower à chaque élément.
Les fonctions PHP sont des callables valides (chaîne de caractères).</div>";

// ── Solution 2 ────────────────────────────────────────────
echo "<h2>Solution 2 🟢 — Notes</h2>";
$notes = ['Alice'=>18, 'Bob'=>12, 'Charlie'=>15, 'Diana'=>9, 'Eve'=>17];
$moyenne = array_sum($notes) / count($notes);
// array_search() retourne la clé de la valeur trouvée
$maxNom = array_search(max($notes), $notes);
$minNom = array_search(min($notes), $notes);
echo "<div class='sol'>";
echo htmlspecialchars("Moyenne : " . round($moyenne, 2)) . "<br>";
echo htmlspecialchars("Meilleure : $maxNom (" . max($notes) . "/20)") . "<br>";
echo htmlspecialchars("Plus faible : $minNom (" . min($notes) . "/20)") . "<br>";
echo "</div>";

// ── Solution 3 ────────────────────────────────────────────
echo "<h2>Solution 3 🟡 — Catalogue produits</h2>";
$produits = [
    ['nom'=>'PHP Book',  'prix'=>29.99, 'categorie'=>'livre'],
    ['nom'=>'Clavier',   'prix'=>89.99, 'categorie'=>'hardware'],
    ['nom'=>'MySQL Book','prix'=>24.99, 'categorie'=>'livre'],
    ['nom'=>'Souris',    'prix'=>49.99, 'categorie'=>'hardware'],
];
// array_filter conserve les clés — array_values réindexe
$livres = array_values(array_filter($produits, fn($p) => $p['categorie'] === 'livre'));
// array_map retourne un nouveau tableau sans modifier l'original
$hardwareReduit = array_map(fn($p) => [...$p, 'prix' => round($p['prix'] * 0.80, 2)],
    array_filter($produits, fn($p) => $p['categorie'] === 'hardware'));
$total = array_reduce($produits, fn($carry, $p) => $carry + $p['prix'], 0);
echo "<div class='sol'>";
echo "Livres : " . htmlspecialchars(implode(', ', array_column($livres, 'nom'))) . "<br>";
foreach (array_values($hardwareReduit) as $h) {
    echo htmlspecialchars("{$h['nom']} → {$h['prix']}€ (-20%)") . "<br>";
}
echo htmlspecialchars("Total panier : " . round($total, 2) . "€") . "<br>";
echo "</div>";

// ── Solution 4 ────────────────────────────────────────────
echo "<h2>Solution 4 🟡 — Parser CSV</h2>";
$csv = "nom,age,ville\nAlice,30,Paris\nBob,25,Lyon\nCharlie,35,Marseille";
$lignes = explode("\n", $csv);         // découper par ligne
$entetes = explode(",", array_shift($lignes)); // première ligne = en-têtes
$tableau = array_map(
    fn($ligne) => array_combine($entetes, explode(",", $ligne)),
    $lignes
);
echo "<div class='sol'>";
foreach ($tableau as $personne) {
    echo htmlspecialchars("{$personne['nom']} ({$personne['age']} ans, {$personne['ville']})") . "<br>";
}
echo "</div>";
echo "<div class='expl'>🔍 array_combine(clés, valeurs) crée un tableau associatif à partir de deux tableaux.
array_shift() retire et retourne le PREMIER élément (modifie \$lignes en place).</div>";

// ── Solution 5 ────────────────────────────────────────────
echo "<h2>Solution 5 🔴 — array_group_by()</h2>";
// PHP n'a pas de fonction native group_by — on l'implémente avec reduce
function array_group_by(array $tableau, string $cle): array {
    return array_reduce(
        $tableau,
        function (array $groups, array $item) use ($cle): array {
            // Si la clé de groupe n'existe pas encore, initialiser à []
            $groupKey = $item[$cle] ?? 'sans_cle';
            $groups[$groupKey][] = $item;  // [] ajoute en fin du tableau du groupe
            return $groups;
        },
        [] // accumulateur initial : tableau vide
    );
}

$groupes = array_group_by($produits, 'categorie');
echo "<div class='sol'>";
foreach ($groupes as $cat => $items) {
    $noms = implode(', ', array_column($items, 'nom'));
    echo htmlspecialchars("$cat : $noms") . "<br>";
}
echo "</div>";
echo "<div class='expl'>🔍 array_reduce() est la clé : l'accumulateur \$groups est un tableau qui se remplit.
\$groups[\$groupKey][] ajoute l'élément au sous-tableau du groupe courant.
C'est le pattern 'group by' que font les BDD en SQL.</div>";

echo "</body></html>";
