-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 02 : SELECT & Filtres
--  Solutions complètes avec commentaires pédagogiques
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : SELECT de base ───────────────────────────
-- Pourquoi éviter SELECT * en prod : charge inutile, moins lisible, fragile aux changements de schéma
SELECT * FROM produits;

SELECT nom, prix FROM produits;

-- Pourquoi DECIMAL * 1.2 : préserve la précision ; avec FLOAT on risque 0.30000000000000004
SELECT nom, prix, ROUND(prix * 1.2, 2) AS prix_ttc FROM produits;

-- ── Exercice 2 : WHERE simple ─────────────────────────────
SELECT * FROM produits WHERE prix > 100;

SELECT * FROM clients WHERE ville = 'Paris';

SELECT * FROM commandes WHERE statut = 'livree';

-- ── Exercice 3 : Opérateurs de comparaison ────────────────
-- BETWEEN inclut les deux bornes (équivalent à >= 20 AND <= 200)
SELECT * FROM produits WHERE prix BETWEEN 20 AND 200;

SELECT * FROM produits WHERE stock < 100;

-- Pourquoi <> et pas != : les deux fonctionnent en MySQL, <> est le standard SQL
SELECT * FROM clients WHERE ville <> 'Paris';

-- ── Exercice 4 : Opérateurs logiques ──────────────────────
-- AND a priorité sur OR — mettre des parenthèses pour clarifier les cas mixtes
SELECT * FROM produits WHERE prix > 50 AND stock > 100;

SELECT * FROM clients WHERE ville = 'Paris' OR ville = 'Lyon';

SELECT * FROM produits WHERE NOT categorie_id = 1;
-- Équivalent, plus lisible :
SELECT * FROM produits WHERE categorie_id != 1;

-- ── Exercice 5 : LIKE et patterns ─────────────────────────
-- % = 0 ou plusieurs caractères quelconques
SELECT * FROM clients WHERE nom LIKE 'A%';

-- Pourquoi LOWER() : MySQL est case-insensitive par défaut pour les VARCHAR avec collation _ci
-- mais LOWER est explicite et portable
SELECT * FROM produits WHERE LOWER(nom) LIKE '%pro%';

SELECT * FROM clients WHERE email LIKE '%@email.fr';

-- ── Exercice 6 : IN et BETWEEN ────────────────────────────
-- IN est équivalent à plusieurs OR mais plus lisible et optimisable par MySQL
SELECT * FROM commandes WHERE statut IN ('livree', 'expediee');

SELECT * FROM produits WHERE prix BETWEEN 5 AND 50;

SELECT * FROM clients WHERE id IN (1, 3, 5);

-- ── Exercice 7 : NULL ─────────────────────────────────────
-- Pourquoi IS NULL et jamais = NULL : NULL = NULL retourne NULL (pas TRUE) en SQL
SELECT * FROM produits WHERE categorie_id IS NULL;

SELECT * FROM clients WHERE ville IS NOT NULL;

-- ── Exercice 8 : ORDER BY et LIMIT ────────────────────────
-- ASC est l'ordre par défaut (souvent omis par convention)
SELECT * FROM produits ORDER BY prix ASC;

SELECT * FROM produits ORDER BY prix DESC LIMIT 3;

-- ORDER BY peut trier sur plusieurs colonnes : si nom identique, trie par ville
SELECT * FROM clients ORDER BY nom ASC, ville ASC;

-- LIMIT n OFFSET m : page 2 = sauter 5, prendre 5
SELECT * FROM produits ORDER BY id LIMIT 5 OFFSET 5;
-- Syntaxe alternative équivalente : LIMIT 5, 5

-- ── Exercice 9 : DISTINCT ─────────────────────────────────
-- DISTINCT élimine les doublons dans le résultat final
SELECT DISTINCT ville FROM clients ORDER BY ville;

SELECT DISTINCT statut FROM commandes;

-- ── Exercice 10 : Combiné ─────────────────────────────────
SELECT
  nom,
  prix,
  stock,
  ROUND(prix * 1.20, 2) AS prix_ttc
FROM produits
WHERE stock > 0
ORDER BY prix ASC
LIMIT 5;
