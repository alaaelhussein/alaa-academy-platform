-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 05 : INSERT / UPDATE / DELETE
--  Exercices — Complétez les TODO
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : INSERT simple ────────────────────────────
-- TODO : insérez un nouveau client : "François Blanc", "francois.blanc@test.fr", "Nantes"

-- TODO : insérez un produit : "Tablette 10 pouces", prix 349.99, stock 30, catégorie Electronique

-- ── Exercice 2 : INSERT multi-lignes ──────────────────────
-- TODO : insérez en une seule requête 3 nouveaux produits alimentaires :
--   "The vert BIO 100g"      — 6.90 — stock 200
--   "Miel de lavande 250g"   — 9.50 — stock 150
--   "Huile d'olive vierge"   — 12.80 — stock 80

-- ── Exercice 3 : UPDATE simple ────────────────────────────
-- TODO : mettez à jour le prix du produit "Smartphone Pro 14" à 849.00

-- TODO : augmentez le stock de tous les produits alimentaires (categorie_id = 3) de 50 unités

-- TODO : passez toutes les commandes 'attente' au statut 'confirmee'

-- ── Exercice 4 : UPDATE avec JOIN ─────────────────────────
-- TODO : augmentez de 10% le prix de tous les produits de la catégorie 'Electronique'
--        (utilisez un UPDATE avec JOIN sur la table categories)

-- ── Exercice 5 : DELETE ciblé ─────────────────────────────
-- TODO : supprimez le client que vous venez d'insérer (François Blanc)

-- TODO : supprimez tous les produits dont le stock est à 0

-- ── Exercice 6 : INSERT ... ON DUPLICATE KEY UPDATE ───────
-- TODO : insérez ou mettez à jour une catégorie "Electronique" :
--        si elle existe déjà (doublon sur nom), mettez à jour sa description

-- ── Exercice 7 : INSERT ... SELECT ───────────────────────
-- TODO : créez une table "produits_archive" avec la même structure que produits
--        puis copiez-y tous les produits dont le stock = 0

-- ── Exercice 8 : Soft delete ──────────────────────────────
-- TODO : ajoutez une colonne "deleted_at DATETIME NULL" à la table clients

-- TODO : "supprimez" (soft delete) le client id=5 en mettant deleted_at à NOW()

-- TODO : récupérez tous les clients NON supprimés (deleted_at IS NULL)

-- ── Exercice 9 : Nettoyage ────────────────────────────────
-- TODO : supprimez tous les produits_archive créés (DROP TABLE IF EXISTS)
