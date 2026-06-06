-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 08 : Connexion PHP & Node.js
--  Exercices SQL de référence + schémas de test
-- ══════════════════════════════════════════════════════════

-- Ce fichier prépare la base pour les exercices PHP/Node.js du module 08
-- Exécutez-le pour avoir des données fraîches

USE formation_mysql;

-- ── Données supplémentaires pour les exercices API ────────
INSERT IGNORE INTO categories (nom, description) VALUES
  ('Livres',   'Livres et e-books'),
  ('Sport',    'Articles de sport et loisirs');

INSERT IGNORE INTO produits (nom, prix, stock, categorie_id) VALUES
  ('Clean Code (livre)',        35.00, 100, 1),
  ('The Pragmatic Programmer',  42.00,  80, 1),
  ('Chaussures Running X4',     89.90,  60, 5),
  ('Tapis de yoga',             29.99, 120, 5);

-- ── Requêtes préparées : exemples de référence ────────────
-- Ces requêtes montrent les patterns à implémenter en PHP/Node.js

-- Pattern 1 : Lire avec paramètres
-- (En PHP : $stmt = $pdo->prepare("SELECT * FROM produits WHERE id = :id"))
SELECT * FROM produits WHERE id = ?;

-- Pattern 2 : Insérer un enregistrement
-- INSERT INTO produits (nom, prix, stock, categorie_id) VALUES (?, ?, ?, ?);

-- Pattern 3 : Mettre à jour
-- UPDATE produits SET prix = ?, stock = ? WHERE id = ?;

-- Pattern 4 : Supprimer
-- DELETE FROM produits WHERE id = ?;

-- Pattern 5 : Recherche paginée
SELECT id, nom, prix, stock
FROM produits
WHERE (? IS NULL OR nom LIKE CONCAT('%', ?, '%'))
  AND (? IS NULL OR categorie_id = ?)
ORDER BY id
LIMIT ? OFFSET ?;

-- ── Vérification de l'état de la base ─────────────────────
SELECT 'categories' AS table_name, COUNT(*) AS nb FROM categories
UNION ALL
SELECT 'produits',   COUNT(*) FROM produits
UNION ALL
SELECT 'clients',    COUNT(*) FROM clients
UNION ALL
SELECT 'commandes',  COUNT(*) FROM commandes;
