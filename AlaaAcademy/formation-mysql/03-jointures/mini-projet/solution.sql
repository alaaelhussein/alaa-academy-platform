-- ══════════════════════════════════════════════════════════
--  Mini-Projet 03 : Rapport Commandes
--  Solution complète — Jointures
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Rapport 1 : Détail complet des commandes ──────────────
SELECT
  co.id                              AS commande_id,
  cl.nom                             AS client,
  cl.ville,
  DATE_FORMAT(co.date_commande, '%d/%m/%Y') AS date_fr,
  co.statut,
  p.nom                              AS produit,
  cat.nom                            AS categorie,
  cp.quantite,
  cp.prix_unitaire,
  ROUND(cp.quantite * cp.prix_unitaire, 2) AS sous_total
FROM commandes co
JOIN clients            cl  ON co.client_id    = cl.id
JOIN commande_produits  cp  ON co.id           = cp.commande_id
JOIN produits           p   ON cp.produit_id   = p.id
LEFT JOIN categories    cat ON p.categorie_id  = cat.id
ORDER BY co.id, p.nom;

-- ── Rapport 2 : Résumé par client ─────────────────────────
SELECT
  cl.nom                      AS client,
  cl.ville,
  COUNT(DISTINCT co.id)        AS nb_commandes,
  ROUND(SUM(co.total), 2)      AS ca_total,
  ROUND(AVG(co.total), 2)      AS panier_moyen,
  MAX(co.date_commande)        AS derniere_commande
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id
GROUP BY cl.id, cl.nom, cl.ville
ORDER BY ca_total DESC;

-- ── Rapport 3 : Clients sans commande ─────────────────────
SELECT cl.id, cl.nom, cl.email
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id
WHERE co.id IS NULL;

-- ── Rapport 4 : Produits les plus commandés ───────────────
SELECT
  p.nom                   AS produit,
  cat.nom                 AS categorie,
  SUM(cp.quantite)        AS total_commandes,
  COUNT(DISTINCT co.id)   AS nb_commandes_distinctes
FROM commande_produits cp
JOIN produits     p   ON cp.produit_id  = p.id
JOIN commandes    co  ON cp.commande_id = co.id
LEFT JOIN categories cat ON p.categorie_id = cat.id
WHERE co.statut != 'annulee'
GROUP BY p.id, p.nom, cat.nom
ORDER BY total_commandes DESC;

-- ── Rapport 5 : Commandes livrées par ville ───────────────
SELECT
  cl.ville,
  COUNT(co.id)        AS nb_livrees,
  SUM(co.total)       AS ca_livre
FROM commandes co
JOIN clients cl ON co.client_id = cl.id
WHERE co.statut = 'livree'
  AND cl.ville IS NOT NULL
GROUP BY cl.ville
ORDER BY ca_livre DESC;
