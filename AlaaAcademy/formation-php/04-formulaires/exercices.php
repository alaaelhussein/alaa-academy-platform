<?php
/**
 * Formation PHP — Module 04 : Formulaires & Superglobales — Exercices
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Exercices — Module 04</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.7}h1{color:#79c0ff}h2{color:#f0c419;margin:1.5rem 0 .5rem}.todo{background:#1e3a5f;border-left:3px solid #79c0ff;padding:.8rem;margin:.5rem 0;border-radius:4px}</style></head><body>";
echo "<h1>📝 Exercices — Module 04 : Formulaires</h1>";

// ── Ex 1 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 1 🟢 — Formulaire GET (recherche)</h2>";
echo "<div class='todo'>TODO : Créez un formulaire GET avec un champ de recherche 'q'.
Si \$_GET['q'] existe et n'est pas vide : affichez 'Recherche : &lt;valeur&gt;' (échappée XSS).
Sinon : affichez le formulaire.</div>";

// ── Ex 2 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 2 🟢 — Validation email + téléphone</h2>";
echo "<div class='todo'>TODO : Validez les entrées suivantes :
- email avec filter_var(FILTER_VALIDATE_EMAIL)
- téléphone français avec preg_match('/^(0|\+33)[1-9][0-9]{8}$/')
Testez avec : 'alice@test.com' + '0601020304' (valide) et 'pas_email' + '123' (invalide).</div>";

// ── Ex 3 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 3 🟡 — Formulaire POST avec validation complète</h2>";
echo "<div class='todo'>TODO : Traitez un formulaire de contact (si REQUEST_METHOD === POST) :
Champs : nom (3-50 cars), email, message (10-500 cars).
Affichez les erreurs ou 'Message envoyé !' si tout est valide.</div>";

// ── Ex 4 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 4 🟡 — Protection XSS</h2>";
echo "<div class='todo'>TODO : Affichez le contenu de \$_GET['input'] dans la page.
Testez avec : ?input=&lt;script&gt;alert('xss')&lt;/script&gt;
Montrez la version non échappée (danger) et la version sécurisée côte à côte.</div>";

// ── Ex 5 🔴 ───────────────────────────────────────────────
echo "<h2>Exercice 5 🔴 — Token CSRF</h2>";
echo "<div class='todo'>TODO : Implémentez un formulaire POST avec protection CSRF complète :
1. Générer un token avec bin2hex(random_bytes(32)) et le stocker en \$_SESSION
2. L'inclure dans le formulaire comme champ caché
3. Vérifier à la soumission avec hash_equals()
4. Régénérer le token après validation.</div>";

echo "</body></html>";
