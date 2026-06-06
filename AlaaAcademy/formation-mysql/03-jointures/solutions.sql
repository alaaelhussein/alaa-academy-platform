-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 03 : Jointures (JOINs)
--  Solutions complètes avec commentaires pédagogiques
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : INNER JOIN simple ────────────────────────
-- Pourquoi INNER JOIN : retourne uniquement les lignes avec correspondance des deux côtés
SELECT produits.nom AS produit, categories.nom AS categorie
FROM produits
INNER JOIN categories ON produits.categorie_id = categories.id;

SELECT commandes.id, commandes.statut, commandes.total, clients.nom AS client
FROM commandes
INNER JOIN clients ON commandes.client_id = clients.id;

-- ── Exercice 2 : Alias de tables ──────────────────────────
-- Pourquoi les alias : plus court, obligatoire pour les self-joins, clarifie l'intention
SELECT p.nom AS produit, p.prix, c.nom AS categorie
FROM produits p
JOIN categories c ON p.categorie_id = c.id
ORDER BY c.nom, p.nom;

-- ── Exercice 3 : LEFT JOIN ────────────────────────────────
-- Pourquoi LEFT JOIN : conserve TOUTES les lignes de gauche même sans correspondance à droite
SELECT p.nom AS produit, p.prix, c.nom AS categorie
FROM produits p
LEFT JOIN categories c ON p.categorie_id = c.id;

-- COUNT(*) compte aussi les NULL — utiliser COUNT(co.id) pour compter seulement les vraies commandes
SELECT cl.nom, cl.email, COUNT(co.id) AS nb_commandes
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id
GROUP BY cl.id, cl.nom, cl.email
ORDER BY nb_commandes DESC;

-- ── Exercice 4 : Jointure triple ──────────────────────────
-- Pourquoi cet ordre de jointures : commandes est la table centrale qui relie clients et produits
SELECT
  cl.nom         AS client,
  co.date_commande,
  co.statut,
  p.nom          AS produit,
  cp.quantite,
  cp.prix_unitaire,
  cp.quantite * cp.prix_unitaire AS sous_total
FROM commandes co
JOIN clients          cl ON co.client_id    = cl.id
JOIN commande_produits cp ON co.id          = cp.commande_id
JOIN produits          p  ON cp.produit_id  = p.id
ORDER BY co.id, p.nom;

-- ── Exercice 5 : Filtrer sur le résultat d'une jointure ───
-- Pourquoi filtrer sur cl.nom : on peut joindre et filtrer dans la même requête
SELECT co.id, co.date_commande, co.statut, co.total
FROM commandes co
JOIN clients cl ON co.client_id = cl.id
WHERE cl.nom = 'Alice Martin';

SELECT p.nom, p.prix, p.stock
FROM produits p
JOIN categories c ON p.categorie_id = c.id
WHERE c.nom = 'Electronique';

-- ── Exercice 6 : Anti-join ────────────────────────────────
-- Pattern anti-join : LEFT JOIN + WHERE id_cote_droit IS NULL
-- Identifie les enregistrements gauche sans correspondance à droite
SELECT cl.id, cl.nom, cl.email
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id
WHERE co.id IS NULL;

SELECT p.id, p.nom, p.prix
FROM produits p
LEFT JOIN commande_produits cp ON p.id = cp.produit_id
WHERE cp.produit_id IS NULL;

-- ── Exercice 7 : Agrégation avec JOIN ─────────────────────
-- SUM sur la jointure : on additionne les totaux des commandes par client
SELECT cl.nom, cl.email, COALESCE(SUM(co.total), 0) AS ca_total
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id
GROUP BY cl.id, cl.nom, cl.email
ORDER BY ca_total DESC;

-- COUNT(*) dans une jointure : compte les produits liés
SELECT c.nom AS categorie, COUNT(p.id) AS nb_produits
FROM categories c
LEFT JOIN produits p ON c.id = p.categorie_id
GROUP BY c.id, c.nom
ORDER BY nb_produits DESC;

-- ── Exercice 8 : CROSS JOIN ───────────────────────────────
-- Pourquoi CROSS JOIN : génère toutes les combinaisons — utile pour les matrices, calendriers...
SELECT cl.nom AS client, s.statut
FROM clients cl
CROSS JOIN (
  SELECT 'attente'   AS statut UNION ALL
  SELECT 'confirmee' UNION ALL
  SELECT 'expediee'  UNION ALL
  SELECT 'livree'    UNION ALL
  SELECT 'annulee'
) s
ORDER BY cl.nom, s.statut;
