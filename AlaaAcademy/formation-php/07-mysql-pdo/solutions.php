<?php
/**
 * Formation PHP — Module 07 : Solutions MySQL & PDO
 *
 * Ce fichier fonctionne avec SQLite (sqlite::memory:) pour ne pas dépendre de MySQL.
 * En production : remplacer par PDO MySQL.
 *
 * Schéma MySQL équivalent :
 * CREATE TABLE articles (
 *     id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 *     titre VARCHAR(200) NOT NULL,
 *     contenu TEXT NOT NULL,
 *     auteur VARCHAR(100) DEFAULT 'Anonyme',
 *     publie TINYINT(1) DEFAULT 0,
 *     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
 * );
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Solutions — Module 07</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.8}h1{color:#48cae4}h2{color:#f0c419;margin:1.5rem 0 .5rem}.sol{background:#0d2535;border-left:3px solid #3fb950;padding:1rem;margin:.6rem 0;border-radius:6px}.expl{background:#161b22;border-left:3px solid #48cae4;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#b0b9e8}.warn{background:#2a1a1a;border-left:3px solid #f85149;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#ffa198}table{border-collapse:collapse;width:100%;font-size:.83rem}th,td{border:1px solid #30363d;padding:.4rem .7rem;text-align:left}th{background:#161b22;color:#8b949e}</style></head><body>";
echo "<h1>✅ Solutions — Module 07 : MySQL &amp; PDO</h1>";
echo "<div style='background:#0d2535;border:1px solid #48cae4;border-radius:8px;padding:.7rem 1rem;margin-bottom:1.5rem;font-size:.85rem;color:#90e0ef'>ℹ️ Démonstration avec SQLite en mémoire — syntaxe identique à PDO MySQL.</div>";

// ── Connexion SQLite (démo sans MySQL) ─────────────────────
try {
    $pdo = new PDO('sqlite::memory:', null, null, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // toujours lever des exceptions
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // tableaux associatifs par défaut
        PDO::ATTR_EMULATE_PREPARES   => false,                  // vraies requêtes préparées
    ]);

    // Créer la table (SQLite)
    $pdo->exec('CREATE TABLE articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titre TEXT NOT NULL,
        contenu TEXT NOT NULL,
        auteur TEXT DEFAULT "Anonyme",
        publie INTEGER DEFAULT 0,
        created_at TEXT DEFAULT (datetime("now"))
    )');
} catch (PDOException $e) {
    error_log($e->getMessage());
    die("<div class='warn'>Erreur de connexion.</div>");
}

// ── Solution 1 — Connexion PDO ─────────────────────────────
echo "<h2>Solution 1 🟢 — Connexion PDO</h2>";

function connectDB_example(): string {
    // En production : lire depuis $_ENV ou getenv()
    // $dsn = 'mysql:host=' . $_ENV['DB_HOST'] . ';dbname=' . $_ENV['DB_NAME'] . ';charset=utf8mb4';
    return 'sqlite::memory: (démo)';
}

echo "<div class='sol'>Connexion établie : " . htmlspecialchars(connectDB_example()) . "<br>";
echo "ATTR_ERRMODE = EXCEPTION : les erreurs SQL lèvent des PDOException<br>";
echo "ATTR_DEFAULT_FETCH_MODE = ASSOC : \$stmt->fetch() retourne un tableau clé/valeur<br>";
echo "ATTR_EMULATE_PREPARES = false : le driver prépare réellement (protection injection maximale)</div>";
echo "<div class='expl'>🔍 ERRMODE_EXCEPTION est indispensable en développement — sans ça, PDO retourne false silencieusement. EMULATE_PREPARES=false avec MySQL assure que les valeurs sont correctement escapées par le driver natif.</div>";

// ── Solution 2 — Insertion ─────────────────────────────────
echo "<h2>Solution 2 🟢 — Insertion sécurisée</h2>";

$articles_a_inserer = [
    ['titre' => 'Découverte de PHP 8', 'contenu' => 'PHP 8 apporte match(), les named arguments et les fibers.', 'auteur' => 'Alice', 'publie' => 1],
    ['titre' => 'PDO vs MySQLi', 'contenu' => 'PDO supporte plusieurs bases de données et les requêtes préparées.', 'auteur' => 'Bob', 'publie' => 1],
    ['titre' => 'Brouillon en cours', 'contenu' => 'Contenu pas encore terminé.', 'auteur' => 'Alice', 'publie' => 0],
];

// Transaction pour insérer les 3 ensemble (atomique)
try {
    $pdo->beginTransaction();
    $stmt = $pdo->prepare(
        'INSERT INTO articles (titre, contenu, auteur, publie) VALUES (:titre, :contenu, :auteur, :publie)'
    );

    $ids = [];
    foreach ($articles_a_inserer as $data) {
        $stmt->execute($data); // réutilisation du même stmt préparé = efficace
        $ids[] = $pdo->lastInsertId();
    }
    $pdo->commit(); // valider : les 3 insertions sont permanentes

    echo "<div class='sol'>3 articles insérés. IDs générés : " . implode(', ', $ids) . "</div>";
} catch (PDOException $e) {
    $pdo->rollBack(); // annuler si une insertion échoue
    echo "<div class='warn'>Erreur : " . htmlspecialchars($e->getMessage()) . "</div>";
}
echo "<div class='expl'>🔍 Réutiliser le même \$stmt->execute() dans une boucle est performant : la requête est compilée une seule fois par le serveur SQL. La transaction garantit que les 3 insertions réussissent ou aucune.</div>";

// ── Solution 3 — CRUD ──────────────────────────────────────
echo "<h2>Solution 3 🟡 — CRUD complet</h2>";

// Liste des articles publiés
$stmt = $pdo->query('SELECT id, titre, auteur, created_at FROM articles WHERE publie = 1 ORDER BY created_at DESC');
$articles = $stmt->fetchAll(); // FETCH_ASSOC par défaut (configuré plus haut)

echo "<div class='sol'><strong>Articles publiés :</strong><br>";
echo "<table><tr><th>ID</th><th>Titre</th><th>Auteur</th><th>Date</th></tr>";
foreach ($articles as $a) {
    echo "<tr><td>" . htmlspecialchars((string)$a['id']) . "</td><td>" . htmlspecialchars($a['titre']) . "</td><td>" . htmlspecialchars($a['auteur']) . "</td><td>" . htmlspecialchars($a['created_at']) . "</td></tr>";
}
echo "</table></div>";

// Lecture d'un article par ID
$stmt = $pdo->prepare('SELECT * FROM articles WHERE id = :id');
$stmt->bindParam(':id', $targetId, PDO::PARAM_INT); // PARAM_INT : protection contre '1 OR 1=1'
$targetId = 1;
$stmt->execute();
$article = $stmt->fetch();

echo "<div class='sol'>Article #1 : " . htmlspecialchars($article['titre'] ?? 'non trouvé') . "</div>";

// Mise à jour
$stmt = $pdo->prepare('UPDATE articles SET publie = :publie WHERE id = :id');
$stmt->execute([':publie' => 0, ':id' => 1]);
echo "<div class='sol'>Dépublication de l'article #1 : " . $stmt->rowCount() . " ligne(s) affectée(s)</div>";

echo "<div class='expl'>🔍 rowCount() retourne le nombre de lignes MODIFIÉES. Un UPDATE sans changement de valeur retourne 0 même si la ligne existe — pensez à tester avec PDO::ATTR_EMULATE_PREPARES = false pour un comportement cohérent.</div>";

// ── Solution 4 — Recherche ─────────────────────────────────
echo "<h2>Solution 4 🟡 — Recherche sécurisée</h2>";

$q = 'PHP'; // simulation de $_GET['q']
$q_safe = '%' . addcslashes($q, '%_') . '%'; // échapper % et _ qui ont un sens spécial dans LIKE
$stmt = $pdo->prepare('SELECT id, titre, auteur FROM articles WHERE titre LIKE :q OR contenu LIKE :q');
$stmt->execute([':q' => $q_safe]);
$resultats = $stmt->fetchAll();

echo "<div class='sol'>Recherche \"" . htmlspecialchars($q) . "\" : " . count($resultats) . " résultat(s)<br>";
foreach ($resultats as $r) {
    // highlight du terme dans le titre — htmlspecialchars d'abord pour éviter XSS
    $titre_esc = htmlspecialchars($r['titre']);
    $titre_hl  = str_ireplace(htmlspecialchars($q), '<mark style="background:#f0c41940;color:#f0c419">' . htmlspecialchars($q) . '</mark>', $titre_esc);
    echo "— $titre_hl<br>";
}
echo "</div>";
echo "<div class='expl'>🔍 addcslashes(\$q, '%_') est crucial : un user qui tape '%' dans la recherche lirait TOUS les articles. On applique htmlspecialchars AVANT str_ireplace pour la mise en surbrillance — jamais l'inverse (risque XSS).</div>";

// ── Solution 5 — Repository Pattern ───────────────────────
echo "<h2>Solution 5 🔴 — Repository Pattern</h2>";

class ArticleRepository {
    public function __construct(private PDO $pdo) {}

    public function findAll(bool $publieOnly = true): array {
        $sql  = 'SELECT * FROM articles' . ($publieOnly ? ' WHERE publie = 1' : '') . ' ORDER BY created_at DESC';
        // query() directement (pas de paramètres utilisateur → pas de risque d'injection)
        return $this->pdo->query($sql)->fetchAll();
    }

    public function findById(int $id): ?array {
        $stmt = $this->pdo->prepare('SELECT * FROM articles WHERE id = :id');
        $stmt->execute([':id' => $id]);
        // fetch() retourne false si non trouvé — on normalise en null
        return $stmt->fetch() ?: null;
    }

    public function create(array $data): int {
        $stmt = $this->pdo->prepare(
            'INSERT INTO articles (titre, contenu, auteur, publie) VALUES (:titre, :contenu, :auteur, :publie)'
        );
        $stmt->execute([
            ':titre'   => $data['titre'],
            ':contenu' => $data['contenu'],
            ':auteur'  => $data['auteur'] ?? 'Anonyme',
            ':publie'  => (int)($data['publie'] ?? 0),
        ]);
        return (int)$this->pdo->lastInsertId();
    }

    public function update(int $id, array $data): bool {
        $stmt = $this->pdo->prepare(
            'UPDATE articles SET titre = :titre, contenu = :contenu, publie = :publie WHERE id = :id'
        );
        $stmt->execute([':titre' => $data['titre'], ':contenu' => $data['contenu'],
                        ':publie' => (int)($data['publie'] ?? 0), ':id' => $id]);
        return $stmt->rowCount() > 0;
    }

    public function delete(int $id): bool {
        $stmt = $this->pdo->prepare('DELETE FROM articles WHERE id = :id');
        $stmt->execute([':id' => $id]);
        return $stmt->rowCount() > 0;
    }
}

$repo = new ArticleRepository($pdo);
$newId = $repo->create(['titre' => 'Via Repository', 'contenu' => 'Créé par le repository.', 'publie' => 1]);
$found = $repo->findById($newId);
$all   = $repo->findAll();

echo "<div class='sol'>";
echo "Créé ID $newId : " . htmlspecialchars($found['titre'] ?? 'non trouvé') . "<br>";
echo "Total articles publiés : " . count($all) . "<br>";
echo "Suppression : " . ($repo->delete($newId) ? '✓ OK' : '✗ Échoué');
echo "</div>";
echo "<div class='expl'>🔍 Le Repository Pattern isole l'accès aux données de la logique métier. Si on passe de MySQL à PostgreSQL, seules les méthodes du repository changent. Le contrôleur ne connaît pas les requêtes SQL — il utilise juste findAll(), findById(), etc.</div>";

echo "</body></html>";
