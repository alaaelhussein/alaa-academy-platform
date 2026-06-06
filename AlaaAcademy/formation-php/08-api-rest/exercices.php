<?php
/**
 * Formation PHP — Module 08 : API REST — Exercices
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Exercices — Module 08</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.7}h1{color:#3fb950}h2{color:#f0c419;margin:1.5rem 0 .5rem}.todo{background:#0d2016;border-left:3px solid #3fb950;padding:.8rem;margin:.5rem 0;border-radius:4px}</style></head><body>";
echo "<h1>📝 Exercices — Module 08 : API REST</h1>";

echo "<h2>Exercice 1 🟢 — Hello World API</h2>";
echo "<div class='todo'>TODO : Créez un endpoint GET /api/hello qui retourne :
{\"message\": \"Bonjour !\", \"timestamp\": 1234567890, \"version\": \"1.0\"}
- header('Content-Type: application/json; charset=utf-8')
- http_response_code(200)
- json_encode(..., JSON_UNESCAPED_UNICODE)
Testez avec : curl http://localhost:8000/api/hello</div>";

echo "<h2>Exercice 2 🟢 — Router simple</h2>";
echo "<div class='todo'>TODO : Implémentez un router qui gère :
GET  /api/users       → liste de 3 utilisateurs fictifs
GET  /api/users/{id}  → utilisateur par ID (ou 404)
POST /api/users       → créer (lire body JSON avec php://input)
Utilisez \$_SERVER['REQUEST_METHOD'] et parse_url() + explode('/').
Retournez un 405 pour les méthodes non supportées.</div>";

echo "<h2>Exercice 3 🟡 — Validation + codes HTTP</h2>";
echo "<div class='todo'>TODO : Endpoint POST /api/products :
- Body attendu : {\"name\": string (requis, 3-100 cars), \"price\": float (requis, > 0)}
- 422 si validation échoue avec {\"errors\": [...]}
- 201 Created + header Location: /api/products/{id} si succès
- Lire le body avec file_get_contents('php://input') + json_decode(..., true)
- Vérifier json_last_error() === JSON_ERROR_NONE</div>";

echo "<h2>Exercice 4 🟡 — Authentification Bearer Token</h2>";
echo "<div class='todo'>TODO : Middleware d'authentification :
1. Lire Authorization: Bearer {token} depuis getallheaders() ou \$_SERVER['HTTP_AUTHORIZATION']
2. Tokens valides : ['tok-abc123' => 'alice', 'tok-def456' => 'bob']
3. Retourner 401 si token absent ou invalide
4. Passer le nom d'utilisateur aux handlers via une variable globale ou closure
Testez : curl -H 'Authorization: Bearer tok-abc123' http://localhost:8000/api/me</div>";

echo "<h2>Exercice 5 🔴 — API CRUD complète avec SQLite</h2>";
echo "<div class='todo'>TODO : API REST complète pour une ressource 'notes' :
GET    /api/notes           → liste toutes les notes (avec pagination ?page=1&per_page=10)
GET    /api/notes/{id}      → une note (404 si absent)
POST   /api/notes           → créer (201 + Location)
PUT    /api/notes/{id}      → remplacer complètement
PATCH  /api/notes/{id}      → modifier partiellement
DELETE /api/notes/{id}      → supprimer (204 No Content)
+ Middleware auth Bearer Token
+ Headers CORS pour http://localhost:3000
+ Handler global set_exception_handler()</div>";

echo "</body></html>";
