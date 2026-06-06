-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 04 : Agrégation & GROUP BY
--  Exercices — Complétez les TODO
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : Fonctions d'agrégation simples ───────────
-- TODO : comptez le nombre total de produits

-- TODO : calculez le prix moyen de tous les produits

-- TODO : trouvez le produit le moins cher et le plus cher (MIN, MAX)

-- TODO : calculez la valeur totale du stock (SUM de prix * stock)

-- ── Exercice 2 : GROUP BY ─────────────────────────────────
-- TODO : comptez le nombre de produits par catégorie

-- TODO : calculez le prix moyen par catégorie

-- TODO : comptez le nombre de commandes par statut

-- ── Exercice 3 : GROUP BY avec JOIN ───────────────────────
-- TODO : pour chaque catégorie (avec son nom), affichez :
--        nom_categorie, nombre de produits, prix moyen, prix min, prix max

-- TODO : pour chaque client (avec son nom), affichez :
--        nom_client, nombre de commandes, total cumulé des achats

-- ── Exercice 4 : HAVING ───────────────────────────────────
-- TODO : catégories ayant plus de 2 produits

-- TODO : clients ayant passé au moins 2 commandes

-- TODO : catégories dont le prix moyen est supérieur à 50

-- ── Exercice 5 : ORDER BY sur agrégat ────────────────────
-- TODO : catégories triées par nombre de produits décroissant

-- TODO : les 3 clients avec le plus fort montant d'achats

-- ── Exercice 6 : Fonctions de date ────────────────────────
-- TODO : nombre de commandes par mois (YEAR + MONTH)

-- TODO : affichez toutes les commandes avec la date formatée en "DD/MM/YYYY"
--        (utilisez DATE_FORMAT)

-- TODO : trouvez les commandes passées dans les 30 derniers jours

-- ── Exercice 7 : Fonctions de chaîne ─────────────────────
-- TODO : affichez les noms des clients en MAJUSCULES

-- TODO : affichez le nom et les 3 premiers caractères du nom en minuscules

-- TODO : concaténez nom et email des clients : "Alice Martin <alice@email.fr>"

-- ── Exercice 8 : GROUP_CONCAT ─────────────────────────────
-- TODO : pour chaque catégorie, listez tous les noms de produits en une seule cellule
--        (séparés par des virgules)
