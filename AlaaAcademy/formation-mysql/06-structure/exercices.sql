-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 06 : Structure & Index
--  Exercices — Complétez les TODO
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : ALTER TABLE — ajouter des colonnes ───────
-- TODO : ajoutez une colonne "telephone" VARCHAR(20) NULL à la table clients

-- TODO : ajoutez une colonne "poids_kg" DECIMAL(6,3) NULL à la table produits
--        (placez-la après la colonne "stock")

-- ── Exercice 2 : ALTER TABLE — modifier des colonnes ──────
-- TODO : changez le type de "ville" dans clients de VARCHAR(100) à VARCHAR(150)

-- TODO : ajoutez une valeur par défaut 'non_renseigne' à la colonne ville des clients

-- ── Exercice 3 : ALTER TABLE — supprimer et renommer ──────
-- TODO : supprimez la colonne "telephone" que vous venez d'ajouter

-- TODO : renommez la colonne "poids_kg" en "poids" dans produits

-- ── Exercice 4 : Créer des index ──────────────────────────
-- TODO : créez un index simple sur produits(prix) nommé "idx_produits_prix"

-- TODO : créez un index sur clients(email) — que remarquez-vous ?
--        (indice : email a déjà une contrainte UNIQUE)

-- TODO : créez un index composite sur commandes(client_id, statut)
--        nommé "idx_commandes_client_statut"

-- ── Exercice 5 : EXPLAIN ──────────────────────────────────
-- TODO : analysez le plan d'exécution de cette requête :
--        SELECT * FROM produits WHERE prix > 500;
--        Quel type de scan ? Quel index est utilisé ?

-- TODO : analysez le plan d'exécution de :
--        SELECT * FROM commandes WHERE client_id = 1;

-- ── Exercice 6 : Contraintes ──────────────────────────────
-- TODO : ajoutez une contrainte CHECK sur produits pour que le stock >= 0

-- TODO : ajoutez une contrainte UNIQUE sur commande_produits
--        pour (commande_id, produit_id) — existe-t-elle déjà ?

-- ── Exercice 7 : SHOW et informations ─────────────────────
-- TODO : affichez tous les index de la table produits (SHOW INDEX FROM ...)

-- TODO : affichez le DDL complet de la table commandes (SHOW CREATE TABLE ...)

-- TODO : listez toutes les tables de la base avec leurs informations (SHOW TABLE STATUS)

-- ── Exercice 8 : Nettoyage ────────────────────────────────
-- TODO : supprimez les index créés dans l'exercice 4

-- TODO : remettez la table produits dans son état initial (supprimez poids)
