-- ══════════════════════════════════════════════════════════
--  Mini-Projet 04 : Statistiques Ventes
--  Solution complète — Agrégation & GROUP BY
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Stat 1 : Tableau de bord global ───────────────────────
SELECT
  COUNT(DISTINCT cl.id)                              AS nb_clients,
  COUNT(DISTINCT co.id)                              AS nb_commandes,
  COUNT(DISTINCT CASE WHEN co.statut='livree' THEN co.id END) AS livrees,
  ROUND(SUM(CASE WHEN co.statut != 'annulee' THEN co.total ELSE 0 END), 2) AS ca_total,
  ROUND(AVG(CASE WHEN co.statut != 'annulee' THEN co.total END), 2)        AS panier_moyen
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id;

-- ── Stat 2 : CA par catégorie ─────────────────────────────
SELECT
  c.nom                          AS categorie,
  COUNT(DISTINCT cp.commande_id) AS nb_commandes,
  SUM(cp.quantite)               AS unites_vendues,
  ROUND(SUM(cp.quantite * cp.prix_unitaire), 2) AS ca
FROM commande_produits cp
JOIN produits     p ON cp.produit_id  = p.id
JOIN categories   c ON p.categorie_id = c.id
GROUP BY c.id, c.nom
ORDER BY ca DESC;

-- ── Stat 3 : Classement clients ───────────────────────────
SELECT
  cl.nom,
  COUNT(co.id)             AS nb_commandes,
  ROUND(SUM(co.total), 2)  AS ca_total,
  ROUND(AVG(co.total), 2)  AS panier_moyen,
  MIN(DATE(co.date_commande)) AS premiere_commande
FROM clients cl
JOIN commandes co ON cl.id = co.client_id
WHERE co.statut != 'annulee'
GROUP BY cl.id, cl.nom
HAVING ca_total > 0
ORDER BY ca_total DESC;

-- ── Stat 4 : Évolution mensuelle ──────────────────────────
SELECT
  YEAR(date_commande)  AS annee,
  MONTH(date_commande) AS mois,
  DATE_FORMAT(date_commande, '%M %Y') AS periode,
  COUNT(*)             AS nb_commandes,
  ROUND(SUM(total), 2) AS ca
FROM commandes
WHERE statut != 'annulee'
GROUP BY YEAR(date_commande), MONTH(date_commande)
ORDER BY annee, mois;

-- ── Stat 5 : Répartition par statut ──────────────────────
SELECT
  statut,
  COUNT(*)                          AS nb,
  ROUND(SUM(total), 2)              AS montant_total,
  ROUND(COUNT(*) / (SELECT COUNT(*) FROM commandes) * 100, 1) AS pct
FROM commandes
GROUP BY statut
ORDER BY nb DESC;

-- ── Stat 6 : Produits avec stock critique ────────────────
SELECT nom, stock, prix,
       ROUND(prix * stock, 2) AS valeur_restante
FROM produits
WHERE stock < 50
ORDER BY stock ASC;
