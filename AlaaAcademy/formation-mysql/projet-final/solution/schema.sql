-- ============================================================
--  PROJET FINAL — Boutique en Ligne
--  Formation MySQL — schema.sql
--  Script complet : schéma + données + vues + procédures
-- ============================================================

DROP DATABASE IF EXISTS formation_mysql;
CREATE DATABASE formation_mysql
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE formation_mysql;

-- ============================================================
--  TABLES
-- ============================================================

CREATE TABLE categories (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom         VARCHAR(80) NOT NULL UNIQUE,
  description TEXT,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE clients (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom        VARCHAR(80) NOT NULL,
  prenom     VARCHAR(80) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  telephone  VARCHAR(20),
  ville      VARCHAR(80),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE produits (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom          VARCHAR(150) NOT NULL,
  description  TEXT,
  prix         DECIMAL(10,2) NOT NULL CHECK (prix >= 0),
  stock        INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
  categorie_id INT UNSIGNED NOT NULL,
  actif        TINYINT(1) NOT NULL DEFAULT 1,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (categorie_id) REFERENCES categories(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE commandes (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  client_id  INT UNSIGNED NOT NULL,
  statut     ENUM('en_attente','confirmee','expediee','livree','annulee') NOT NULL DEFAULT 'en_attente',
  total      DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE commande_produits (
  commande_id  INT UNSIGNED NOT NULL,
  produit_id   INT UNSIGNED NOT NULL,
  quantite     INT UNSIGNED NOT NULL DEFAULT 1 CHECK (quantite > 0),
  prix_unitaire DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (commande_id, produit_id),
  FOREIGN KEY (commande_id) REFERENCES commandes(id) ON DELETE CASCADE,
  FOREIGN KEY (produit_id)  REFERENCES produits(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================================
--  INDEX DE PERFORMANCE
-- ============================================================

CREATE INDEX idx_produits_categorie ON produits(categorie_id);
CREATE INDEX idx_produits_prix      ON produits(prix);
CREATE INDEX idx_produits_actif     ON produits(actif);
CREATE INDEX idx_commandes_client   ON commandes(client_id);
CREATE INDEX idx_commandes_statut   ON commandes(statut);
CREATE INDEX idx_commandes_date     ON commandes(created_at);

-- ============================================================
--  DONNÉES DE TEST
-- ============================================================

INSERT INTO categories (nom, description) VALUES
  ('Electronique',  'Smartphones, tablettes, accessoires tech'),
  ('Vetements',     'Mode homme, femme, enfants'),
  ('Alimentation',  'Produits frais et épicerie fine'),
  ('Livres',        'Romans, BD, manuels techniques'),
  ('Sport',         'Equipements et vêtements de sport');

INSERT INTO clients (nom, prenom, email, telephone, ville) VALUES
  ('Dupont',   'Alice',   'alice.dupont@mail.fr',   '0612345678', 'Paris'),
  ('Martin',   'Bob',     'bob.martin@mail.fr',     '0623456789', 'Lyon'),
  ('Leclerc',  'Clara',   'clara.leclerc@mail.fr',  '0634567890', 'Bordeaux'),
  ('Moreau',   'David',   'david.moreau@mail.fr',   '0645678901', 'Marseille'),
  ('Bernard',  'Emma',    'emma.bernard@mail.fr',   '0656789012', 'Toulouse'),
  ('Petit',    'Fabrice', 'fabrice.petit@mail.fr',  '0667890123', 'Nice'),
  ('Roux',     'Gael',    'gael.roux@mail.fr',      '0678901234', 'Nantes');

INSERT INTO produits (nom, description, prix, stock, categorie_id) VALUES
  ('iPhone 15',          'Smartphone Apple 128 Go',       899.00,  40, 1),
  ('Samsung Galaxy S24', 'Smartphone Android 256 Go',     799.00,  55, 1),
  ('AirPods Pro',        'Ecouteurs sans fil à réduction', 279.00, 120, 1),
  ('Câble USB-C 2m',     'Charge rapide 60W',               9.99,  500, 1),
  ('T-Shirt Basic',      'Coton bio, coupe classique',     24.90,  200, 2),
  ('Jean Slim',          'Denim stretch, plusieurs tailles',59.90,  80, 2),
  ('Veste Sport',        'Coupe vent imperméable',          89.00,  45, 2),
  ('Café Arabica 250g',  'Origine Éthiopie, torréfaction claire',12.50,300,3),
  ('Chocolat Noir 70%',  'Tablette 100g grand cru',          4.90,  600, 3),
  ('Miel de Provence',   'Pot 500g, AOP',                   18.00,  150, 3),
  ('Clean Code',         'Robert C. Martin — développement', 35.00,  60, 4),
  ('Le Seigneur des Anneaux', 'Coffret intégral',           45.00,  30, 4),
  ('Vélo de Route',      'Carbone, groupe Shimano 105',    1299.00,  8, 5),
  ('Tapis de Yoga',      'Anti-dérapant 6mm',               35.00,  90, 5),
  ('Gourde Inox 750ml',  'Isotherme 24h froid / 12h chaud', 22.00, 180, 5);

INSERT INTO commandes (client_id, statut, total, created_at) VALUES
  (1, 'livree',     908.99, '2025-11-05 10:23:00'),
  (2, 'livree',     139.80, '2025-11-12 14:05:00'),
  (3, 'expediee',   899.00, '2025-12-01 09:15:00'),
  (1, 'livree',      49.80, '2025-12-10 16:40:00'),
  (4, 'confirmee',  364.90, '2026-01-03 11:20:00'),
  (5, 'livree',     810.50, '2026-01-15 08:55:00'),
  (6, 'en_attente', 179.70, '2026-02-02 17:30:00'),
  (2, 'livree',      89.90, '2026-02-18 13:10:00'),
  (7, 'expediee',  1338.00, '2026-03-05 10:00:00'),
  (3, 'annulee',    799.00, '2026-03-12 09:45:00'),
  (4, 'livree',      57.40, '2026-04-01 12:00:00'),
  (5, 'confirmee',  124.90, '2026-04-20 15:30:00');

INSERT INTO commande_produits (commande_id, produit_id, quantite, prix_unitaire) VALUES
  (1,  1, 1, 899.00),  -- Commande 1 : iPhone
  (1,  4, 1,   9.99),  -- + Câble USB-C
  (2,  5, 2,  24.90),  -- Commande 2 : 2 T-Shirts
  (2,  8, 3,  12.50),  -- + 3 cafés
  (2, 14, 1,  35.00),  -- + tapis yoga
  (3,  1, 1, 899.00),  -- Commande 3 : iPhone
  (4,  9, 2,   4.90),  -- Commande 4 : chocolats
  (4, 10, 2,  18.00),  -- + miels
  (4,  8, 1,  12.50),  -- + café
  (5,  2, 1, 799.00),  -- Commande 5 : Samsung
  (5,  3, 1, 279.00),  -- + AirPods
  (5,  5, 1,  24.90),  -- + T-Shirt
  (6, 11, 1,  35.00),  -- Commande 6 : Clean Code
  (6, 12, 1,  45.00),  -- + Seigneur des Anneaux
  (6, 14, 2,  35.00),  -- + 2 tapis yoga
  (6, 10, 1,  18.00),  -- + miel
  (7,  6, 1,  59.90),  -- Commande 7 : Jean
  (7,  7, 1,  89.90),  -- + Veste sport
  (8,  2, 1, 799.00),  -- Commande 8 : Samsung
  (8, 15, 2,  22.00),  -- + 2 gourdes
  (9, 13, 1,1299.00),  -- Commande 9 : vélo
  (9, 14, 1,  35.00),  -- + tapis yoga
  (9,  3, 1, 279.00),  -- + AirPods
  (10, 2, 1, 799.00),  -- Commande 10 : Samsung (annulée)
  (11, 9, 4,   4.90),  -- Commande 11 : chocolats
  (11,10, 2,  18.00),  -- + miels
  (12, 1, 1, 899.00),  -- Commande 12 : iPhone (en cours)
  (12, 4, 1,   9.99);  -- + câble

-- ============================================================
--  VUES
-- ============================================================

CREATE OR REPLACE VIEW v_catalogue AS
SELECT
  p.id,
  p.nom,
  p.description,
  p.prix,
  ROUND(p.prix * 1.20, 2)  AS prix_ttc,
  p.stock,
  CASE
    WHEN p.actif = 0    THEN 'Inactif'
    WHEN p.stock = 0    THEN 'Rupture'
    WHEN p.stock < 10   THEN 'Stock faible'
    ELSE                     'Disponible'
  END                        AS disponibilite,
  c.nom                      AS categorie,
  p.created_at
FROM produits p
JOIN categories c ON p.categorie_id = c.id;

CREATE OR REPLACE VIEW v_stats_clients AS
SELECT
  cl.id,
  CONCAT(cl.prenom, ' ', cl.nom)       AS client,
  cl.email,
  cl.ville,
  COUNT(co.id)                          AS nb_commandes,
  COALESCE(SUM(co.total), 0)            AS ca_total,
  COALESCE(AVG(co.total), 0)            AS panier_moyen,
  CASE
    WHEN COALESCE(SUM(co.total),0) > 1000 THEN 'VIP'
    WHEN COALESCE(SUM(co.total),0) >  300 THEN 'Régulier'
    ELSE                                       'Occasionnel'
  END                                   AS segment,
  MAX(co.created_at)                    AS derniere_commande
FROM clients cl
LEFT JOIN commandes co ON cl.id = co.client_id AND co.statut != 'annulee'
GROUP BY cl.id, cl.prenom, cl.nom, cl.email, cl.ville;

-- ============================================================
--  PROCÉDURE STOCKÉE
-- ============================================================

DELIMITER $$

CREATE PROCEDURE recalculer_totaux()
BEGIN
  DECLARE nb_corriges INT DEFAULT 0;

  -- Recalculer le total de chaque commande depuis commande_produits
  UPDATE commandes co
  JOIN (
    SELECT commande_id, SUM(quantite * prix_unitaire) AS total_calc
    FROM commande_produits
    GROUP BY commande_id
  ) t ON co.id = t.commande_id
  SET co.total = t.total_calc
  WHERE co.total != t.total_calc;

  SET nb_corriges = ROW_COUNT();
  SELECT nb_corriges AS commandes_corrigees;
END$$

DELIMITER ;

-- ============================================================
--  REQUÊTES ANALYTIQUES
-- ============================================================

-- Top 5 produits les plus vendus (en quantité)
SELECT
  p.nom,
  c.nom AS categorie,
  SUM(cp.quantite) AS total_vendu,
  SUM(cp.quantite * cp.prix_unitaire) AS ca_genere
FROM commande_produits cp
JOIN produits p ON cp.produit_id = p.id
JOIN categories c ON p.categorie_id = c.id
JOIN commandes co ON cp.commande_id = co.id
WHERE co.statut != 'annulee'
GROUP BY p.id, p.nom, c.nom
ORDER BY total_vendu DESC
LIMIT 5;

-- CA mensuel sur 12 mois glissants
SELECT
  DATE_FORMAT(created_at, '%Y-%m') AS mois,
  COUNT(*)                          AS nb_commandes,
  ROUND(SUM(total), 2)              AS ca
FROM commandes
WHERE statut != 'annulee'
  AND created_at >= DATE_SUB(NOW(), INTERVAL 12 MONTH)
GROUP BY mois
ORDER BY mois;

-- Segmentation clients
SELECT client, segment, ca_total, nb_commandes, derniere_commande
FROM v_stats_clients
ORDER BY ca_total DESC;

-- Produits en rupture ou stock critique
SELECT nom, stock, categorie
FROM v_catalogue
WHERE disponibilite IN ('Rupture', 'Stock faible')
ORDER BY stock;
