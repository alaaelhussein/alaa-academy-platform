<?php
/**
 * Formation PHP — Module 07 : MySQL & PDO — Exercices
 *
 * Schéma SQL à créer avant de commencer :
 *
 * CREATE DATABASE formation_php CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
 * USE formation_php;
 * CREATE TABLE articles (
 *     id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 *     titre VARCHAR(200) NOT NULL,
 *     contenu TEXT NOT NULL,
 *     auteur VARCHAR(100) DEFAULT 'Anonyme',
 *     publie TINYINT(1) DEFAULT 0,
 *     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
 * );
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Exercices — Module 07</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.7}h1{color:#48cae4}h2{color:#f0c419;margin:1.5rem 0 .5rem}.todo{background:#0d2535;border-left:3px solid #48cae4;padding:.8rem;margin:.5rem 0;border-radius:4px}.schema{background:#161b22;border:1px solid #30363d;padding:.8rem;border-radius:6px;font-size:.82rem;color:#8b949e;margin-bottom:1rem}</style></head><body>";
echo "<h1>📝 Exercices — Module 07 : MySQL &amp; PDO</h1>";
echo "<div class='schema'>⚠️ Prérequis : créer la base formation_php et la table articles (voir commentaires en tête du fichier). XAMPP requis.</div>";

// ── Ex 1 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 1 🟢 — Connexion PDO</h2>";
echo "<div class='todo'>TODO : Créez une fonction connectDB() qui :
1. Utilise le DSN 'mysql:host=localhost;dbname=formation_php;charset=utf8mb4'
2. Configure ATTR_ERRMODE, ATTR_DEFAULT_FETCH_MODE, ATTR_EMULATE_PREPARES
3. Retourne l'objet PDO
4. Capture les PDOException et affiche un message générique
Testez en affichant le nombre de tables dans la base avec SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'formation_php'</div>";

// ── Ex 2 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 2 🟢 — Insertion sécurisée</h2>";
echo "<div class='todo'>TODO : Insérez 3 articles dans la table via requête préparée.
1. Préparez : INSERT INTO articles (titre, contenu, auteur, publie) VALUES (:titre, ...)
2. Exécutez 3 fois avec \$stmt->execute([...])
3. Affichez chaque lastInsertId()
Bonus : wrappez dans une transaction (beginTransaction / commit / rollBack)</div>";

// ── Ex 3 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 3 🟡 — CRUD complet</h2>";
echo "<div class='todo'>TODO : Implémentez les 4 opérations :
- Lister tous les articles publiés (SELECT ... WHERE publie = 1 ORDER BY created_at DESC)
- Afficher un article par ID (GET ?id=X avec bindParam PARAM_INT)
- Publier/dépublier un article (UPDATE ... SET publie = :publie WHERE id = :id)
- Supprimer un article (DELETE ... WHERE id = :id + rowCount() pour confirmer)
Utilisez FETCH_ASSOC pour la liste et FETCH_CLASS sur une classe Article.</div>";

// ── Ex 4 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 4 🟡 — Recherche sécurisée</h2>";
echo "<div class='todo'>TODO : Implémentez une recherche sur la table articles.
1. Récupérez GET['q'] et validez (non vide, max 100 cars).
2. Échappez les caractères spéciaux LIKE avec addcslashes(\$q, '%_').
3. Requête préparée : SELECT ... WHERE titre LIKE :q OR contenu LIKE :q
4. Affichez les résultats avec highlight (str_replace avec &lt;mark&gt;)
Bonus : ajoutez pagination (LIMIT :limit OFFSET :offset).</div>";

// ── Ex 5 🔴 ───────────────────────────────────────────────
echo "<h2>Exercice 5 🔴 — Transaction + Repository Pattern</h2>";
echo "<div class='todo'>TODO : Créez une classe ArticleRepository avec :
- __construct(PDO \$pdo)
- findAll(bool \$publieOnly = true): array
- findById(int \$id): ?array
- create(array \$data): int  (retourne l'ID)
- update(int \$id, array \$data): bool
- delete(int \$id): bool
Méthode bonus : transfertCategorie(int \$sourceId, int \$destId): void
  → utilise une transaction pour changer la catégorie d'articles en lot.</div>";

echo "</body></html>";
