-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 05 : INSERT / UPDATE / DELETE
--  Solutions complètes avec commentaires pédagogiques
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : INSERT simple ────────────────────────────
-- Pourquoi spécifier les colonnes : protège contre les changements de schéma futurs
INSERT INTO clients (nom, email, ville)
VALUES ('Francois Blanc', 'francois.blanc@test.fr', 'Nantes');

-- D'abord, trouver l'id de la catégorie Electronique
-- SELECT id FROM categories WHERE nom = 'Electronique';  -- → 1
INSERT INTO produits (nom, prix, stock, categorie_id)
VALUES ('Tablette 10 pouces', 349.99, 30, 1);

-- ── Exercice 2 : INSERT multi-lignes ──────────────────────
-- Pourquoi multi-lignes : une seule transaction = plus rapide, plus atomique
INSERT INTO produits (nom, prix, stock, categorie_id) VALUES
  ('The vert BIO 100g',     6.90,  200, 3),
  ('Miel de lavande 250g',  9.50,  150, 3),
  ('Huile d''olive vierge', 12.80,  80, 3);
-- Note : l'apostrophe dans "d'olive" est échappée en '' (double apostrophe) en SQL

-- ── Exercice 3 : UPDATE simple ────────────────────────────
-- TOUJOURS vérifier avec un SELECT avant un UPDATE en production !
-- SELECT * FROM produits WHERE nom = 'Smartphone Pro 14';
UPDATE produits SET prix = 849.00 WHERE nom = 'Smartphone Pro 14';

-- Pourquoi += et pas remplacement : += préserve les valeurs actuelles inconnues
UPDATE produits SET stock = stock + 50 WHERE categorie_id = 3;

UPDATE commandes SET statut = 'confirmee' WHERE statut = 'attente';

-- ── Exercice 4 : UPDATE avec JOIN ─────────────────────────
-- Pourquoi UPDATE avec JOIN : évite une sous-requête, plus lisible et souvent plus performant
UPDATE produits p
JOIN categories c ON p.categorie_id = c.id
SET p.prix = ROUND(p.prix * 1.10, 2)
WHERE c.nom = 'Electronique';

-- Vérification :
SELECT p.nom, p.prix FROM produits p JOIN categories c ON p.categorie_id = c.id WHERE c.nom = 'Electronique';

-- ── Exercice 5 : DELETE ciblé ─────────────────────────────
-- TOUJOURS utiliser WHERE — sans WHERE, DELETE supprime toutes les lignes !
DELETE FROM clients WHERE nom = 'Francois Blanc' AND email = 'francois.blanc@test.fr';

DELETE FROM produits WHERE stock = 0;

-- ── Exercice 6 : INSERT ... ON DUPLICATE KEY UPDATE ───────
-- Pourquoi ON DUPLICATE KEY : UPSERT atomique sans race condition
-- La colonne 'nom' doit avoir une contrainte UNIQUE
INSERT INTO categories (nom, description)
VALUES ('Electronique', 'High-tech, informatique, son et image')
ON DUPLICATE KEY UPDATE description = VALUES(description);

-- ── Exercice 7 : INSERT ... SELECT ───────────────────────
-- Pourquoi copier vers une archive : permet de supprimer les données sans les perdre
CREATE TABLE IF NOT EXISTS produits_archive LIKE produits;

INSERT INTO produits_archive
SELECT * FROM produits WHERE stock = 0;

-- Vérification :
SELECT COUNT(*) FROM produits_archive;

-- ── Exercice 8 : Soft delete ──────────────────────────────
-- Pourquoi soft delete : conserve l'historique, permet la restauration, préserve les FK
ALTER TABLE clients ADD COLUMN deleted_at DATETIME NULL DEFAULT NULL;

UPDATE clients SET deleted_at = NOW() WHERE id = 5;

-- Filtre standard pour exclure les supprimés logiquement
SELECT * FROM clients WHERE deleted_at IS NULL;

-- Restaurer si besoin :
-- UPDATE clients SET deleted_at = NULL WHERE id = 5;

-- ── Exercice 9 : Nettoyage ────────────────────────────────
DROP TABLE IF EXISTS produits_archive;

-- Retirer la colonne soft delete ajoutée (optionnel)
ALTER TABLE clients DROP COLUMN deleted_at;
