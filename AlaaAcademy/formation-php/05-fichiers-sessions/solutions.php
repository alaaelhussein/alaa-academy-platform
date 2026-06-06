<?php
/**
 * Formation PHP — Module 05 : Solutions Fichiers, Sessions & Cookies
 */
session_start();

echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Solutions — Module 05</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.8}h1{color:#f78166}h2{color:#f0c419;margin:1.5rem 0 .5rem}.sol{background:#1e2a1e;border-left:3px solid #3fb950;padding:1rem;margin:.6rem 0;border-radius:6px}.expl{background:#1a1a2e;border-left:3px solid #8892be;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#b0b9e8}.warn{background:#2a1a1a;border-left:3px solid #f85149;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#ffa198}</style></head><body>";
echo "<h1>✅ Solutions — Module 05 : Fichiers, Sessions &amp; Cookies</h1>";

// ── Solution 1 — Journal d'accès ──────────────────────────
echo "<h2>Solution 1 🟢 — Lecture/écriture de fichier</h2>";

$logFile = sys_get_temp_dir() . '/formation_php_acces.log';

// FILE_APPEND évite d'écraser ; LOCK_EX verrouille pour les accès concurrents
file_put_contents($logFile, date('Y-m-d H:i:s') . " — Visiteur\n", FILE_APPEND | LOCK_EX);

// file() retourne un tableau de lignes, FILE_IGNORE_NEW_LINES supprime les \n
$lignes = file_exists($logFile) ? file($logFile, FILE_IGNORE_NEW_LINES) : [];
$dernieres = array_slice($lignes, -5); // les 5 dernières entrées

echo "<div class='sol'>📄 Dernières visites (fichier : " . basename($logFile) . ")<br>";
foreach ($dernieres as $ligne) {
    echo htmlspecialchars($ligne) . "<br>";
}
echo "(total : " . count($lignes) . " entrées)</div>";
echo "<div class='expl'>🔍 LOCK_EX = verrou exclusif — empêche la corruption du fichier si plusieurs requêtes écrivent simultanément. FILE_APPEND ajoute en fin de fichier sans écraser.</div>";

// Lecture ligne par ligne (grands fichiers)
echo "<div class='sol'><em>Lecture ligne par ligne avec fopen/fgets :</em><br>";
$handle = fopen($logFile, 'r');
if ($handle) {
    $n = 0;
    while (($ligne = fgets($handle)) !== false && $n < 3) {
        // fgets() retourne false en fin de fichier — la condition !== false est obligatoire
        echo htmlspecialchars(trim($ligne)) . "<br>";
        $n++;
    }
    fclose($handle); // toujours fermer la ressource pour libérer les descripteurs
}
echo "</div>";

// ── Solution 2 — Compteur de visites ─────────────────────
echo "<h2>Solution 2 🟢 — Compteur de visites</h2>";

$counterFile = sys_get_temp_dir() . '/formation_php_counter.txt';

// (int) convertit la chaîne en entier, 0 si fichier absent (file_get_contents retourne false)
$count = file_exists($counterFile) ? (int)file_get_contents($counterFile) : 0;
$count++;
// file_put_contents sans FLAG écrase le fichier — comportement voulu ici
file_put_contents($counterFile, $count, LOCK_EX);

echo "<div class='sol'>Cette page a été visitée <strong>$count</strong> fois.</div>";
echo "<div class='expl'>🔍 file_put_contents() sans FILE_APPEND remplace le contenu — idéal pour les compteurs. Avec FILE_APPEND, le compteur s'accumulerait à l'infini.</div>";

// ── Solution 3 — Panier de session ────────────────────────
echo "<h2>Solution 3 🟡 — Panier de session</h2>";

// Initialiser le panier uniquement s'il n'existe pas encore
if (!isset($_SESSION['cart'])) {
    $_SESSION['cart'] = [];
}

$action = $_GET['action'] ?? '';
$item   = htmlspecialchars(trim($_GET['item'] ?? ''), ENT_QUOTES);

if ($action === 'add' && $item !== '') {
    $_SESSION['cart'][] = $item;
    // session_regenerate_id(true) protège contre la session fixation
    // même pour des actions non-sensibles, c'est une bonne habitude
    // (true = supprimer l'ancienne session côté serveur)
    session_regenerate_id(true);
} elseif ($action === 'remove') {
    // array_search retourne la clé ou false — strict mode recommandé
    $key = array_search($item, $_SESSION['cart'], true);
    if ($key !== false) {
        array_splice($_SESSION['cart'], $key, 1);
    }
} elseif ($action === 'clear') {
    $_SESSION['cart'] = [];
}

$cartCount = count($_SESSION['cart']);
echo "<div class='sol'>";
echo "🛒 Panier ($cartCount article" . ($cartCount > 1 ? 's' : '') . ") : ";
echo $cartCount > 0 ? htmlspecialchars(implode(', ', $_SESSION['cart'])) : '<em>vide</em>';
echo "<br><small style='color:#6e7681'>Actions : ?action=add&amp;item=pomme | ?action=remove&amp;item=pomme | ?action=clear</small>";
echo "</div>";
echo "<div class='expl'>🔍 array_search() avec true (strict) évite les comparaisons de type : '0' === false serait faux en mode lâche. array_splice() modifie le tableau en place et réindexe — préférable à unset() qui crée des trous.</div>";

// ── Solution 4 — Cookie de préférences ───────────────────
echo "<h2>Solution 4 🟡 — Cookie de préférences</h2>";
// Note : setcookie() doit être avant echo — démo ici, pas fonctionnel car HTML déjà envoyé

$theme = $_COOKIE['theme'] ?? 'dark';
$themeLabel = $theme === 'dark' ? '🌙 Sombre' : '☀️ Clair';

echo "<div class='sol'>Thème actuel : <strong>$themeLabel</strong> (cookie 'theme' = " . htmlspecialchars($theme) . ")<br>";
echo "<pre style='margin:.5rem 0;font-size:.85rem'>// Dans un vrai script (avant tout echo) :
setcookie('theme', 'dark', [
    'expires'  =&gt; time() + 86400 * 30,   // 30 jours
    'path'     =&gt; '/',
    'secure'   =&gt; true,                    // HTTPS uniquement
    'httponly' =&gt; true,                    // inaccessible via JS — anti-XSS
    'samesite' =&gt; 'Lax',                   // Lax = OK pour navigations normales
]);

// Supprimer : date dans le passé
setcookie('theme', '', time() - 3600, '/');</pre></div>";
echo "<div class='warn'>⚠️ setcookie() doit être appelé AVANT tout echo/print. En PHP, les headers sont envoyés dès le premier caractère de sortie.</div>";
echo "<div class='expl'>🔍 httponly: true empêche document.cookie de lire ce cookie — protection cruciale contre le vol de session via XSS. samesite: 'Lax' autorise les cookies lors de clics de liens externes mais bloque les requêtes cross-site silencieuses (CSRF).</div>";

// ── Solution 5 — Système de connexion ────────────────────
echo "<h2>Solution 5 🔴 — Système de connexion complet</h2>";

// Utilisateurs en dur — en prod: requête SQL + password_verify()
// password_hash() utilise bcrypt par défaut (coût 10) — résistant aux attaques par force brute
$users = [
    'alice' => password_hash('1234', PASSWORD_DEFAULT),
    'bob'   => password_hash('secret', PASSWORD_DEFAULT),
];

$loginError = '';
$loginSuccess = false;
$loggedUser = $_SESSION['username'] ?? null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action5 = $_POST['action5'] ?? '';

    if ($action5 === 'login') {
        $username = trim($_POST['username'] ?? '');
        $password = $_POST['password'] ?? '';

        if (isset($users[$username]) && password_verify($password, $users[$username])) {
            // Régénérer l'ID AVANT d'écrire les données en session
            // Prévient la session fixation : un attaquant ne peut pas forcer un ID connu
            session_regenerate_id(true);

            $_SESSION['user_id']    = array_search($username, array_keys($users));
            $_SESSION['username']   = $username;
            // Empreinte du navigateur : lier la session au client spécifique
            $_SESSION['fingerprint'] = hash('sha256',
                ($_SERVER['HTTP_USER_AGENT'] ?? '') . '|' . ($_SERVER['REMOTE_ADDR'] ?? '')
            );
            $loggedUser = $username;
            $loginSuccess = true;
        } else {
            // Message générique : ne pas révéler si c'est le user ou le mot de passe qui est faux
            $loginError = "Identifiants incorrects";
        }
    } elseif ($action5 === 'logout') {
        // Déconnexion propre en 4 étapes obligatoires
        $_SESSION = [];                  // 1. Vider les variables
        if (ini_get('session.use_cookies')) {
            $p = session_get_cookie_params();
            // 2. Supprimer le cookie côté client (expiration dans le passé)
            setcookie(session_name(), '', time() - 42000,
                $p['path'], $p['domain'], $p['secure'], $p['httponly']);
        }
        session_destroy();               // 3. Supprimer le fichier session serveur
        session_start();                 // 4. Redémarrer une session vide propre
        $loggedUser = null;
    }
}

