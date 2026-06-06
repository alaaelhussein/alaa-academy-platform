<?php
/**
 * Formation PHP — Module 05 : Fichiers, Sessions & Cookies — Exercices
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Exercices — Module 05</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.7}h1{color:#f78166}h2{color:#f0c419;margin:1.5rem 0 .5rem}.todo{background:#1e2a1e;border-left:3px solid #f78166;padding:.8rem;margin:.5rem 0;border-radius:4px}</style></head><body>";
echo "<h1>📝 Exercices — Module 05 : Fichiers, Sessions &amp; Cookies</h1>";

// ── Ex 1 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 1 🟢 — Lecture/écriture de fichier</h2>";
echo "<div class='todo'>TODO : Créez un journal d'accès simple.
1. Lisez le fichier 'acces.log' s'il existe (file_get_contents).
2. Ajoutez une ligne : date('Y-m-d H:i:s') . ' — Visiteur'
3. Écrivez dans le fichier avec FILE_APPEND | LOCK_EX.
4. Affichez les 5 dernières lignes (array_slice + file()).
Bonus : utilisez fopen/fgets pour lire ligne par ligne.</div>";

// ── Ex 2 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 2 🟢 — Compteur de visites</h2>";
echo "<div class='todo'>TODO : Implémentez un compteur de visites persistant via fichier.
1. Lisez 'counter.txt' (0 si absent).
2. Incrémentez le compteur.
3. Sauvegardez avec file_put_contents().
4. Affichez 'Cette page a été visitée N fois.'
Indice : utilisez (int)file_get_contents() pour convertir.</div>";

// ── Ex 3 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 3 🟡 — Panier de session</h2>";
echo "<div class='todo'>TODO : Simulez un panier d'achat avec les sessions.
1. session_start() en premier.
2. Initialisez \$_SESSION['cart'] = [] si inexistant.
3. En GET : ?action=add&item=pomme ajoute au panier.
4. En GET : ?action=remove&item=pomme retire du panier.
5. En GET : ?action=clear vide le panier.
6. Affichez le contenu du panier avec count() et implode().
Attention : régénérez l'ID de session après action add (simulation).</div>";

// ── Ex 4 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 4 🟡 — Cookie de préférences</h2>";
echo "<div class='todo'>TODO : Gérez une préférence de thème via cookie.
1. Si POST : définissez un cookie 'theme' (valeurs: 'dark'|'light')
   - expires: 30 jours, path: '/', httponly: true, samesite: 'Lax'
2. Lisez \$_COOKIE['theme'] ?? 'dark' pour appliquer le thème.
3. Affichez un formulaire pour changer le thème.
4. Ajoutez un bouton 'Supprimer le cookie' (expires = passé).
Attention : setcookie() doit être appelé AVANT tout echo.</div>";

// ── Ex 5 🔴 ───────────────────────────────────────────────
echo "<h2>Exercice 5 🔴 — Système de connexion complet</h2>";
echo "<div class='todo'>TODO : Implémentez un mini-système de login sécurisé.
1. session_start() + régénération d'ID après connexion réussie.
2. Utilisateurs en dur : ['alice' => password_hash('1234', PASSWORD_DEFAULT), ...]
3. Vérification : password_verify(\$pwd, \$hash).
4. En session : stocker user_id, username, fingerprint.
5. Protéger une page 'dashboard' accessible uniquement si connecté.
6. Logout : vider \$_SESSION, supprimer cookie, session_destroy().
Bonus : vérifier le fingerprint (User-Agent + IP) à chaque requête.</div>";

echo "</body></html>";
