<?php
/**
 * Formation PHP — Module 04 : Solutions Formulaires & Superglobales
 */
session_start();
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Solutions — Module 04</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.8}h1{color:#79c0ff}h2{color:#f0c419;margin:1.5rem 0 .5rem}.sol{background:#162116;border-left:3px solid #3fb950;padding:1rem;margin:.6rem 0;border-radius:6px}.expl{background:#1a1a2e;border-left:3px solid #8892be;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#b0b9e8}.warn{background:#2a1a1a;border-left:3px solid #f85149;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#ffa198}input,textarea{background:#161b22;border:1px solid #30363d;color:#e6edf3;padding:.5rem .8rem;border-radius:6px;font-family:monospace}button{background:#8892be;color:#0d1117;border:none;padding:.5rem 1rem;border-radius:6px;cursor:pointer;font-weight:700}</style></head><body>";
echo "<h1>✅ Solutions — Module 04 : Formulaires</h1>";

// ── Solution 1 — Recherche GET ─────────────────────────────
echo "<h2>Solution 1 🟢 — Formulaire GET</h2>";
$q = trim($_GET['q'] ?? '');
if ($q !== '') {
    // htmlspecialchars() OBLIGATOIRE : sans ça, une URL ?q=<script>... serait exécutée
    echo "<div class='sol'>Recherche : <strong>" . htmlspecialchars($q, ENT_QUOTES, 'UTF-8') . "</strong></div>";
    echo "<div class='expl'>🔍 ENT_QUOTES escape aussi les apostrophes — important pour les attributs HTML.</div>";
} else {
    echo "<div class='sol'><form method='GET'><input type='text' name='q' placeholder='Rechercher...'> <button type='submit'>🔍</button></form></div>";
}

// ── Solution 2 — Validation email + téléphone ─────────────
echo "<h2>Solution 2 🟢 — Validation email + téléphone</h2>";

function validerEmail(string $email): bool {
    // filter_var retourne l'email valide ou false
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

function validerTel(string $tel): bool {
    // Nettoyage des espaces et tirets
    $tel = preg_replace('/[\s\-.]/', '', $tel);
    // Regex : commence par 0 ou +33, suivi d'un chiffre 1-9, puis 8 chiffres
    return (bool)preg_match('/^(0|\+33)[1-9][0-9]{8}$/', $tel);
}

$tests = [
    ['alice@test.com', '0601020304'],
    ['pas_email',      '123'],
    ['bob@',           '+33612345678'],
];
echo "<div class='sol'>";
foreach ($tests as [$email, $tel]) {
    $eOk = validerEmail($email) ? '✓' : '✗';
    $tOk = validerTel($tel)     ? '✓' : '✗';
    echo htmlspecialchars("Email $eOk: $email | Tél $tOk: $tel") . "<br>";
}
echo "</div>";

// ── Solution 3 — Formulaire POST ──────────────────────────
echo "<h2>Solution 3 🟡 — Formulaire POST avec validation</h2>";
$erreurs = [];
$success = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['contact_form'])) {
    $nom     = trim($_POST['nom']     ?? '');
    $email   = trim($_POST['email']   ?? '');
    $message = trim($_POST['message'] ?? '');

    // Validation champ par champ
    if (strlen($nom) < 3 || strlen($nom) > 50)
        $erreurs['nom'] = "Nom : 3 à 50 caractères";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL))
        $erreurs['email'] = "Email invalide";
    if (strlen($message) < 10 || strlen($message) > 500)
        $erreurs['message'] = "Message : 10 à 500 caractères";

    if (empty($erreurs)) $success = true;
}

if ($success) {
    echo "<div class='sol'>✅ Message envoyé !</div>";
} elseif (!empty($erreurs)) {
    echo "<div class='warn'>" . htmlspecialchars(implode(' | ', $erreurs)) . "</div>";
}
echo "<div class='sol'>
<form method='POST'>
<input type='hidden' name='contact_form' value='1'>
<input type='text' name='nom' placeholder='Nom (3-50 cars)' style='display:block;margin:.4rem 0;width:100%'>
<input type='email' name='email' placeholder='Email' style='display:block;margin:.4rem 0;width:100%'>
<textarea name='message' placeholder='Message (10-500 cars)' rows='3' style='display:block;margin:.4rem 0;width:100%'></textarea>
<button type='submit'>Envoyer</button>
</form></div>";

// ── Solution 4 — XSS ──────────────────────────────────────
echo "<h2>Solution 4 🟡 — Protection XSS</h2>";
$input = $_GET['input'] ?? '<script>alert("xss")</script>';
echo "<div class='warn'>❌ Dangereux (ne PAS faire) :<br>";
// On montre ce qui se passerait avec echo directement
echo "echo \$input; → afficherait : " . htmlspecialchars($input) . " (serait du HTML exécutable)</div>";
echo "<div class='sol'>✅ Sécurisé :<br>";
echo htmlspecialchars($input, ENT_QUOTES, 'UTF-8') . "<br>";
echo "(les balises &lt;script&gt; sont transformées en entités HTML)</div>";
echo "<div class='expl'>🔍 Testez dans l'URL : ?input=&lt;script&gt;alert('xss')&lt;/script&gt;
La version sécurisée affiche le texte brut, pas un popup.</div>";

// ── Solution 5 — CSRF ─────────────────────────────────────
echo "<h2>Solution 5 🔴 — Token CSRF</h2>";
if (empty($_SESSION['csrf_demo'])) {
    $_SESSION['csrf_demo'] = bin2hex(random_bytes(32));
}
$token = $_SESSION['csrf_demo'];

$csrfSuccess = false;
$csrfError   = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['csrf_demo_form'])) {
    $tokenRecu = $_POST['csrf_token'] ?? '';
    if (!hash_equals($_SESSION['csrf_demo'], $tokenRecu)) {
        $csrfError = "Token CSRF invalide !";
    } else {
        $csrfSuccess = true;
        // Régénérer après chaque utilisation réussie
        $_SESSION['csrf_demo'] = bin2hex(random_bytes(32));
        $token = $_SESSION['csrf_demo'];
    }
}
if ($csrfSuccess) echo "<div class='sol'>✅ Formulaire CSRF validé avec succès !</div>";
if ($csrfError)   echo "<div class='warn'>❌ $csrfError</div>";
echo "<div class='sol'>
<form method='POST'>
<input type='hidden' name='csrf_demo_form' value='1'>
<input type='hidden' name='csrf_token' value='" . htmlspecialchars($token, ENT_QUOTES) . "'>
<button type='submit'>Envoyer (avec token CSRF)</button>
</form>
<small style='color:#6e7681;font-size:.78rem;display:block;margin-top:.5rem'>Token actuel : " . substr($token, 0, 16) . "...</small>
</div>";
echo "<div class='expl'>🔍 hash_equals() effectue une comparaison en temps constant pour éviter les
timing attacks (où mesurer le temps de comparaison révèle la longueur du token).</div>";

echo "</body></html>";
