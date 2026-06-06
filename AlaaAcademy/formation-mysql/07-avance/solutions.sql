-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 07 : Sous-requêtes, Vues & Transactions
--  Solutions complètes avec commentaires pédagogiques
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : Sous-requêtes scalaires ─────────────────
-- Pourquoi sous-requête scalaire : retourne une valeur unique utilisable comme constante
SELECT nom, prix
FROM produits
WHERE prix > (SELECT AVG(prix) FROM produits)
ORDER BY prix DESC;

-- La sous-requête dans SELECT s'exécute une fois par ligne (coûteux sur grande table)
SELECT
  nom,
  prix,
  ROUND((SELECT AVG(prix) FROM produits), 2) AS prix_moyen_global
FROM produits;

-- ── Exercice 2 : Sous-requêtes avec IN ────────────────────
-- Pourquoi IN avec sous-requête : plus lisible qu'une jointure pour les tests d'appartenance
SELECT id, nom, email
FROM clients
WHERE id IN (
  SELECT DISTINCT client_id FROM commandes WHERE statut = 'livree'
);

-- NOT IN : attention si la sous-requête peut retourner NULL (NOT IN (NULL, ...) = toujours faux)
-- Utiliser NOT EXISTS ou LEFT JOIN + IS NULL dans ce cas
SELECT p.id, p.nom, p.prix
FROM produits p
WHERE p.id NOT IN (
  SELECT DISTINCT produit_id FROM commande_produits
);
-- Alternative plus robuste avec LEFT JOIN :
SELECT p.id, p.nom, p.prix
FROM produits p
LEFT JOIN commande_produits cp ON p.id = cp.produit_id
WHERE cp.produit_id IS NULL;

-- ── Exercice 3 : Sous-requête corrélée ───────────────────
-- Pourquoi corrélée : la sous-requête fait référence à l'alias p de la requête externe
-- Elle est ré-exécutée pour chaque ligne (plus lente, mais fonctionnellement correcte)
SELECT
  p.nom,
  p.prix,
  ROUND((SELECT AVG(prix) FROM produits WHERE categorie_id = p.categorie_id), 2) AS moy_categorie,
  CASE
    WHEN p.prix > (SELECT AVG(prix) FROM produits WHERE categorie_id = p.categorie_id)
    THEN 'Au-dessus de la moyenne'
    ELSE 'En dessous de la moyenne'
  END AS position
FROM produits p
WHERE p.categorie_id IS NOT NULL
ORDER BY p.categorie_id, p.prix;

-- ── Exercice 4 : Sous-requête dans FROM ───────────────────
-- Table dérivée : la sous-requête dans FROM agit comme une table temporaire
SELECT cl.nom, cl.email, stats.total_achats
FROM clients cl
JOIN (
  SELECT client_id, SUM(total) AS total_achats
  FROM commandes
  GROUP BY client_id
  HAVING total_achats > 500
) stats ON cl.id = stats.client_id
ORDER BY stats.total_achats DESC;

-- Version équivalente avec CTE (plus lisible) :
WITH stats AS (
  SELECT client_id, SUM(total) AS total_achats
  FROM commandes
  GROUP BY client_id
  HAVING total_achats > 500
)
SELECT cl.nom, cl.email, stats.total_achats
FROM clients cl
JOIN stats ON cl.id = stats.client_id;

-- ── Exercice 5 : Vues ─────────────────────────────────────
-- Pourquoi les vues : encapsulent la complexité, contrôle d'accès, API stable
DROP VIEW IF EXISTS vue_produits_categories;
CREATE VIEW vue_produits_categories AS
  SELECT p.id, p.nom, p.prix, p.stock, c.nom AS categorie
  FROM produits p
  LEFT JOIN categories c ON p.categorie_id = c.id;

-- Utilisation de la vue (transparente pour l'utilisateur)
SELECT * FROM vue_produits_categories
WHERE categorie = 'Electronique' AND prix < 1000;

DROP VIEW IF EXISTS vue_stats_clients;
CREATE VIEW vue_stats_clients AS
  SELECT
    cl.id      AS id_client,
    cl.nom,
    COUNT(co.id)        AS nb_commandes,
    COALESCE(SUM(co.total), 0) AS total_achats
  FROM clients cl
  LEFT JOIN commandes co ON cl.id = co.client_id
  GROUP BY cl.id, cl.nom;

SELECT * FROM vue_stats_clients ORDER BY total_achats DESC;

-- ── Exercice 6 : Transactions ─────────────────────────────
-- Pourquoi START TRANSACTION : garantit l'atomicité — tout ou rien
START TRANSACTION;

  -- Étape 1 : nouvelle commande
  INSERT INTO commandes (client_id, statut, total)
  VALUES (1, 'confirmee', 0.00);

  SET @cmd_id = LAST_INSERT_ID();

  -- Étape 2 : lignes de commande
  INSERT INTO commande_produits (commande_id, produit_id, quantite, prix_unitaire)
  VALUES (@cmd_id, 3, 2, 29.99),   -- 2x T-shirt
         (@cmd_id, 5, 1, 8.50);    -- 1x Café

  -- Étape 3 : mise à jour du stock
  UPDATE produits SET stock = stock - 2 WHERE id = 3;
  UPDATE produits SET stock = stock - 1 WHERE id = 5;

  -- Étape 4 : calcul du total
  UPDATE commandes
  SET total = (SELECT SUM(quantite * prix_unitaire) FROM commande_produits WHERE commande_id = @cmd_id)
  WHERE id = @cmd_id;

COMMIT;

-- Vérification
SELECT * FROM commandes WHERE id = @cmd_id;
SELECT * FROM commande_produits WHERE commande_id = @cmd_id;

-- ── Exercice 7 : Procédure stockée ────────────────────────
-- DELIMITER modifie le délimiteur pour que MySQL ne coupe pas la procédure au premier ;
DROP PROCEDURE IF EXISTS calculer_total_commande;

DELIMITER $$
CREATE PROCEDURE calculer_total_commande(IN p_commande_id INT)
BEGIN
  DECLARE v_total DECIMAL(10,2);

  SELECT SUM(quantite * prix_unitaire)
  INTO v_total
  FROM commande_produits
  WHERE commande_id = p_commande_id;

  UPDATE commandes
  SET total = COALESCE(v_total, 0)
  WHERE id = p_commande_id;

  SELECT CONCAT('Commande #', p_commande_id, ' mise à jour. Total: ', COALESCE(v_total, 0)) AS message;
END$$
DELIMITER ;

-- Appel de la procédure
CALL calculer_total_commande(1);
SELECT id, total FROM commandes WHERE id = 1;

-- ── Exercice 8 : Nettoyage ────────────────────────────────
DROP VIEW IF EXISTS vue_produits_categories;
DROP VIEW IF EXISTS vue_stats_clients;
DROP PROCEDURE IF EXISTS calculer_total_commande;
