<?php
/**
 * Formation PHP — Module 01 : Les Bases
 * Solutions commentées
 *
 * Chaque ligne importante est expliquée avec le POURQUOI.
 */

echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'>";
echo "<title>Solutions — Module 01 PHP Bases</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.8}";
echo "h1{color:#8892be;margin-bottom:2rem}h2{color:#f0c419;margin:1.5rem 0 0.5rem}";
echo ".sol{background:#162116;border-left:3px solid #3fb950;padding:1rem 1.2rem;margin:0.8rem 0;border-radius:6px}";
echo ".expl{background:#1a1a2e;border-left:3px solid #8892be;padding:0.7rem 1rem;margin:0.4rem 0;border-radius:4px;font-size:0.9rem;color:#b0b9e8}";
echo "pre{background:#161b22;padding:1rem;border-radius:6px;overflow-x:auto;border:1px solid #30363d}";
echo "output{display:block;background:#0d1117;padding:0.8rem;border:1px solid #3fb95040;border-radius:4px;margin-top:0.4rem}";
echo "</style></head><body>";
echo "<h1>✅ Solutions — Module 01 : PHP Bases</h1>";

// ═══════════════════════════════════════════════════════
// SOLUTION 1 — Variables et var_dump()
// ═══════════════════════════════════════════════════════
echo "<h2>Solution 1 🟢 — Variables &amp; var_dump()</h2>";

$prenom      = "Alice";    // string entre guillemets simples ou doubles
$annee       = 2026;       // int — pas de guillemets, sinon ce serait une string
$pi          = 3.14159;    // float (PHP dit "double" dans gettype)
$estEtudiant = true;       // bool — true/false en minuscule, pas de guillemets
$rien        = null;       // null — la valeur "absence de valeur"

echo "<div class='expl'>🔍 var_dump() est préféré à echo pour le debug : il affiche le TYPE et la valeur.
print_r() est plus lisible pour les tableaux mais n'indique pas les types.</div>";

ob_start(); // capture la sortie pour l'afficher proprement
var_dump($prenom, $annee, $pi, $estEtudiant, $rien);
$output = ob_get_clean();
echo "<output>" . htmlspecialchars($output) . "</output>";

echo "<div class='expl'>🔍 gettype(\$pi) retourne 'double' (pas 'float') — héritage historique de PHP.
Dans le code, on dit 'float' (type hint) mais gettype() dit 'double'.</div>";

// ═══════════════════════════════════════════════════════
// SOLUTION 2 — Fonction parite()
// ═══════════════════════════════════════════════════════
echo "<h2>Solution 2 🟢 — Fonction parite()</h2>";

// Type hints (int $n) et return type (string) : PHP 7+ les valide strictement
// si declare(strict_types=1); est en tête du fichier.
function parite(int $n): string {
    // L'opérateur % donne le reste de la division entière.
    // $n % 2 === 0 signifie "divisible par 2 sans reste" → pair.
    // On utilise === 0 et non == 0 par principe de comparaison stricte.
    return $n % 2 === 0 ? 'pair' : 'impair';
}

$tests = [4, 7, 0, -3];
echo "<div class='sol'>";
foreach ($tests as $t) {
    echo htmlspecialchars("$t est " . parite($t)) . "<br>";
}
echo "</div>";

echo "<div class='expl'>🔍 -3 % 2 en PHP = -1 (le signe du résultat suit le dividende).
-1 !== 0 donc -3 est bien 'impair'. Correct !</div>";

// ═══════════════════════════════════════════════════════
// SOLUTION 3 — Table de multiplication
// ═══════════════════════════════════════════════════════
echo "<h2>Solution 3 🟢 — Table de multiplication</h2>";

// La boucle for : (init ; condition ; incrémentation)
// $i commence à 1 et s'arrête AVANT $i > 10, donc $i va de 1 à 10 inclus.
echo "<div class='sol'>";
for ($i = 1; $i <= 10; $i++) {
    // L'interpolation "${i}" dans une double-quoted string ou concaténation
    echo htmlspecialchars("$i × 7 = " . ($i * 7)) . "<br>";
}
echo "</div>";

echo "<div class='expl'>🔍 Les parenthèses autour de (\$i * 7) sont importantes : sans elles,
la concaténation (.) pourrait s'évaluer avant la multiplication selon la priorité des opérateurs.</div>";

// ═══════════════════════════════════════════════════════
// SOLUTION 4 — noteLettre()
// ═══════════════════════════════════════════════════════
echo "<h2>Solution 4 🟡 — Fonction noteLettre()</h2>";

function noteLettre(int $note): string {
    // match(true) évalue chaque branche jusqu'à trouver true.
    // Les conditions sont testées dans l'ordre : il faut donc commencer par la plus haute.
    // PHP 8 : si aucun bras ne correspond ET pas de default → UnhandledMatchError.
    return match(true) {
        $note >= 90 => 'A',
        $note >= 80 => 'B',
        $note >= 70 => 'C',
        $note >= 60 => 'D',
        default     => 'F',  // cas par défaut : tout ce qui est < 60
    };
}

$tests = [95, 83, 72, 65, 45];
echo "<div class='sol'>";
foreach ($tests as $n) {
    echo htmlspecialchars("Note $n → " . noteLettre($n)) . "<br>";
}
echo "</div>";

echo "<div class='expl'>🔍 match() est plus safe que switch() car :
- Il utilise === (comparaison stricte)
- Il exige de couvrir tous les cas (UnhandledMatchError si non)
- Il retourne une valeur (expression), pas des blocs de code</div>";

// ═══════════════════════════════════════════════════════
// SOLUTION 5 — FizzBuzz avec match
// ═══════════════════════════════════════════════════════
echo "<h2>Solution 5 🔴 — FizzBuzz avec match</h2>";

echo "<div class='sol'>";
$result = [];
for ($i = 1; $i <= 30; $i++) {
    // match(true) teste des expressions booléennes.
    // L'ordre est crucial : FizzBuzz AVANT Fizz et Buzz.
    // On cast (string)$i pour respecter le type de retour string dans les autres branches.
    $result[] = match(true) {
        $i % 15 === 0 => 'FizzBuzz',
        $i % 3  === 0 => 'Fizz',
        $i % 5  === 0 => 'Buzz',
        default       => (string)$i,
    };
}
echo htmlspecialchars(implode(' · ', $result));
echo "</div>";

echo "<div class='expl'>🔍 Pourquoi tester % 15 avant % 3 et % 5 ?
Si on teste % 3 en premier, les multiples de 15 afficheraient 'Fizz' seulement.
match() s'arrête au PREMIER bras vrai, donc l'ordre est déterminant.</div>";

echo "</body></html>";
