-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 02 : SELECT & Filtres
--  Exercices — Complétez les TODO
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : SELECT de base ───────────────────────────
-- TODO : sélectionnez tous les produits (toutes les colonnes)

-- TODO : sélectionnez uniquement nom et prix des produits

-- TODO : sélectionnez les produits en calculant une colonne "prix_ttc" = prix * 1.2
--        (utilisez un alias)

-- ── Exercice 2 : WHERE simple ─────────────────────────────
-- TODO : sélectionnez les produits dont le prix est supérieur à 100

-- TODO : sélectionnez les clients habitant à Paris

-- TODO : sélectionnez les commandes ayant le statut 'livree'

-- ── Exercice 3 : Opérateurs de comparaison ────────────────
-- TODO : produits dont le prix est entre 20 et 200 (inclus)

-- TODO : produits dont le stock est inférieur à 100

-- TODO : clients dont la ville N'EST PAS Paris

-- ── Exercice 4 : Opérateurs logiques ──────────────────────
-- TODO : produits dont le prix > 50 ET le stock > 100

-- TODO : clients de Paris OU de Lyon

-- TODO : produits qui ne sont PAS dans la catégorie 1

-- ── Exercice 5 : LIKE et patterns ─────────────────────────
-- TODO : clients dont le nom commence par 'A'

-- TODO : produits dont le nom contient le mot 'Pro' (insensible à la casse)

-- TODO : clients dont l'email se termine par '@email.fr'

-- ── Exercice 6 : IN et BETWEEN ────────────────────────────
-- TODO : commandes ayant le statut 'livree' OU 'expediee' (avec IN)

-- TODO : produits dont le prix est entre 5 et 50

-- TODO : clients dont l'id est dans la liste (1, 3, 5)

-- ── Exercice 7 : NULL ─────────────────────────────────────
-- TODO : produits sans catégorie (categorie_id IS NULL)

-- TODO : clients dont la ville est renseignée (IS NOT NULL)

-- ── Exercice 8 : ORDER BY et LIMIT ────────────────────────
-- TODO : tous les produits triés par prix croissant

-- TODO : les 3 produits les plus chers (prix décroissant, limite 3)

-- TODO : les clients triés alphabétiquement par nom, puis par ville

-- TODO : la 2e page de produits (5 par page, page 2 = offset 5)

-- ── Exercice 9 : DISTINCT ─────────────────────────────────
-- TODO : liste des villes distinctes des clients

-- TODO : liste des statuts distincts des commandes

-- ── Exercice 10 : Combiné ─────────────────────────────────
-- TODO : les 5 produits en stock (stock > 0), les moins chers en premier,
--        affichant : nom, prix, stock, et prix_ttc = prix*1.2
