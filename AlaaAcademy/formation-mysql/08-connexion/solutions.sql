-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 08 : Connexion PHP & Node.js
--  SQL de référence — Requêtes utilisées dans les exemples PHP/Node
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ════════════════════════════════════════════════
--  PATTERNS PDO (PHP)
-- ════════════════════════════════════════════════

-- ── 1. Connexion PDO (PHP) ────────────────────────────────
/*
<?php
$dsn = 'mysql:host=localhost;dbname=formation_mysql;charset=utf8mb4';
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,   // types natifs (int, float)
];
$pdo = new PDO($dsn, 'root', '', $options);
*/

-- ── 2. SELECT avec paramètre nommé (PHP) ─────────────────
/*
$stmt = $pdo->prepare('SELECT * FROM produits WHERE id = :id');
$stmt->execute([':id' => $id]);
$produit = $stmt->fetch();
*/

-- ── 3. INSERT préparé (PHP) ──────────────────────────────
/*
$stmt = $pdo->prepare(
    'INSERT INTO produits (nom, prix, stock, categorie_id) VALUES (:nom, :prix, :stock, :cat)'
);
$stmt->execute([
    ':nom'   => $nom,
    ':prix'  => $prix,
    ':stock' => $stock,
    ':cat'   => $categorie_id,
]);
$newId = $pdo->lastInsertId();
*/

-- ── 4. UPDATE préparé (PHP) ──────────────────────────────
/*
$stmt = $pdo->prepare('UPDATE produits SET prix = :prix, stock = :stock WHERE id = :id');
$stmt->execute([':prix' => $prix, ':stock' => $stock, ':id' => $id]);
$affected = $stmt->rowCount();
*/

-- ── 5. Transaction PDO (PHP) ─────────────────────────────
/*
try {
    $pdo->beginTransaction();
    // ... plusieurs requêtes
    $pdo->commit();
} catch (PDOException $e) {
    $pdo->rollBack();
    throw $e;
}
*/

-- ════════════════════════════════════════════════
--  PATTERNS mysql2 (Node.js)
-- ════════════════════════════════════════════════

-- ── 6. Pool de connexions (Node.js) ──────────────────────
/*
const mysql = require('mysql2/promise');
const pool = mysql.createPool({
  host: 'localhost', user: 'root', password: '',
  database: 'formation_mysql', charset: 'utf8mb4',
  waitForConnections: true, connectionLimit: 10,
});
*/

-- ── 7. SELECT avec paramètre (Node.js) ───────────────────
/*
const [rows] = await pool.query('SELECT * FROM produits WHERE id = ?', [id]);
const produit = rows[0];
*/

-- ── 8. Transaction Node.js ────────────────────────────────
/*
const conn = await pool.getConnection();
try {
  await conn.beginTransaction();
  await conn.query('INSERT INTO commandes ...', [...]);
  const [result] = await conn.query('SELECT LAST_INSERT_ID() AS id');
  await conn.query('INSERT INTO commande_produits ...', [...]);
  await conn.commit();
} catch (err) {
  await conn.rollback();
  throw err;
} finally {
  conn.release();
}
*/

-- ── Requêtes SQL sous-jacentes des exemples ───────────────

-- Lister les produits avec pagination
SELECT p.id, p.nom, p.prix, p.stock, c.nom AS categorie
FROM produits p
LEFT JOIN categories c ON p.categorie_id = c.id
ORDER BY p.id
LIMIT 10 OFFSET 0;

-- Recherche plein texte simple
SELECT id, nom, prix FROM produits
WHERE nom LIKE '%smartphone%'
LIMIT 20;

-- Statistiques pour un tableau de bord
SELECT
  COUNT(DISTINCT cl.id)       AS nb_clients,
  COUNT(DISTINCT co.id)       AS nb_commandes,
  ROUND(SUM(co.total), 2)     AS ca_total,
  ROUND(AVG(co.total), 2)     AS panier_moyen
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id
WHERE co.statut NOT IN ('annulee');

-- Top 5 produits commandés
SELECT p.nom, SUM(cp.quantite) AS total_vendus
FROM commande_produits cp
JOIN produits p ON cp.produit_id = p.id
GROUP BY p.id, p.nom
ORDER BY total_vendus DESC
LIMIT 5;
