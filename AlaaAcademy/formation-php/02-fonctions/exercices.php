<?php
/**
 * Formation PHP — Module 02 : Fonctions & Portée
 * Exercices pratiques
 * Démarrage : php -S localhost:8000 puis http://localhost:8000/exercices.php
 */

echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Exercices — Module 02</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.7}";
echo "h1{color:#3fb950}h2{color:#f0c419;margin:1.5rem 0 0.5rem}";
echo ".todo{background:#1e3a5f;border-left:3px solid #79c0ff;padding:0.8rem;margin:0.5rem 0;border-radius:4px}";
echo ".result{background:#162116;border-left:3px solid #3fb950;padding:0.8rem;margin:0.5rem 0;border-radius:4px}</style></head><body>";
echo "<h1>⚙️ Exercices — Module 02 : Fonctions</h1>";

// ── Ex 1 🟢 — Factorielle récursive ──────────────────────
echo "<h2>Exercice 1 🟢 — Factorielle récursive</h2>";
echo "<div class='todo'>TODO : Écrivez factorielle(int \$n): int de façon récursive.<br>
factorielle(0) = 1, factorielle(5) = 120. Testez 0, 1, 5, 10.</div>";

// function factorielle(int $n): int {
//     /* Cas de base : factorielle(0) = 1 */
//     /* Sinon : n * factorielle(n - 1) */
// }

// ── Ex 2 🟢 — Closure avec mémoïsation ───────────────────
echo "<h2>Exercice 2 🟢 — Mémoïsation avec static</h2>";
echo "<div class='todo'>TODO : Créez une fonction fibonacci(int \$n): int qui mémoïse ses résultats avec static \$cache = [].<br>
Testez fibonacci(10), fibonacci(20), fibonacci(30).</div>";

// function fibonacci(int $n): int {
//     static $cache = [];
//     if (isset($cache[$n])) return $cache[$n];
//     /* Cas de base et appel récursif */
//     /* Stocker dans $cache[$n] avant de retourner */
// }

// ── Ex 3 🟡 — array_map + closure ────────────────────────
echo "<h2>Exercice 3 🟡 — array_map + closure</h2>";
echo "<div class='todo'>TODO : Appliquez une remise de 15% à chaque prix avec array_map() et une closure.<br>
\$prix = [29.99, 49.99, 9.99, 149.00]<br>
Affichez les prix originaux et les prix réduits côte à côte.</div>";

// $prix = [29.99, 49.99, 9.99, 149.00];
// $remise = 0.15;
// $prixReduits = array_map(/* closure */, $prix);

// ── Ex 4 🟡 — Currying manuel ─────────────────────────────
echo "<h2>Exercice 4 🟡 — Currying manuel</h2>";
echo "<div class='todo'>TODO : Implémentez une fonction curry qui retourne une fonction :
multiplierPar(3)(5) doit retourner 15.
diviserPar(2)(10) doit retourner 5.</div>";

// function multiplierPar(float $facteur): Closure {
//     return fn(float $n) => /* ... */;
// }

// ── Ex 5 🔴 — Pipeline de transformations ────────────────
echo "<h2>Exercice 5 🔴 — Pipeline de fonctions</h2>";
echo "<div class='todo'>TODO : Créez pipeline(mixed \$valeur, callable ...\$fns): mixed qui applique chaque fonction à la valeur précédente.
Exemple : pipeline(5, fn(\$x) => \$x * 2, fn(\$x) => \$x + 1, 'strval') → '11'</div>";

// function pipeline(mixed $valeur, callable ...$fns): mixed {
//     foreach ($fns as $fn) {
//         /* appliquer $fn à $valeur */
//     }
//     return $valeur;
// }

echo "</body></html>";
