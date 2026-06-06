-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 07 : Sous-requêtes, Vues & Transactions
--  Exercices — Complétez les TODO
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : Sous-requêtes scalaires ─────────────────
-- TODO : trouvez les produits dont le prix est supérieur à la moyenne générale
--        (sous-requête dans le WHERE)

-- TODO : affichez chaque produit avec son prix ET le prix moyen (sous-requête dans SELECT)

-- ── Exercice 2 : Sous-requêtes avec IN ────────────────────
-- TODO : trouvez les clients qui ont au moins une commande 'livree'
--        (sous-requête avec IN)

-- TODO : trouvez les produits qui n'ont jamais été commandés
--        (sous-requête avec NOT IN)

-- ── Exercice 3 : Sous-requête corrélée ───────────────────
-- TODO : pour chaque produit, affichez son nom, son prix,
--        et sa position par rapport à la moyenne de sa catégorie
--        (sous-requête corrélée comparant au AVG de la même categorie_id)

-- ── Exercice 4 : Sous-requête dans FROM (table dérivée) ───
-- TODO : trouvez les clients dont le total de commandes est supérieur à 500
--        en utilisant une sous-requête dans FROM

-- ── Exercice 5 : Vues (VIEWS) ─────────────────────────────
-- TODO : créez une vue "vue_produits_categories" qui joint produits et categories
--        (affiche : produit.id, produit.nom, prix, stock, categorie.nom AS categorie)

-- TODO : utilisez cette vue pour trouver les produits Electronique de moins de 1000€

-- TODO : créez une vue "vue_stats_clients" avec :
--        id_client, nom, nb_commandes, total_achats

-- ── Exercice 6 : Transactions ─────────────────────────────
-- TODO : simulez une commande complète dans une transaction :
--        1. Insérez une nouvelle commande pour client_id=1
--        2. Insérez 2 lignes dans commande_produits
--        3. Mettez à jour le stock des 2 produits commandés (stock - quantite)
--        4. Mettez à jour le total de la commande
--        5. COMMIT si tout va bien

-- TODO : simulez une transaction qui échoue et faites un ROLLBACK :
--        essayez d'insérer un produit avec un prix négatif → doit échouer
--        puis faites ROLLBACK

-- ── Exercice 7 : Procédure stockée ────────────────────────
-- TODO : créez une procédure "calculer_total_commande" qui prend un commande_id en paramètre
--        et met à jour la colonne "total" de la commande avec la somme des (quantite * prix_unitaire)

-- TODO : appelez cette procédure pour la commande id=1

-- ── Exercice 8 : Nettoyage ────────────────────────────────
-- TODO : supprimez les vues créées
-- TODO : supprimez la procédure créée
