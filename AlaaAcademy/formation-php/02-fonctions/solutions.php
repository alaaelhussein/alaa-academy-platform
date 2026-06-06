<?php
/**
 * Formation PHP — Module 02 : Fonctions & Portée
 * Solutions commentées ligne par ligne
 */

echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Solutions — Module 02</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.8}";
echo "h1{color:#3fb950}h2{color:#f0c419;margin:1.5rem 0 0.5rem}";
echo ".sol{background:#162116;border-left:3px solid #3fb950;padding:1rem;margin:0.6rem 0;border-radius:6px}";
echo ".expl{background:#1a1a2e;border-left:3px solid #8892be;padding:0.7rem 1rem;margin:0.4rem 0;border-radius:4px;font-size:0.9rem;color:#b0b9e8}</style></head><body>";
echo "<h1>✅ Solutions — Module 02 : Fonctions</h1>";

// ── Solution 1 — Factorielle récursive ────────────────────
echo "<h2>Solution 1 🟢 — Factorielle récursive</h2>";

function factorielle(int $n): int {
    // Cas de base : 0! = 1 et 1! = 1 (évite une récursion infinie)
    if ($n <= 1) return 1;
    // Récursion : n! = n × (n-1)!
    // PHP maintient une pile d'appels — attention aux grandes valeurs de n
    return $n * factorielle($n - 1);
}

echo "<div class='sol'>";
foreach ([0, 1, 5, 10] as $n) {
    echo htmlspecialchars("factorielle($n) = " . factorielle($n)) . "<br>";
}
echo "</div>";
echo "<div class='expl'>🔍 La récursion nécessite un cas de base OBLIGATOIRE sinon PHP lance une Fatal Error (profondeur max).
Pour de très grandes valeurs, utilisez une boucle itérative ou la bibliothèque GMP.</div>";

// ── Solution 2 — Mémoïsation avec static ─────────────────
echo "<h2>Solution 2 🟢 — Mémoïsation fibonacci()</h2>";

function fibonacci(int $n): int {
    // static $cache est initialisé une SEULE fois au premier appel
    // Les appels suivants trouvent le cache déjà rempli
    static $cache = [];
    if (isset($cache[$n])) return $cache[$n]; // résultat déjà calculé → réponse immédiate

    // Cas de base : fib(0) = 0, fib(1) = 1
    if ($n <= 1) return $n;

    // On stocke dans le cache AVANT de retourner (mémoïsation)
    $cache[$n] = fibonacci($n - 1) + fibonacci($n - 2);
    return $cache[$n];
}

echo "<div class='sol'>";
foreach ([10, 20, 30] as $n) {
    echo htmlspecialchars("fibonacci($n) = " . fibonacci($n)) . "<br>";
}
echo "</div>";
echo "<div class='expl'>🔍 Sans mémoïsation, fibonacci(30) appelle la fonction ~2 millions de fois.
Avec static \$cache, chaque valeur n'est calculée qu'une seule fois → O(n) au lieu de O(2^n).</div>";

// ── Solution 3 — array_map + closure ─────────────────────
echo "<h2>Solution 3 🟡 — array_map + closure</h2>";

$prix   = [29.99, 49.99, 9.99, 149.00];
$remise = 0.15;

// array_map() applique la closure à chaque élément et retourne un NOUVEAU tableau
// La closure capture $remise par valeur (use) — la valeur est figée au moment de la définition
$prixReduits = array_map(
    fn($p) => round($p * (1 - $remise), 2),
    $prix
);

echo "<div class='sol'>";
foreach ($prix as $i => $p) {
    echo htmlspecialchars("$p€ → " . $prixReduits[$i] . "€ (-15%)") . "<br>";
}
echo "</div>";
echo "<div class='expl'>🔍 round(\$p * 0.85, 2) arrondit à 2 décimales.
array_map() préserve les clés (indices) du tableau original.
fn(\$p) => ... capture automatiquement \$remise (arrow function).</div>";

// ── Solution 4 — Currying ─────────────────────────────────
echo "<h2>Solution 4 🟡 — Currying manuel</h2>";

// Une fonction currifiée retourne une closure qui capture le premier argument
function multiplierPar(float $facteur): Closure {
    // fn() capture $facteur par valeur dans son scope
    return fn(float $n): float => $n * $facteur;
}

function diviserPar(float $diviseur): Closure {
    return fn(float $n): float => $n / $diviseur;
}

$fois3 = multiplierPar(3);
$div2  = diviserPar(2);

echo "<div class='sol'>";
echo htmlspecialchars("multiplierPar(3)(5) = " . $fois3(5)) . "<br>";
echo htmlspecialchars("diviserPar(2)(10) = " . $div2(10)) . "<br>";
echo htmlspecialchars("Chaîné : diviserPar(2)(multiplierPar(3)(10)) = " . $div2($fois3(10))) . "<br>";
echo "</div>";
echo "<div class='expl'>🔍 Le currying transforme f(a, b) en f(a)(b).
Avantage : créer des fonctions partiellement appliquées réutilisables (composabilité).</div>";

// ── Solution 5 — Pipeline ─────────────────────────────────
echo "<h2>Solution 5 🔴 — Pipeline de fonctions</h2>";

// ...$fns capture toutes les callables passées après $valeur
function pipeline(mixed $valeur, callable ...$fns): mixed {
    // array_reduce() réduit le tableau de fonctions en appliquant chacune à la valeur courante
    // L'accumulateur est la valeur transformée à chaque étape
    return array_reduce(
        $fns,
        fn($carry, $fn) => $fn($carry), // appliquer la fonction suivante à la valeur précédente
        $valeur // valeur initiale
    );
}

$result = pipeline(
    5,
    fn($x) => $x * 2,   // 10
    fn($x) => $x + 1,   // 11
    'strval'             // "11"
);

echo "<div class='sol'>";
echo htmlspecialchars("pipeline(5, ×2, +1, strval) = " . var_export($result, true)) . "<br>";
// Pipeline plus complexe
$text = pipeline(
    "  Bonjour, Monde !  ",
    'trim',
    'strtolower',
    fn($s) => str_replace(' ', '-', $s)
);
echo htmlspecialchars("pipeline texte → $text") . "<br>";
echo "</div>";
echo "<div class='expl'>🔍 array_reduce() applique séquentiellement chaque transformation.
C'est le pattern Unix pipe (cmd1 | cmd2 | cmd3) appliqué aux fonctions PHP.
Les fonctions built-in comme 'trim' et 'strtolower' sont valides comme callable.</div>";

echo "</body></html>";
