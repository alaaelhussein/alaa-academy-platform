-- ══════════════════════════════════════════════════════════
--  Mini-Projet 07 : Tableau de Bord Avancé
--  Solution complète — Sous-requêtes, Vues & Transactions
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Vue 1 : Catalogue enrichi ─────────────────────────────
CREATE OR REPLACE VIEW v_catalogue AS
  SELECT
    p.id,
    p.nom,
    p.prix,
    p.stock,
    c.nom                   AS categorie,
    ROUND(p.prix * 1.20, 2) AS prix_ttc,
    CASE
      WHEN p.stock = 0     THEN 'Rupture'
      WHEN p.stock < 20    THEN 'Stock faible'
      ELSE                      'Disponible'
    END AS disponibilite
  FROM produits p
  LEFT JOIN categories c ON p.categorie_id = c.id;

SELECT * FROM v_catalogue WHERE disponibilite != 'Rupture' ORDER BY categorie, nom;

-- ── Vue 2 : Statistiques clients ──────────────────────────
CREATE OR REPLACE VIEW v_stats_clients AS
  SELECT
    cl.id,
    cl.nom,
    cl.email,
    cl.ville,
    COUNT(co.id)                  AS nb_commandes,
    COALESCE(SUM(co.total), 0)    AS ca_total,
    COALESCE(AVG(co.total), 0)    AS panier_moyen,
    MAX(co.date_commande)         AS derniere_commande,
    CASE
      WHEN SUM(co.total) > 1000 THEN 'VIP'
      WHEN SUM(co.total) > 500  THEN 'Régulier'
      WHEN COUNT(co.id) > 0     THEN 'Occasionnel'
      ELSE                           'Inactif'
    END AS segment
  FROM clients cl
  LEFT JOIN commandes co ON cl.id = co.client_id AND co.statut != 'annulee'
  GROUP BY cl.id, cl.nom, cl.email, cl.ville;

SELECT * FROM v_stats_clients ORDER BY ca_total DESC;

-- ── CTE : Top produits et leurs catégories ────────────────
WITH produits_vendus AS (
  SELECT
    p.id,
    p.nom,
    c.nom           AS categorie,
    SUM(cp.quantite) AS total_vendu,
    SUM(cp.quantite * cp.prix_unitaire) AS ca
  FROM commande_produits cp
  JOIN produits p ON cp.produit_id = p.id
  LEFT JOIN categories c ON p.categorie_id = c.id
  GROUP BY p.id, p.nom, c.nom
),
rang AS (
  SELECT *, RANK() OVER (PARTITION BY categorie ORDER BY total_vendu DESC) AS rang_cat
  FROM produits_vendus
)
SELECT categorie, nom AS produit, total_vendu, ROUND(ca, 2) AS ca
FROM rang
WHERE rang_cat <= 2
ORDER BY categorie, rang_cat;

-- ── Procédure : Recalculer tous les totaux ────────────────
DROP PROCEDURE IF EXISTS recalculer_totaux;
DELIMITER $$
CREATE PROCEDURE recalculer_totaux()
BEGIN
  UPDATE commandes co
  SET total = (
    SELECT COALESCE(SUM(quantite * prix_unitaire), 0)
    FROM commande_produits
    WHERE commande_id = co.id
  );
  SELECT ROW_COUNT() AS commandes_mises_a_jour;
END$$
DELIMITER ;

CALL recalculer_totaux();

-- ── Nettoyage ─────────────────────────────────────────────
DROP VIEW IF EXISTS v_catalogue;
DROP VIEW IF EXISTS v_stats_clients;
DROP PROCEDURE IF EXISTS recalculer_totaux;
