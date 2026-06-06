-- ══════════════════════════════════════════════════════════
--  Mini-Projet 02 : Requêtes Catalogue Produits
--  Solution complète — SELECT & Filtres
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : Vue d'ensemble du catalogue ──────────────
SELECT
  p.id,
  p.nom                        AS produit,
  p.prix,
  ROUND(p.prix * 1.20, 2)      AS prix_ttc,
  p.stock,
  COALESCE(c.nom, 'Sans catégorie') AS categorie
FROM produits p
LEFT JOIN categories c ON p.categorie_id = c.id
ORDER BY c.nom, p.nom;

-- ── Exercice 2 : Produits en promotion ────────────────────
-- Produits entre 10 et 100€ avec stock > 50
SELECT nom, prix, stock
FROM produits
WHERE prix BETWEEN 10 AND 100
  AND stock > 50
ORDER BY prix ASC;

-- ── Exercice 3 : Recherche client ─────────────────────────
-- Clients parisiens ou lyonnais par ordre alphabétique
SELECT nom, email, ville
FROM clients
WHERE ville IN ('Paris', 'Lyon')
ORDER BY nom ASC;

-- ── Exercice 4 : Produits populaires ─────────────────────
-- Top 3 des produits les plus chers en stock
SELECT nom, prix, stock
FROM produits
WHERE stock > 0
ORDER BY prix DESC
LIMIT 3;

-- ── Exercice 5 : Catalogue paginé (page 2, 3 par page) ───
SELECT p.nom, p.prix, c.nom AS categorie
FROM produits p
LEFT JOIN categories c ON p.categorie_id = c.id
ORDER BY p.nom
LIMIT 3 OFFSET 3;

-- ── Exercice 6 : Statistiques rapides ─────────────────────
SELECT
  COUNT(*)                    AS total_produits,
  ROUND(MIN(prix), 2)         AS prix_min,
  ROUND(MAX(prix), 2)         AS prix_max,
  ROUND(AVG(prix), 2)         AS prix_moyen,
  SUM(stock)                  AS stock_total
FROM produits;

-- ── Exercice 7 : Produits avec filtre LIKE ────────────────
-- Produits dont le nom contient un nombre
SELECT nom, prix FROM produits
WHERE nom REGEXP '[0-9]';

-- ── Exercice 8 : Valeur du stock par catégorie ────────────
SELECT
  COALESCE(c.nom, 'Sans catégorie') AS categorie,
  COUNT(p.id)                        AS nb_produits,
  ROUND(SUM(p.prix * p.stock), 2)    AS valeur_stock
FROM produits p
LEFT JOIN categories c ON p.categorie_id = c.id
GROUP BY c.id, c.nom
ORDER BY valeur_stock DESC;
