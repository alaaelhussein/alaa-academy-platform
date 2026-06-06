<?php
/**
 * Formation PHP — Module 08 : Solutions API REST
 * Ce fichier génère une page HTML explicative.
 * La vraie API demo est dans mini-projet/solution.php
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Solutions — Module 08</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.8}h1{color:#3fb950}h2{color:#f0c419;margin:1.5rem 0 .5rem}.sol{background:#0d2016;border-left:3px solid #3fb950;padding:1rem;margin:.6rem 0;border-radius:6px}.expl{background:#161b22;border-left:3px solid #3fb950;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#b0b9e8}pre{white-space:pre-wrap;margin:0;font-size:.83rem}</style></head><body>";
echo "<h1>✅ Solutions — Module 08 : API REST</h1>";

// ── Solution 1 — Hello World ───────────────────────────────
echo "<h2>Solution 1 🟢 — Hello World API</h2>";
echo "<div class='sol'><pre>// api/hello.php
header('Content-Type: application/json; charset=utf-8');
http_response_code(200);
echo json_encode([
    'message'   =&gt; 'Bonjour !',
    'timestamp' =&gt; time(),
    'version'   =&gt; '1.0',
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);</pre></div>";
$ex1 = ['message' => 'Bonjour !', 'timestamp' => time(), 'version' => '1.0'];
echo "<div class='sol'>Résultat : <code>" . htmlspecialchars(json_encode($ex1)) . "</code></div>";
echo "<div class='expl'>🔍 JSON_UNESCAPED_UNICODE permet d'envoyer 'Bonjour !' au lieu de 'Bonjour \\u00a0!' — les caractères UTF-8 restent lisibles. JSON_PRETTY_PRINT ajoute l'indentation (utile en dev, désactiver en prod pour réduire la taille).</div>";

// ── Solution 2 — Router ────────────────────────────────────
echo "<h2>Solution 2 🟢 — Router simple</h2>";
echo "<div class='sol'><pre>// index.php
\$method   = \$_SERVER['REQUEST_METHOD'];
\$path     = parse_url(\$_SERVER['REQUEST_URI'], PHP_URL_PATH);
\$segments = array_values(array_filter(explode('/', \$path))); // ['api','users','42']

\$users = [
    ['id'=>1,'nom'=>'Alice','email'=>'alice@example.com'],
    ['id'=>2,'nom'=>'Bob',  'email'=>'bob@example.com'],
    ['id'=>3,'nom'=>'Eve',  'email'=>'eve@example.com'],
];

match(true) {
    \$method==='GET'  &amp;&amp; \$segments====['api','users']
        =&gt; respond(200, ['data'=&gt;\$users]),
    \$method==='GET'  &amp;&amp; \$segments[0]==='api' &amp;&amp; \$segments[1]==='users' &amp;&amp; isset(\$segments[2])
        =&gt; handleGetUser((int)\$segments[2], \$users),
    \$method==='POST' &amp;&amp; \$segments====['api','users']
        =&gt; handleCreateUser(),
    default =&gt; respond(404, ['error'=&gt;'Route non trouvée']),
};</pre></div>";
echo "<div class='expl'>🔍 array_filter() supprime les segments vides créés par les slashes de début/fin. array_values() réindexe pour que les comparaisons === fonctionnent. match(true) avec des conditions complexes est plus lisible que des if/elseif imbriqués.</div>";

// ── Solution 3 — Validation ────────────────────────────────
echo "<h2>Solution 3 🟡 — Validation + codes HTTP</h2>";
echo "<div class='sol'><pre>function handleCreateProduct(): never {
    \$raw = file_get_contents('php://input'); // corps brut de la requête
    \$data = json_decode(\$raw, true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        respond(400, ['error' =&gt; 'JSON invalide']);
    }

    \$errors = [];
    \$name  = trim(\$data['name'] ?? '');
    \$price = \$data['price'] ?? null;

    if (strlen(\$name) &lt; 3 || strlen(\$name) &gt; 100)
        \$errors[] = 'name : 3 à 100 caractères requis';
    if (!\is_numeric(\$price) || (float)\$price &lt;= 0)
        \$errors[] = 'price : nombre positif requis';

    if (\$errors) respond(422, ['errors' =&gt; \$errors]);

    \$id = rand(100, 999); // simuler un INSERT
    header('Location: /api/products/' . \$id); // 201 inclut toujours Location
    respond(201, ['id' =&gt; \$id, 'name' =&gt; \$name, 'price' =&gt; (float)\$price]);
}</pre></div>";
echo "<div class='expl'>🔍 422 Unprocessable Entity (et non 400) signifie que le JSON est valide syntaxiquement mais que les données échouent la validation métier. 400 = JSON malformé ou requête incompréhensible. Le header Location avec 201 indique l'URL de la ressource créée.</div>";

// ── Solution 4 — Auth Bearer ───────────────────────────────
echo "<h2>Solution 4 🟡 — Authentification Bearer</h2>";
echo "<div class='sol'><pre>function requireAuth(): string {
    // Apache peut masquer Authorization — utiliser aussi HTTP_AUTHORIZATION
    \$headers = getallheaders();
    \$auth = \$headers['Authorization'] ?? \$_SERVER['HTTP_AUTHORIZATION'] ?? '';

    if (!preg_match('/^Bearer\s+(.+)\$/i', \$auth, \$m)) {
        respond(401, ['error' =&gt; 'Token Bearer manquant']);
    }
    \$tokens = ['tok-abc123' =&gt; 'alice', 'tok-def456' =&gt; 'bob'];
    // Utiliser hash_equals pour comparaison en temps constant (anti timing-attack)
    foreach (\$tokens as \$tok =&gt; \$user) {
        if (hash_equals(\$tok, \$m[1])) return \$user;
    }
    respond(401, ['error' =&gt; 'Token invalide']);
}

// Usage :
\$currentUser = requireAuth(); // bloque si non authentifié
respond(200, ['user' =&gt; \$currentUser, 'message' =&gt; 'Authentifié !']);</pre></div>";
echo "<div class='expl'>🔍 hash_equals() est obligatoire pour comparer des tokens : une comparaison === révèle la longueur en cas de timing-attack. getallheaders() renvoie les headers HTTP (sensible à la casse sur certains serveurs — vérifier les deux formes).</div>";

// ── Solution 5 — API CRUD SQLite ───────────────────────────
echo "<h2>Solution 5 🔴 — API CRUD complète</h2>";
echo "<div class='sol'>La solution complète est dans <a href='mini-projet/solution.php' style='color:#3fb950'>mini-projet/solution.php</a> — API fonctionnelle avec :<br>
• Routes : GET/POST /api/tasks, GET/PUT/PATCH/DELETE /api/tasks/{id}<br>
• SQLite persistant (sys_get_temp_dir())<br>
• Auth Bearer Token (tok-alice / tok-bob)<br>
• CORS headers + preflight OPTIONS<br>
• Pagination meta + links<br>
• 204 sur DELETE, 201 + Location sur POST<br>
• Handler global set_exception_handler()
</div>";
echo "<div class='expl'>🔍 Une vraie API REST ne retourne jamais de HTML — uniquement du JSON. Le header Content-Type: application/json doit être envoyé AVANT tout echo. Les erreurs 4xx/5xx sont aussi du JSON, pas des pages d'erreur PHP.</div>";

echo "</body></html>";
