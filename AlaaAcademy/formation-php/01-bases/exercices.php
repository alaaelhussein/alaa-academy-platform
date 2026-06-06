<?php
/**
 * Formation PHP — Module 01 : Les Bases
 * Exercices pratiques
 *
 * Pour exécuter : php -S localhost:8000 (depuis le dossier 01-bases/)
 * Puis ouvrir : http://localhost:8000/exercices.php
 */

echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'>";
echo "<title>Exercices — Module 01 PHP Bases</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.7}";
echo "h1{color:#8892be;margin-bottom:2rem}h2{color:#f0c419;margin:1.5rem 0 0.5rem}";
echo ".todo{background:#1e3a5f;border-left:3px solid #79c0ff;padding:0.8rem 1rem;margin:0.5rem 0;border-radius:4px}";
echo ".result{background:#162116;border-left:3px solid #3fb950;padding:0.8rem 1rem;margin:0.5rem 0;border-radius:4px}";
echo ".warn{background:#2a1a1a;border-left:3px solid #f85149;padding:0.8rem 1rem;margin:0.5rem 0;border-radius:4px}</style>";
echo "</head><body>";
echo "<h1>🐘 Exercices — Module 01 : PHP Bases</h1>";

// ═══════════════════════════════════════════════════════
// EXERCICE 1 🟢 — Variables et var_dump()
// ═══════════════════════════════════════════════════════
echo "<h2>Exercice 1 🟢 — Variables &amp; var_dump()</h2>";
echo "<div class='todo'>TODO : Déclarez les variables suivantes puis affichez-les avec var_dump() :<br>
- \$prenom = votre prénom (string)<br>
- \$annee = l'année en cours (int)<br>
- \$pi = 3.14159 (float)<br>
- \$estEtudiant = true (bool)<br>
- \$rien = null</div>";

/* TODO : Déclarez vos variables ici */
// $prenom = ...;
// $annee  = ...;
// $pi     = ...;
// $estEtudiant = ...;
// $rien   = ...;

/* TODO : Affichez-les avec var_dump() */
// var_dump($prenom, $annee, $pi, $estEtudiant, $rien);

echo "<div class='warn'>⚠️ Décommentez les lignes TODO et complétez les valeurs !</div>";

// ═══════════════════════════════════════════════════════
// EXERCICE 2 🟢 — Fonction parite()
// ═══════════════════════════════════════════════════════
echo "<h2>Exercice 2 🟢 — Fonction parite()</h2>";
echo "<div class='todo'>TODO : Écrivez une fonction parite(\$n) qui retourne la chaîne 'pair' ou 'impair'.<br>
Testez avec : 4, 7, 0, -3</div>";

/* TODO : Déclarez la fonction */
// function parite(int $n): string {
//     /* Utilisez l'opérateur modulo % */
// }

/* TODO : Testez la fonction */
// $tests = [4, 7, 0, -3];
// foreach ($tests as $t) {
//     echo $t . " est " . parite($t) . "<br>";
// }

// ═══════════════════════════════════════════════════════
// EXERCICE 3 🟢 — Table de multiplication
// ═══════════════════════════════════════════════════════
echo "<h2>Exercice 3 🟢 — Table de multiplication</h2>";
echo "<div class='todo'>TODO : Affichez la table de multiplication de 7 (de 1×7 à 10×7).<br>
Utilisez une boucle for et la concaténation de chaînes.</div>";

/* TODO : Boucle for */
// for ($i = 1; $i <= 10; $i++) {
//     echo "$i × 7 = " . ($i * 7) . "<br>";
// }

// ═══════════════════════════════════════════════════════
// EXERCICE 4 🟡 — Fonction noteLettre()
// ═══════════════════════════════════════════════════════
echo "<h2>Exercice 4 🟡 — Fonction noteLettre()</h2>";
echo "<div class='todo'>TODO : Écrivez noteLettre(\$note) qui retourne A (90+), B (80+), C (70+), D (60+), F (en dessous).<br>
Testez avec : 95, 83, 72, 65, 45</div>";

/* TODO : Utilisez if/elseif/else ou match */
// function noteLettre(int $note): string {
//
// }

// ═══════════════════════════════════════════════════════
// EXERCICE 5 🔴 — FizzBuzz avec match
// ═══════════════════════════════════════════════════════
echo "<h2>Exercice 5 🔴 — FizzBuzz avec match</h2>";
echo "<div class='todo'>TODO : Affichez FizzBuzz de 1 à 30 mais en utilisant match() au lieu de if.<br>
Astuce : match(true) { condition => résultat, ... }</div>";

/* TODO : FizzBuzz avec match(true) */
// for ($i = 1; $i <= 30; $i++) {
//     echo match(true) {
//         /* condition fizzbuzz */
//         /* condition fizz */
//         /* condition buzz */
//         default => (string)$i
//     } . " ";
// }

echo "</body></html>";
