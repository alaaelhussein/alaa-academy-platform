-- ══════════════════════════════════════════════════════════
--  Mini-Projet 08 : API Bibliothèque — Schéma SQL
--  Requêtes utilisées dans app.php et app.js
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── API endpoints côté SQL ────────────────────────────────

-- GET /api/produits
SELECT p.id, p.nom, p.prix, p.stock, c.nom AS categorie
FROM produits p
LEFT JOIN categories c ON p.categorie_id = c.id
ORDER BY p.nom
LIMIT 20 OFFSET 0;

-- GET /api/produits?search=phone&categorie=1
SELECT p.id, p.nom, p.prix, p.stock
FROM produits p
WHERE (p.nom LIKE '%phone%')
  AND p.categorie_id = 1
ORDER BY p.nom
LIMIT 20 OFFSET 0;

-- GET /api/produits/:id
SELECT p.*, c.nom AS categorie_nom
FROM produits p
LEFT JOIN categories c ON p.categorie_id = c.id
WHERE p.id = 1;

-- POST /api/produits (paramètres: nom, prix, stock, categorie_id)
-- INSERT INTO produits (nom, prix, stock, categorie_id) VALUES (?, ?, ?, ?);

-- PUT /api/produits/:id
-- UPDATE produits SET nom = ?, prix = ?, stock = ?, categorie_id = ? WHERE id = ?;

-- DELETE /api/produits/:id
-- DELETE FROM produits WHERE id = ?;

-- GET /api/stats
SELECT
  (SELECT COUNT(*) FROM produits)                  AS nb_produits,
  (SELECT COUNT(*) FROM clients)                   AS nb_clients,
  (SELECT COUNT(*) FROM commandes)                 AS nb_commandes,
  (SELECT COALESCE(SUM(total), 0) FROM commandes WHERE statut != 'annulee') AS ca_total;

-- GET /api/categories (avec comptage produits)
SELECT c.id, c.nom, COUNT(p.id) AS nb_produits
FROM categories c
LEFT JOIN produits p ON c.id = p.categorie_id
GROUP BY c.id, c.nom
ORDER BY c.nom;
