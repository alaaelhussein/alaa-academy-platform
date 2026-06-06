-- ══════════════════════════════════════════════════════════
--  Mini-Projet 06 : Conception & Optimisation Schéma
--  Solution complète — Structure & Index
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Partie 1 : Analyse des index existants ────────────────
SHOW INDEX FROM produits;
SHOW INDEX FROM commandes;
SHOW INDEX FROM clients;

-- ── Partie 2 : Requêtes à analyser avec EXPLAIN ──────────
-- Requête 1 : recherche par prix
EXPLAIN SELECT * FROM produits WHERE prix > 100 ORDER BY prix;

-- Requête 2 : jointure commandes/clients
EXPLAIN SELECT co.id, cl.nom, co.total
FROM commandes co JOIN clients cl ON co.client_id = cl.id
WHERE cl.ville = 'Paris';

-- Requête 3 : stats par catégorie
EXPLAIN SELECT c.nom, COUNT(*), AVG(p.prix)
FROM produits p JOIN categories c ON p.categorie_id = c.id
GROUP BY c.id;

-- ── Partie 3 : Création des index manquants ──────────────
-- Index sur prix (pour ORDER BY prix et WHERE prix > ...)
CREATE INDEX IF NOT EXISTS idx_produits_prix ON produits(prix);

-- Index sur ville (pour WHERE ville = 'Paris')
CREATE INDEX IF NOT EXISTS idx_clients_ville ON clients(ville);

-- Index composite commandes (client_id, statut)
CREATE INDEX IF NOT EXISTS idx_commandes_client_statut ON commandes(client_id, statut);

-- Vérification post-index
EXPLAIN SELECT * FROM produits WHERE prix > 100 ORDER BY prix;

-- ── Partie 4 : Évolution du schéma ───────────────────────
-- Ajouter une colonne de description aux produits
ALTER TABLE produits ADD COLUMN description TEXT NULL AFTER nom;

-- Ajouter un index FULLTEXT pour la recherche
ALTER TABLE produits ADD FULLTEXT INDEX ft_produits_nom_desc (nom, description);

-- Créer une table de log des modifications de prix
CREATE TABLE IF NOT EXISTS prix_historique (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  produit_id   INT UNSIGNED NOT NULL,
  ancien_prix  DECIMAL(10,2) NOT NULL,
  nouveau_prix DECIMAL(10,2) NOT NULL,
  modifie_le   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (produit_id) REFERENCES produits(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ── Partie 5 : Rapport des index ─────────────────────────
SELECT
  TABLE_NAME,
  INDEX_NAME,
  COLUMN_NAME,
  NON_UNIQUE,
  INDEX_TYPE
FROM information_schema.STATISTICS
WHERE TABLE_SCHEMA = 'formation_mysql'
ORDER BY TABLE_NAME, INDEX_NAME, SEQ_IN_INDEX;

-- ── Nettoyage ─────────────────────────────────────────────
DROP TABLE IF EXISTS prix_historique;
ALTER TABLE produits DROP COLUMN IF EXISTS description;
DROP INDEX IF EXISTS idx_produits_prix ON produits;
DROP INDEX IF EXISTS idx_clients_ville ON clients;
DROP INDEX IF EXISTS idx_commandes_client_statut ON commandes;
