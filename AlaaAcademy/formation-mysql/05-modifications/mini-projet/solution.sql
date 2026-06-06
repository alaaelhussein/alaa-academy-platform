-- ══════════════════════════════════════════════════════════
--  Mini-Projet 05 : Gestion Inventaire
--  Solution complète — INSERT / UPDATE / DELETE
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Partie 1 : Réception de marchandise ──────────────────
-- Arrivée d'un nouveau produit
INSERT INTO produits (nom, prix, stock, categorie_id)
VALUES ('AirPods Pro 2', 279.00, 40, 1);

-- Réapprovisionnement de produits existants
UPDATE produits SET stock = stock + 100
WHERE categorie_id = (SELECT id FROM categories WHERE nom = 'Alimentation');

-- ── Partie 2 : Mise à jour des prix ──────────────────────
-- Soldes d'hiver : -15% sur les vêtements
UPDATE produits p
JOIN categories c ON p.categorie_id = c.id
SET p.prix = ROUND(p.prix * 0.85, 2)
WHERE c.nom = 'Vetements';

-- Augmentation générale de 3% sur l'électronique
UPDATE produits p
JOIN categories c ON p.categorie_id = c.id
SET p.prix = ROUND(p.prix * 1.03, 2)
WHERE c.nom = 'Electronique';

-- ── Partie 3 : Gestion des ruptures ──────────────────────
-- Archiver les produits en rupture
CREATE TABLE IF NOT EXISTS produits_rupture (
  SELECT *, NOW() AS archive_date FROM produits WHERE stock = 0
);

-- Supprimer les produits archivés (si réellement discontinués)
-- DELETE FROM produits WHERE stock = 0;  -- À exécuter avec précaution

-- ── Partie 4 : Commandes et déstockage ───────────────────
START TRANSACTION;

-- Nouvelle commande
INSERT INTO commandes (client_id, statut, total)
VALUES (2, 'confirmee', 0);
SET @cmd_id = LAST_INSERT_ID();

-- Ajouter des produits à la commande
INSERT INTO commande_produits (commande_id, produit_id, quantite, prix_unitaire)
VALUES
  (@cmd_id, 3, 3, (SELECT prix FROM produits WHERE id = 3)),
  (@cmd_id, 5, 2, (SELECT prix FROM produits WHERE id = 5));

-- Déduire du stock
UPDATE produits SET stock = stock - 3 WHERE id = 3;
UPDATE produits SET stock = stock - 2 WHERE id = 5;

-- Calculer et mettre à jour le total
UPDATE commandes
SET total = (SELECT SUM(quantite * prix_unitaire) FROM commande_produits WHERE commande_id = @cmd_id)
WHERE id = @cmd_id;

COMMIT;

-- ── Partie 5 : Rapport inventaire final ──────────────────
SELECT
  COALESCE(c.nom, 'Sans catégorie') AS categorie,
  COUNT(p.id)                        AS nb_produits,
  SUM(p.stock)                       AS stock_total,
  ROUND(AVG(p.prix), 2)              AS prix_moyen,
  ROUND(SUM(p.prix * p.stock), 2)    AS valeur_stock
FROM produits p
LEFT JOIN categories c ON p.categorie_id = c.id
GROUP BY c.id, c.nom
ORDER BY valeur_stock DESC;

DROP TABLE IF EXISTS produits_rupture;
