-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 04 : Agrégation & GROUP BY
--  Solutions complètes avec commentaires pédagogiques
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : Fonctions d'agrégation simples ───────────
-- Pourquoi COUNT(*) : compte toutes les lignes, y compris les NULL
SELECT COUNT(*) AS total_produits FROM produits;

-- Pourquoi ROUND : AVG peut retourner 12.333333... ; arrondir à 2 décimales
SELECT ROUND(AVG(prix), 2) AS prix_moyen FROM produits;

SELECT MIN(prix) AS prix_min, MAX(prix) AS prix_max FROM produits;

-- Pourquoi SUM(prix * stock) : calcule la valeur totale en stock pour l'inventaire
SELECT ROUND(SUM(prix * stock), 2) AS valeur_stock FROM produits;

-- ── Exercice 2 : GROUP BY ─────────────────────────────────
-- Ordre des clauses SQL : SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT
SELECT categorie_id, COUNT(*) AS nb_produits
FROM produits
WHERE categorie_id IS NOT NULL
GROUP BY categorie_id;

SELECT categorie_id, ROUND(AVG(prix), 2) AS prix_moyen
FROM produits
GROUP BY categorie_id;

SELECT statut, COUNT(*) AS nb_commandes
FROM commandes
GROUP BY statut
ORDER BY nb_commandes DESC;

-- ── Exercice 3 : GROUP BY avec JOIN ───────────────────────
-- Pourquoi GROUP BY c.id et pas seulement c.nom : si deux catégories avaient le même nom,
-- regrouper par id est plus rigoureux et requis en mode ONLY_FULL_GROUP_BY
SELECT
  c.nom                   AS categorie,
  COUNT(p.id)             AS nb_produits,
  ROUND(AVG(p.prix), 2)   AS prix_moyen,
  MIN(p.prix)             AS prix_min,
  MAX(p.prix)             AS prix_max
FROM categories c
LEFT JOIN produits p ON c.id = p.categorie_id
GROUP BY c.id, c.nom
ORDER BY nb_produits DESC;

SELECT
  cl.nom                      AS client,
  COUNT(co.id)                AS nb_commandes,
  ROUND(SUM(co.total), 2)     AS total_achats
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id
GROUP BY cl.id, cl.nom
ORDER BY total_achats DESC;

-- ── Exercice 4 : HAVING ───────────────────────────────────
-- Pourquoi HAVING et pas WHERE : WHERE s'exécute AVANT GROUP BY, donc ne "voit" pas COUNT(*)
SELECT categorie_id, COUNT(*) AS nb
FROM produits
WHERE categorie_id IS NOT NULL
GROUP BY categorie_id
HAVING nb > 2;

SELECT cl.id, cl.nom, COUNT(co.id) AS nb_commandes
FROM clients cl
JOIN commandes co ON cl.id = co.client_id
GROUP BY cl.id, cl.nom
HAVING nb_commandes >= 2;

SELECT c.nom, ROUND(AVG(p.prix), 2) AS prix_moyen
FROM categories c
JOIN produits p ON c.id = p.categorie_id
GROUP BY c.id, c.nom
HAVING prix_moyen > 50;

-- ── Exercice 5 : ORDER BY sur agrégat ────────────────────
SELECT c.nom, COUNT(p.id) AS nb_produits
FROM categories c
LEFT JOIN produits p ON c.id = p.categorie_id
GROUP BY c.id, c.nom
ORDER BY nb_produits DESC;

SELECT cl.nom, ROUND(SUM(co.total), 2) AS total
FROM clients cl
JOIN commandes co ON cl.id = co.client_id
GROUP BY cl.id, cl.nom
ORDER BY total DESC
LIMIT 3;

-- ── Exercice 6 : Fonctions de date ────────────────────────
-- Pourquoi YEAR() + MONTH() : décompose la date pour grouper par mois calendaire
SELECT
  YEAR(date_commande)  AS annee,
  MONTH(date_commande) AS mois,
  COUNT(*)             AS nb_commandes,
  SUM(total)           AS ca_mensuel
FROM commandes
GROUP BY YEAR(date_commande), MONTH(date_commande)
ORDER BY annee, mois;

-- DATE_FORMAT : formatage lisible pour l'affichage (pas pour le calcul)
SELECT
  id,
  DATE_FORMAT(date_commande, '%d/%m/%Y') AS date_fr,
  statut,
  total
FROM commandes;

-- Pourquoi INTERVAL : syntaxe plus lisible que des calculs de timestamp manuels
SELECT * FROM commandes
WHERE date_commande >= NOW() - INTERVAL 30 DAY;

-- ── Exercice 7 : Fonctions de chaîne ─────────────────────
SELECT UPPER(nom) AS nom_majuscules FROM clients;

SELECT nom, LOWER(LEFT(nom, 3)) AS initiales FROM clients;

-- Pourquoi CONCAT : combine plusieurs chaînes. CONCAT_WS pour un séparateur commun
SELECT CONCAT(nom, ' <', email, '>') AS contact FROM clients;

-- ── Exercice 8 : GROUP_CONCAT ─────────────────────────────
-- GROUP_CONCAT : agrège des chaînes sur un groupe — très utile pour les tags, listes
SELECT
  c.nom AS categorie,
  GROUP_CONCAT(p.nom ORDER BY p.nom SEPARATOR ', ') AS produits
FROM categories c
JOIN produits p ON c.id = p.categorie_id
GROUP BY c.id, c.nom;
