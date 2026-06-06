-- ══════════════════════════════════════════════════════════
--  Formation MySQL — Module 03 : Jointures (JOINs)
--  Exercices — Complétez les TODO
-- ══════════════════════════════════════════════════════════

USE formation_mysql;

-- ── Exercice 1 : INNER JOIN simple ────────────────────────
-- TODO : affichez le nom du produit ET le nom de sa catégorie
--        (jointure produits ↔ categories)

-- TODO : affichez les commandes avec le nom du client associé

-- ── Exercice 2 : INNER JOIN avec alias ────────────────────
-- TODO : même requête que ci-dessus mais en utilisant des alias de tables (p, c)
--        pour produits et categories

-- ── Exercice 3 : LEFT JOIN ────────────────────────────────
-- TODO : listez TOUS les produits avec leur catégorie
--        (y compris les produits sans catégorie)

-- TODO : listez TOUS les clients avec le nombre de commandes chacun
--        (0 si pas de commande)

-- ── Exercice 4 : Jointure triple ──────────────────────────
-- TODO : affichez le détail complet des commandes :
--        nom_client, date_commande, statut, nom_produit, quantite, prix_unitaire
--        (jointures: commandes ↔ clients, commandes ↔ commande_produits ↔ produits)

-- ── Exercice 5 : Filtrer sur le résultat d'une jointure ───
-- TODO : commandes du client 'Alice Martin' (utilisez le nom, pas l'id)

-- TODO : produits de la catégorie 'Electronique'

-- ── Exercice 6 : LEFT JOIN anti-join ──────────────────────
-- TODO : trouvez les clients qui n'ont AUCUNE commande
--        (LEFT JOIN + WHERE commandes.id IS NULL)

-- TODO : trouvez les produits qui n'ont jamais été commandés

-- ── Exercice 7 : Agrégation avec JOIN ─────────────────────
-- TODO : pour chaque client, affichez son nom et le total cumulé de ses commandes
--        (jointure clients ↔ commandes, GROUP BY, SUM)

-- TODO : pour chaque catégorie, affichez son nom et le nombre de produits qu'elle contient

-- ── Exercice 8 : CROSS JOIN ───────────────────────────────
-- TODO : générez toutes les combinaisons possibles de (client, statut possible)
--        CROSS JOIN entre clients et une liste de statuts
--        Indice : sous-requête ou table inline pour les statuts
