-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 06 : Structure & Index
--  Solutions complètes avec commentaires pédagogiques
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : Ajouter des colonnes ─────────────────────
-- Pourquoi NULL et pas NOT NULL : on ne peut pas forcer une valeur sur les lignes existantes
-- sans fournir une valeur par défaut
ALTER TABLE clients ADD COLUMN telephone VARCHAR(20) NULL;

-- AFTER spécifie la position de la colonne (MySQL-specific, non standard SQL)
ALTER TABLE produits ADD COLUMN poids_kg DECIMAL(6,3) NULL AFTER stock;

-- ── Exercice 2 : Modifier des colonnes ────────────────────
-- MODIFY COLUMN change le type sans renommer
ALTER TABLE clients MODIFY COLUMN ville VARCHAR(150) NULL;

-- Pourquoi DEFAULT : les nouvelles lignes sans ville seront 'non_renseigne'
ALTER TABLE clients MODIFY COLUMN ville VARCHAR(150) NULL DEFAULT 'non_renseigne';

-- ── Exercice 3 : Supprimer et renommer ────────────────────
ALTER TABLE clients DROP COLUMN telephone;

-- CHANGE COLUMN permet de renommer ET changer le type en même temps
ALTER TABLE produits CHANGE COLUMN poids_kg poids DECIMAL(6,3) NULL;

-- ── Exercice 4 : Index ────────────────────────────────────
-- Pourquoi un index sur prix : accélère WHERE prix > X, ORDER BY prix
CREATE INDEX idx_produits_prix ON produits(prix);

-- MySQL créé automatiquement un index pour les contraintes UNIQUE et PRIMARY KEY
-- Créer un index sur email échouera ou créera un doublon — vérifier avec SHOW INDEX
SHOW INDEX FROM clients;
-- La colonne email a déjà un index UNIQUE "email" — pas besoin d'en ajouter un

-- Index composite : efficace pour WHERE client_id = X AND statut = Y
-- ou pour WHERE client_id = X seul (règle du préfixe gauche)
CREATE INDEX idx_commandes_client_statut ON commandes(client_id, statut);

-- ── Exercice 5 : EXPLAIN ──────────────────────────────────
-- type = range signifie que MySQL utilise un index pour une plage de valeurs
EXPLAIN SELECT * FROM produits WHERE prix > 500;
-- Résultat attendu : type=range, key=idx_produits_prix

-- Avec une FK, MySQL crée automatiquement un index sur client_id
EXPLAIN SELECT * FROM commandes WHERE client_id = 1;
-- Résultat attendu : type=ref, key=fk_commandes_clients (ou idx_commandes_client_statut)

-- ── Exercice 6 : Contraintes ──────────────────────────────
-- CHECK valide les données à l'insertion/mise à jour (MySQL 8.0.16+)
ALTER TABLE produits ADD CONSTRAINT chk_stock_positif CHECK (stock >= 0);

-- La PRIMARY KEY composite (commande_id, produit_id) sert déjà de UNIQUE
-- SHOW CREATE TABLE le confirme :
SHOW CREATE TABLE commande_produits;

-- ── Exercice 7 : Informations ─────────────────────────────
-- SHOW INDEX : affiche tous les index, leur type, cardinalité, colonnes
SHOW INDEX FROM produits;

-- SHOW CREATE TABLE : DDL complet pour documentation ou migration
SHOW CREATE TABLE commandes;

-- SHOW TABLE STATUS : taille, moteur, nombre de lignes, charset...
SHOW TABLE STATUS FROM formation_mysql;

-- ── Exercice 8 : Nettoyage ────────────────────────────────
-- Pourquoi DROP INDEX : trop d'index ralentit les INSERT/UPDATE/DELETE
DROP INDEX idx_produits_prix ON produits;
DROP INDEX idx_commandes_client_statut ON commandes;

ALTER TABLE produits DROP COLUMN poids;
ALTER TABLE produits DROP CHECK chk_stock_positif;