// Vérification du fingerprint (anti-hijacking)
if ($loggedUser && isset($_SESSION['fingerprint'])) {
    $currentFp = hash('sha256',
        ($_SERVER['HTTP_USER_AGENT'] ?? '') . '|' . ($_SERVER['REMOTE_ADDR'] ?? '')
    );
    if ($_SESSION['fingerprint'] !== $currentFp) {
        session_destroy();
        $loggedUser = null;
        echo "<div class='warn'>⚠️ Session compromise détectée — reconnexion requise.</div>";
    }
}

echo "<div class='sol'>";
if ($loginSuccess) {
    echo "✅ Connexion réussie ! Bonjour, <strong>" . htmlspecialchars($loggedUser) . "</strong> !<br>";
}
if ($loginError) {
    echo "<span style='color:#f85149'>❌ " . htmlspecialchars($loginError) . "</span><br>";
}

if ($loggedUser) {
    echo "🔒 Tableau de bord de <strong>" . htmlspecialchars($loggedUser) . "</strong><br>";
    echo "<small style='color:#6e7681'>Session ID : " . substr(session_id(), 0, 12) . "...</small><br><br>";
    echo "<form method='POST' style='display:inline'>
    <input type='hidden' name='action5' value='logout'>
    <button type='submit' style='background:#f85149;color:#fff;border:none;padding:.4rem .8rem;border-radius:6px;cursor:pointer'>Se déconnecter</button>
    </form>";
} else {
    echo "<form method='POST' style='margin-top:.5rem'>
    <input type='hidden' name='action5' value='login'>
    <input type='text' name='username' placeholder='Utilisateur (alice/bob)' style='background:#161b22;border:1px solid #30363d;color:#e6edf3;padding:.4rem .7rem;border-radius:6px;font-family:monospace;margin:.2rem 0;width:220px;display:block'>
    <input type='password' name='password' placeholder='Mot de passe (1234/secret)' style='background:#161b22;border:1px solid #30363d;color:#e6edf3;padding:.4rem .7rem;border-radius:6px;font-family:monospace;margin:.2rem 0;width:220px;display:block'>
    <button type='submit' style='background:#8892be;color:#0d1117;border:none;padding:.4rem .8rem;border-radius:6px;cursor:pointer;font-weight:700;margin-top:.3rem'>Se connecter</button>
    </form>";
}
echo "</div>";
echo "<div class='expl'>🔍 password_verify() est résistant aux timing attacks (temps constant). session_regenerate_id(true) après connexion est OBLIGATOIRE pour prévenir la session fixation. Le fingerprint (User-Agent + IP) détecte le vol de cookie de session.</div>";

echo "</body></html>";
