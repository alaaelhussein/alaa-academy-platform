-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 01 : Introduction & Types
--  Exercices — Complétez les TODO
-- ══════════════════════════════════════════════════════════

-- Prérequis : connectez-vous à MySQL avec un client (MySQL Workbench, phpMyAdmin, CLI)
--   mysql -u root -p

-- ── Exercice 1 : Créer la base de données ─────────────────
-- TODO : créez la base "formation_mysql" si elle n'existe pas déjà

-- TODO : sélectionnez la base formation_mysql pour les requêtes suivantes

-- ── Exercice 2 : Créer la table categories ─────────────────
-- TODO : créez la table "categories" avec les colonnes :
--   - id       : entier auto-incrémenté, clé primaire
--   - nom      : chaîne 100 chars, obligatoire, unique
--   - description : texte long, nullable

-- ── Exercice 3 : Créer la table produits ──────────────────
-- TODO : créez la table "produits" avec les colonnes :
--   - id           : entier auto-incrémenté, clé primaire
--   - nom          : chaîne 200 chars, obligatoire
--   - prix         : décimal(10,2), obligatoire, doit être >= 0
--   - stock        : entier, défaut 0
--   - categorie_id : entier, clé étrangère vers categories(id)
--   - created_at   : datetime, défaut = heure courante

-- ── Exercice 4 : Créer la table clients ───────────────────
-- TODO : créez la table "clients" avec :
--   - id         : entier auto-incrémenté, clé primaire
--   - nom        : varchar(150), obligatoire
--   - email      : varchar(200), unique, obligatoire
--   - ville      : varchar(100)
--   - created_at : datetime, défaut CURRENT_TIMESTAMP

-- ── Exercice 5 : Créer la table commandes ─────────────────
-- TODO : créez la table "commandes" avec :
--   - id             : entier auto-incrémenté, clé primaire
--   - client_id      : entier, FK vers clients(id) avec ON DELETE RESTRICT
--   - date_commande  : datetime, défaut CURRENT_TIMESTAMP
--   - statut         : ENUM('attente','confirmee','expediee','livree','annulee'), défaut 'attente'
--   - total          : decimal(10,2), défaut 0.00

-- ── Exercice 6 : Insérer des données ──────────────────────
-- TODO : insérez 3 catégories : Électronique, Vêtements, Alimentation

-- TODO : insérez 4 produits (au moins un par catégorie)

-- TODO : insérez 3 clients avec des emails différents

-- ── Exercice 7 : Vérifier le résultat ─────────────────────
-- TODO : affichez le contenu de chaque table créée

-- TODO : affichez la structure de la table produits avec DESCRIBE

-- ── Exercice 8 : Types de données ─────────────────────────
-- TODO : créez une table "demo_types" avec au moins une colonne de chaque type :
--   TINYINT, SMALLINT, INT, BIGINT, DECIMAL(8,2), FLOAT,
--   CHAR(10), VARCHAR(255), TEXT,
--   DATE, TIME, DATETIME, TIMESTAMP,
--   BOOLEAN, ENUM('A','B','C')
