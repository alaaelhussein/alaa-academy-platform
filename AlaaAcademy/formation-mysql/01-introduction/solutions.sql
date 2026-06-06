-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 01 : Introduction & Types
--  Solutions complètes avec commentaires pédagogiques
-- ══════════════════════════════════════════════════════════

-- ── Exercice 1 : Créer la base de données ─────────────────
-- Pourquoi IF NOT EXISTS : évite une erreur si le script est relancé
CREATE DATABASE IF NOT EXISTS formation_mysql
  CHARACTER SET utf8mb4       -- support Unicode complet (emojis, accents)
  COLLATE utf8mb4_unicode_ci; -- tri insensible à la casse pour le français

USE formation_mysql;

-- ── Exercice 2 : Table categories ─────────────────────────
-- Pourquoi DROP TABLE IF EXISTS : scripts idempotents, safe à rejouer
DROP TABLE IF EXISTS commande_produits;
DROP TABLE IF EXISTS commandes;
DROP TABLE IF EXISTS produits;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS clients;

CREATE TABLE categories (
  id          INT UNSIGNED    AUTO_INCREMENT PRIMARY KEY,
  nom         VARCHAR(100)    NOT NULL UNIQUE,
  description TEXT            NULL,
  created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
-- Pourquoi UNSIGNED sur id : un id ne peut pas être négatif, double la plage positive

-- ── Exercice 3 : Table produits ───────────────────────────
CREATE TABLE produits (
  id           INT UNSIGNED    AUTO_INCREMENT PRIMARY KEY,
  nom          VARCHAR(200)    NOT NULL,
  prix         DECIMAL(10, 2)  NOT NULL,   -- DECIMAL évite les erreurs d'arrondi FLOAT
  stock        INT             NOT NULL DEFAULT 0,
  categorie_id INT UNSIGNED    NULL,
  created_at   DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_prix_positif CHECK (prix >= 0),
  CONSTRAINT fk_produits_categories
    FOREIGN KEY (categorie_id) REFERENCES categories(id)
    ON DELETE SET NULL          -- si catégorie supprimée, produit devient "sans catégorie"
    ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ── Exercice 4 : Table clients ────────────────────────────
CREATE TABLE clients (
  id         INT UNSIGNED  AUTO_INCREMENT PRIMARY KEY,
  nom        VARCHAR(150)  NOT NULL,
  email      VARCHAR(200)  NOT NULL UNIQUE,
  ville      VARCHAR(100)  NULL,
  created_at DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ── Exercice 5 : Table commandes ──────────────────────────
CREATE TABLE commandes (
  id            INT UNSIGNED  AUTO_INCREMENT PRIMARY KEY,
  client_id     INT UNSIGNED  NOT NULL,
  date_commande DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  statut        ENUM('attente','confirmee','expediee','livree','annulee')
                NOT NULL DEFAULT 'attente',
  total         DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  CONSTRAINT fk_commandes_clients
    FOREIGN KEY (client_id) REFERENCES clients(id)
    ON DELETE RESTRICT   -- interdit la suppression d'un client ayant des commandes
    ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Table de liaison commandes ↔ produits
CREATE TABLE commande_produits (
  commande_id  INT UNSIGNED  NOT NULL,
  produit_id   INT UNSIGNED  NOT NULL,
  quantite     INT UNSIGNED  NOT NULL DEFAULT 1,
  prix_unitaire DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (commande_id, produit_id),  -- clé composite
  FOREIGN KEY (commande_id) REFERENCES commandes(id) ON DELETE CASCADE,
  FOREIGN KEY (produit_id)  REFERENCES produits(id)  ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ── Exercice 6 : Insertion de données ─────────────────────
-- Pourquoi insérer dans l'ordre : respecter les FK (categories avant produits, clients avant commandes)

INSERT INTO categories (nom, description) VALUES
  ('Electronique',  'Appareils électroniques et accessoires high-tech'),
  ('Vetements',     'Prêt-à-porter homme, femme et enfant'),
  ('Alimentation',  'Produits alimentaires et boissons');

-- Pourquoi INSERT multi-lignes : une seule opération = plus rapide et atomique
INSERT INTO produits (nom, prix, stock, categorie_id) VALUES
  ('Smartphone Pro 14',    899.00, 50,  1),
  ('Laptop UltraBook',    1299.00, 20,  1),
  ('T-shirt Premium',       29.99, 200, 2),
  ('Jean Slim Fit',         59.90, 150, 2),
  ('Cafe Arabica 500g',      8.50, 500, 3),
  ('Tablette Chocolat',      3.20, 300, 3),
  ('Casque Bluetooth',      149.00, 80, 1);

INSERT INTO clients (nom, email, ville) VALUES
  ('Alice Martin',    'alice.martin@email.fr',   'Paris'),
  ('Bob Dupont',      'bob.dupont@email.fr',     'Lyon'),
  ('Claire Moreau',   'claire.moreau@email.fr',  'Bordeaux'),
  ('David Lambert',   'david.lambert@email.fr',  'Toulouse'),
  ('Emma Petit',      'emma.petit@email.fr',     'Marseille');

INSERT INTO commandes (client_id, statut, total) VALUES
  (1, 'livree',    928.99),
  (1, 'confirmee', 149.00),
  (2, 'expediee',  89.89),
  (3, 'attente',   3.20),
  (4, 'livree',   1329.00);

INSERT INTO commande_produits (commande_id, produit_id, quantite, prix_unitaire) VALUES
  (1, 1, 1, 899.00),
  (1, 3, 1,  29.99),
  (2, 7, 1, 149.00),
  (3, 3, 2,  29.99),
  (3, 4, 1,  59.90),
  (4, 6, 1,   3.20),
  (5, 2, 1, 1299.00),
  (5, 3, 1,  29.99);

-- ── Exercice 7 : Vérification ─────────────────────────────
SELECT * FROM categories;
SELECT * FROM produits;
SELECT * FROM clients;
SELECT * FROM commandes;

-- Pourquoi DESCRIBE : montre types, nullabilité, défauts, clés
DESCRIBE produits;

-- Vérifier les FK avec SHOW CREATE TABLE
SHOW CREATE TABLE commandes;

-- ── Exercice 8 : Démonstration des types ──────────────────
DROP TABLE IF EXISTS demo_types;
CREATE TABLE demo_types (
  col_tinyint    TINYINT,                   -- -128 à 127
  col_smallint   SMALLINT UNSIGNED,         -- 0 à 65 535
  col_int        INT,                       -- ±2 milliards
  col_bigint     BIGINT,                    -- très grands nombres
  col_decimal    DECIMAL(8, 2),             -- précis, pour l'argent
  col_float      FLOAT,                     -- approché, pour la science
  col_char       CHAR(10),                  -- longueur fixe (complété par espaces)
  col_varchar    VARCHAR(255),              -- longueur variable
  col_text       TEXT,                      -- texte long sans limite pratique
  col_date       DATE,                      -- 'YYYY-MM-DD'
  col_time       TIME,                      -- 'HH:MM:SS'
  col_datetime   DATETIME,                  -- 'YYYY-MM-DD HH:MM:SS'
  col_timestamp  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  col_boolean    BOOLEAN,                   -- alias TINYINT(1), 0=false 1=true
  col_enum       ENUM('A', 'B', 'C')        -- valeurs prédéfinies
) ENGINE=InnoDB;

INSERT INTO demo_types (col_tinyint, col_decimal, col_char, col_varchar, col_date, col_boolean, col_enum)
VALUES (42, 3.14, 'hello', 'Variable length string', CURDATE(), TRUE, 'B');

SELECT * FROM demo_types;
