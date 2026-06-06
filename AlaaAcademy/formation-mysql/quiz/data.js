/* ══════════════════════════════════════════════════
   Formation MySQL — Données Quiz
   QUIZ_DATA_SQL : 90 questions (SQL01–SQL08 + SQLFINAL)
   Format : { q, choices: [A,B,C,D], answer: 0|1|2|3, expl }
   ══════════════════════════════════════════════════ */

const QUIZ_DATA_SQL = {

  SQL01: {
    id: 'SQL01', emoji: '🗄️', titre: 'Introduction & Types',
    module: '01-introduction', couleur: '#00758f',
    questions: [
      {
        q: "Quel type MySQL stocke un entier entre 0 et 4 294 967 295 ?",
        choices: ["INT UNSIGNED", "BIGINT", "SMALLINT", "TINYINT"],
        answer: 0,
        expl: "INT UNSIGNED couvre 0 à 4 294 967 295. TINYINT UNSIGNED va de 0 à 255. BIGINT supporte des valeurs encore plus grandes."
      },
      {
        q: "Quelle est la différence principale entre CHAR(10) et VARCHAR(10) ?",
        choices: [
          "CHAR est de longueur fixe, VARCHAR est variable",
          "VARCHAR est plus rapide que CHAR",
          "CHAR accepte uniquement des chiffres",
          "VARCHAR a une limite de 255 caractères"
        ],
        answer: 0,
        expl: "CHAR(10) occupe toujours 10 octets (complété par des espaces), VARCHAR(10) utilise seulement l'espace nécessaire + 1 ou 2 octets pour la longueur."
      },
      {
        q: "Quelle commande crée une nouvelle base de données MySQL ?",
        choices: ["NEW DATABASE formation;", "CREATE DATABASE formation;", "MAKE DATABASE formation;", "ADD DATABASE formation;"],
        answer: 1,
        expl: "La syntaxe correcte est CREATE DATABASE nom; ou CREATE DATABASE IF NOT EXISTS nom;"
      },
      {
        q: "Quelle contrainte garantit que chaque ligne d'une table est identifiable de manière unique ?",
        choices: ["UNIQUE", "NOT NULL", "PRIMARY KEY", "INDEX"],
        answer: 2,
        expl: "PRIMARY KEY combine UNIQUE + NOT NULL. Elle identifie chaque ligne de façon unique et ne peut pas contenir de valeur NULL."
      },
      {
        q: "Quel moteur de stockage MySQL supporte les transactions et les clés étrangères ?",
        choices: ["MyISAM", "MEMORY", "InnoDB", "CSV"],
        answer: 2,
        expl: "InnoDB est le moteur par défaut de MySQL 5.5+. Il supporte les transactions ACID, les clés étrangères et le verrouillage au niveau des lignes."
      },
      {
        q: "Que fait la clause IF NOT EXISTS dans CREATE TABLE ?",
        choices: [
          "Elle cree la table seulement si la base n'existe pas",
          "Elle ignore l'erreur si la table existe deja",
          "Elle verifie que toutes les colonnes sont NULL",
          "Elle cree une table temporaire"
        ],
        answer: 1,
        expl: "CREATE TABLE IF NOT EXISTS evite une erreur si la table existe deja. Utile dans les scripts d'initialisation."
      },
      {
        q: "Quel type de donnee utiliser pour stocker une date ET une heure (ex: 2024-01-15 10:30:00) ?",
        choices: ["DATE", "TIME", "TIMESTAMP", "DATETIME"],
        answer: 3,
        expl: "DATETIME stocke une date+heure de '1000-01-01 00:00:00' a '9999-12-31 23:59:59'. TIMESTAMP a une plage plus limitee mais se convertit selon le fuseau horaire."
      },
      {
        q: "Que signifie AUTO_INCREMENT sur une colonne entiere ?",
        choices: [
          "La valeur est incrementee automatiquement a chaque INSERT",
          "La colonne s'incremente a chaque SELECT",
          "La valeur augmente de 10 en 10",
          "La colonne est automatiquement indexee"
        ],
        answer: 0,
        expl: "AUTO_INCREMENT genere automatiquement un entier unique croissant a chaque INSERT. Utilise generalement sur la PRIMARY KEY."
      },
      {
        q: "Quelle commande liste toutes les tables d'une base de donnees ?",
        choices: ["LIST TABLES;", "SHOW TABLES;", "SELECT * FROM tables;", "DESCRIBE DATABASE;"],
        answer: 1,
        expl: "SHOW TABLES; liste les tables de la base courante. DESCRIBE nomtable; affiche la structure d'une table specifique."
      },
      {
        q: "Quelle est la syntaxe pour definir une cle etrangere lors du CREATE TABLE ?",
        choices: [
          "LINK KEY (col) REFERENCES autre(col)",
          "FOREIGN KEY (col) REFERENCES autre(col)",
          "EXTERNAL KEY (col) FROM autre(col)",
          "REF KEY (col) TO autre(col)"
        ],
        answer: 1,
        expl: "FOREIGN KEY (col) REFERENCES autre_table(col) est la syntaxe standard. On peut ajouter ON DELETE CASCADE ou ON DELETE RESTRICT."
      }
    ]
  },

  SQL02: {
    id: 'SQL02', emoji: '🔍', titre: 'SELECT & Filtres',
    module: '02-select', couleur: '#00b4d8',
    questions: [
      {
        q: "Quelle clause filtre les lignes renvoyees par un SELECT ?",
        choices: ["FILTER", "WHERE", "HAVING", "LIMIT"],
        answer: 1,
        expl: "WHERE filtre les lignes AVANT l'agregation. HAVING filtre APRES GROUP BY. LIMIT borne le nombre de resultats."
      },
      {
        q: "Comment trier les resultats par prix du plus cher au moins cher ?",
        choices: ["ORDER BY prix ASC", "ORDER BY prix DESC", "SORT BY prix -1", "FILTER BY prix DESC"],
        answer: 1,
        expl: "ORDER BY colonne DESC trie par ordre decroissant. ASC (croissant) est l'ordre par defaut."
      },
      {
        q: "Quel operateur LIKE correspond a 'commence par Du' ?",
        choices: ["LIKE '%Du'", "LIKE 'Du%'", "LIKE '%Du%'", "LIKE 'Du_'"],
        answer: 1,
        expl: "'Du%' = commence par 'Du'. '%Du' = se termine par 'Du'. '%Du%' = contient 'Du'. '_' remplace exactement un caractere."
      },
      {
        q: "Comment recuperer les lignes 21 a 30 d'une requete ?",
        choices: ["LIMIT 20, 30", "LIMIT 10 OFFSET 20", "LIMIT 30 OFFSET 10", "ROWS 21 TO 30"],
        answer: 1,
        expl: "LIMIT 10 OFFSET 20 saute les 20 premiers et retourne les 10 suivants (lignes 21-30). Equivalent: LIMIT 20, 10."
      },
      {
        q: "Que fait SELECT DISTINCT ville FROM clients ?",
        choices: [
          "Selectionne la premiere ville de chaque client",
          "Retourne chaque ville une seule fois, sans doublons",
          "Retourne toutes les villes triees alphabetiquement",
          "Compte le nombre de villes distinctes"
        ],
        answer: 1,
        expl: "DISTINCT elimine les doublons dans le resultat. Chaque valeur unique de ville apparait une seule fois."
      },
      {
        q: "Comment selectionner les produits dont le prix est compris entre 10 et 50 inclus ?",
        choices: [
          "WHERE prix > 10 AND prix < 50",
          "WHERE prix BETWEEN 10 AND 50",
          "WHERE prix IN (10, 50)",
          "WHERE 10 <= prix OR prix <= 50"
        ],
        answer: 1,
        expl: "BETWEEN 10 AND 50 est equivalent a >= 10 AND <= 50 (bornes incluses). C'est plus lisible pour les plages."
      },
      {
        q: "Quel operateur teste si une valeur appartient a une liste fixe ?",
        choices: ["EXISTS", "CONTAINS", "IN", "ANY"],
        answer: 2,
        expl: "IN ('Paris', 'Lyon', 'Bordeaux') est equivalent a = 'Paris' OR = 'Lyon' OR = 'Bordeaux'. Bien plus lisible pour des listes."
      },
      {
        q: "Comment selectionner les clients dont l'email est NULL ?",
        choices: [
          "WHERE email = NULL",
          "WHERE email == NULL",
          "WHERE email IS NULL",
          "WHERE ISNULL(email) = 1"
        ],
        answer: 2,
        expl: "NULL ne peut pas etre compare avec = ou !=. On utilise IS NULL ou IS NOT NULL. WHERE email = NULL retourne toujours 0 lignes."
      },
      {
        q: "Quelle est la syntaxe pour creer un alias de colonne 'prix_ttc' pour prix * 1.2 ?",
        choices: [
          "prix * 1.2 NAME prix_ttc",
          "prix * 1.2 AS prix_ttc",
          "ALIAS prix * 1.2 = prix_ttc",
          "prix_ttc = prix * 1.2"
        ],
        answer: 1,
        expl: "AS alias est la syntaxe standard. On peut aussi omettre AS : prix * 1.2 prix_ttc. L'alias est utilisable dans ORDER BY mais pas dans WHERE."
      },
      {
        q: "Quel operateur logique retourne vrai si AU MOINS UNE des conditions est vraie ?",
        choices: ["AND", "NOT", "OR", "XOR"],
        answer: 2,
        expl: "OR retourne vrai si une ou plusieurs conditions sont vraies. AND exige que toutes soient vraies. NOT inverse la condition."
      }
    ]
  },

  SQL03: {
    id: 'SQL03', emoji: '🔗', titre: 'Jointures (JOINs)',
    module: '03-jointures', couleur: '#48cae4',
    questions: [
      {
        q: "Que retourne un INNER JOIN ?",
        choices: [
          "Toutes les lignes de la table gauche",
          "Toutes les lignes de la table droite",
          "Uniquement les lignes ayant une correspondance dans les deux tables",
          "Le produit cartesien des deux tables"
        ],
        answer: 2,
        expl: "INNER JOIN (ou juste JOIN) retourne les lignes qui ont une correspondance dans LES DEUX tables selon la condition ON."
      },
      {
        q: "Que retourne un LEFT JOIN quand une ligne de gauche n'a pas de correspondance a droite ?",
        choices: [
          "La ligne est ignoree",
          "NULL pour toutes les colonnes de la table droite",
          "Une ligne vide",
          "Une erreur"
        ],
        answer: 1,
        expl: "LEFT JOIN retourne TOUTES les lignes de la table gauche. Pour celles sans correspondance a droite, les colonnes droites sont NULL."
      },
      {
        q: "Comment joindre les tables clients (c) et commandes (co) sur l'id client ?",
        choices: [
          "FROM clients c JOIN commandes co WHERE c.id = co.client_id",
          "FROM clients c INNER JOIN commandes co ON c.id = co.client_id",
          "FROM clients c, commandes co ON c.id = co.client_id",
          "FROM clients c LINK commandes co BY c.id = co.client_id"
        ],
        answer: 1,
        expl: "La syntaxe correcte est JOIN ... ON condition. On peut aussi ecrire INNER JOIN explicitement. La virgule (ancienne syntaxe) utilise WHERE pour la condition."
      },
      {
        q: "Qu'est-ce qu'une auto-jointure (self join) ?",
        choices: [
          "Une jointure automatique creee par MySQL",
          "Une jointure d'une table avec elle-meme, avec des alias differents",
          "Une jointure qui se repete plusieurs fois",
          "Un JOIN sans condition ON"
        ],
        answer: 1,
        expl: "Une self join joint une table avec elle-meme. Exemple: employes e JOIN employes m ON e.manager_id = m.id pour trouver les managers."
      },
      {
        q: "Que fait un CROSS JOIN ?",
        choices: [
          "Joint deux tables sur une cle etrangere",
          "Retourne le produit cartesien: chaque ligne de A combinee avec chaque ligne de B",
          "Retourne les lignes presents dans A mais pas dans B",
          "Joint en ignorant les NULL"
        ],
        answer: 1,
        expl: "CROSS JOIN retourne n x m lignes (n=nb lignes table A, m=nb lignes table B). Rarement utilise directement mais utile pour generer des combinaisons."
      },
      {
        q: "Pour combiner les resultats de deux SELECT avec les memes colonnes, on utilise :",
        choices: ["MERGE", "COMBINE", "UNION", "CONCAT"],
        answer: 2,
        expl: "UNION combine les resultats de deux SELECT en eliminant les doublons. UNION ALL conserve les doublons. Les colonnes doivent correspondre."
      },
      {
        q: "Dans SELECT p.nom, c.nom FROM produits p JOIN categories c ON p.categorie_id = c.id, a quoi sert AS ou p. ?",
        choices: [
          "Renomme les tables de facon permanente",
          "Cree un alias temporaire pour eviter l'ambiguite et raccourcir les noms",
          "Filtre les colonnes NULL",
          "Cree une copie de la table"
        ],
        answer: 1,
        expl: "Les alias de table (p, c) raccourcissent les noms et sont obligatoires pour disambiguer les colonnes de meme nom dans plusieurs tables."
      },
      {
        q: "Qu'est-ce qu'un RIGHT JOIN ?",
        choices: [
          "Comme un LEFT JOIN mais retourne toutes les lignes de la table droite",
          "Un INNER JOIN plus rapide",
          "Un JOIN avec un index sur la colonne droite",
          "Une jointure qui trie par la colonne droite"
        ],
        answer: 0,
        expl: "RIGHT JOIN retourne TOUTES les lignes de la table droite. Les lignes gauche sans correspondance ont des colonnes gauches a NULL. Equivalent a LEFT JOIN en inversant les tables."
      },
      {
        q: "Comment trouver les clients n'ayant AUCUNE commande avec un LEFT JOIN ?",
        choices: [
          "LEFT JOIN commandes ON ... WHERE commandes.id != NULL",
          "LEFT JOIN commandes ON ... WHERE commandes.id IS NULL",
          "ANTI JOIN commandes ON ...",
          "LEFT JOIN commandes ON ... HAVING commandes.id = 0"
        ],
        answer: 1,
        expl: "LEFT JOIN + WHERE table_droite.id IS NULL est le pattern 'anti-join': clients sans correspondance dans commandes."
      },
      {
        q: "Combien de tables peut-on joindre dans une seule requete SQL ?",
        choices: [
          "Maximum 2",
          "Maximum 4",
          "Maximum 16",
          "Autant que necessaire (MySQL supporte 61 joins par requete)"
        ],
        answer: 3,
        expl: "MySQL supporte jusqu'a 61 tables par requete. En pratique, plus de 5-6 jointures devient difficile a maintenir et peut impacter les performances."
      }
    ]
  },

  SQL04: {
    id: 'SQL04', emoji: '📊', titre: 'Agregation & GROUP BY',
    module: '04-agregation', couleur: '#0077b6',
    questions: [
      {
        q: "Que retourne COUNT(*) ?",
        choices: [
          "Le nombre de valeurs non-NULL dans toutes les colonnes",
          "Le nombre total de lignes, y compris celles avec des NULL",
          "La somme de toutes les valeurs numeriques",
          "Le nombre de colonnes de la table"
        ],
        answer: 1,
        expl: "COUNT(*) compte TOUTES les lignes, meme celles avec des NULL. COUNT(col) compte uniquement les lignes ou la colonne est non-NULL."
      },
      {
        q: "Quelle clause filtre les groupes APRES un GROUP BY ?",
        choices: ["WHERE", "FILTER", "HAVING", "LIMIT"],
        answer: 2,
        expl: "HAVING filtre les groupes apres agregation (comme WHERE pour les lignes). Exemple: HAVING COUNT(*) > 5 pour garder les groupes de plus de 5 elements."
      },
      {
        q: "Peut-on utiliser une fonction d'agregation directement dans un WHERE ?",
        choices: [
          "Oui, toujours",
          "Oui, mais seulement avec COUNT",
          "Non, il faut utiliser HAVING",
          "Oui, avec la clause AGGREGATE"
        ],
        answer: 2,
        expl: "WHERE s'execute AVANT le GROUP BY, donc les fonctions d'agregation n'existent pas encore. Pour filtrer sur SUM(), COUNT() etc., utilisez HAVING."
      },
      {
        q: "Que fait GROUP BY categorie_id dans un SELECT ?",
        choices: [
          "Trie les resultats par categorie_id",
          "Regroupe les lignes ayant la meme valeur de categorie_id",
          "Filtre les lignes selon la categorie",
          "Cree un index sur categorie_id"
        ],
        answer: 1,
        expl: "GROUP BY regroupe les lignes ayant la meme valeur. Les fonctions d'agregation (SUM, COUNT...) s'appliquent ensuite a chaque groupe."
      },
      {
        q: "Quelle fonction SQL calcule la moyenne d'une colonne numerique ?",
        choices: ["MEAN()", "AVERAGE()", "AVG()", "MED()"],
        answer: 2,
        expl: "AVG(colonne) calcule la moyenne arithmetique, en ignorant les NULL. SUM(col)/COUNT(col) donne le meme resultat si pas de NULL."
      },
      {
        q: "Comment obtenir le chiffre d'affaires total par client ?",
        choices: [
          "SELECT client_id, TOTAL(montant) FROM commandes",
          "SELECT client_id, SUM(total) FROM commandes GROUP BY client_id",
          "SELECT client_id, COUNT(total) FROM commandes ORDER BY client_id",
          "GROUP BY client_id SELECT SUM(total) FROM commandes"
        ],
        answer: 1,
        expl: "SUM(total) avec GROUP BY client_id calcule la somme des commandes pour chaque client. L'ordre des clauses est fixe: SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT"
      },
      {
        q: "Quelle fonction retourne la valeur maximale d'une colonne ?",
        choices: ["GREATEST()", "TOP()", "MAX()", "CEILING()"],
        answer: 2,
        expl: "MAX(colonne) retourne la plus grande valeur. MIN() retourne la plus petite. Ces fonctions ignorent les NULL."
      },
      {
        q: "Que fait ROUND(4.567, 2) ?",
        choices: ["4.56", "4.57", "4.60", "5.00"],
        answer: 1,
        expl: "ROUND(valeur, decimales) arrondit au nombre de decimales indique. ROUND(4.567, 2) = 4.57 (arrondi au centieme superieur car le 7 > 5)."
      },
      {
        q: "Quelle fonction concatene les valeurs d'un groupe en une chaine ?",
        choices: ["CONCAT_GROUP()", "STRING_AGG()", "GROUP_CONCAT()", "MERGE_STRINGS()"],
        answer: 2,
        expl: "GROUP_CONCAT(colonne SEPARATOR ', ') concatene toutes les valeurs d'un groupe. Exemple: retourner tous les tags d'un article en une seule cellule."
      },
      {
        q: "Dans la requete SELECT ville, COUNT(*) FROM clients GROUP BY ville ORDER BY 2 DESC, que fait ORDER BY 2 ?",
        choices: [
          "Trie par la 2e table",
          "Trie par la 2e colonne du SELECT (COUNT(*))",
          "Trie les 2 premiers groupes",
          "C'est une erreur de syntaxe"
        ],
        answer: 1,
        expl: "ORDER BY suivi d'un nombre reference la position de la colonne dans le SELECT. ORDER BY 2 = ORDER BY COUNT(*). Pratique mais moins lisible que le nom de la colonne."
      }
    ]
  },

  SQL05: {
    id: 'SQL05', emoji: '✏️', titre: 'INSERT / UPDATE / DELETE',
    module: '05-modifications', couleur: '#f0c419',
    questions: [
      {
        q: "Comment inserer plusieurs lignes en une seule requete INSERT ?",
        choices: [
          "INSERT INTO t VALUES (...); INSERT INTO t VALUES (...);",
          "INSERT INTO t VALUES (...), (...), (...);",
          "INSERT MULTIPLE INTO t VALUES (...), (...);",
          "MULTI INSERT INTO t (...), (...);"
        ],
        answer: 1,
        expl: "INSERT INTO t (col1, col2) VALUES (v1a, v2a), (v1b, v2b), (v1c, v2c); insere plusieurs lignes en une seule operation, bien plus efficace."
      },
      {
        q: "Que se passe-t-il si on execute UPDATE produits SET prix = prix * 1.1 SANS clause WHERE ?",
        choices: [
          "Seule la premiere ligne est mise a jour",
          "MySQL retourne une erreur",
          "Toutes les lignes de la table sont mises a jour",
          "La requete est ignoree"
        ],
        answer: 2,
        expl: "Sans WHERE, UPDATE modifie TOUTES les lignes de la table. En production, activer le Safe Mode ou toujours inclure une clause WHERE."
      },
      {
        q: "Quelle est la difference principale entre DELETE et TRUNCATE ?",
        choices: [
          "DELETE supprime la table, TRUNCATE supprime les donnees",
          "TRUNCATE est plus rapide, reinitialise l'AUTO_INCREMENT et ne peut pas etre annule avec ROLLBACK",
          "DELETE ne peut pas utiliser WHERE",
          "TRUNCATE garde les 10 premieres lignes"
        ],
        answer: 1,
        expl: "TRUNCATE est DDL (pas DML): plus rapide car ne logge pas chaque ligne, reinitialise l'auto-increment, mais ne peut pas etre annule dans une transaction."
      },
      {
        q: "Que fait INSERT ... ON DUPLICATE KEY UPDATE ?",
        choices: [
          "Insere si la ligne n'existe pas, met a jour si la cle est dupliquee",
          "Insere toujours une nouvelle ligne",
          "Ignore l'insert si la cle existe deja",
          "Cree une copie de la ligne dupliquee"
        ],
        answer: 0,
        expl: "ON DUPLICATE KEY UPDATE est un UPSERT: si la PRIMARY KEY ou UNIQUE KEY existe, il execute UPDATE; sinon INSERT. Tres utile pour les donnees de reference."
      },
      {
        q: "Comment copier toutes les lignes de commandes_archive vers commandes ?",
        choices: [
          "COPY FROM commandes_archive TO commandes;",
          "INSERT INTO commandes SELECT * FROM commandes_archive;",
          "MOVE commandes_archive INTO commandes;",
          "UPDATE commandes SET * = commandes_archive.*;"
        ],
        answer: 1,
        expl: "INSERT INTO table SELECT ... FROM autre_table; copie les donnees. Les structures des colonnes doivent etre compatibles."
      },
      {
        q: "Dans un UPDATE, comment modifier plusieurs colonnes simultanement ?",
        choices: [
          "UPDATE t SET a=1; UPDATE t SET b=2;",
          "UPDATE t SET a=1 AND b=2 WHERE id=1;",
          "UPDATE t SET a=1, b=2 WHERE id=1;",
          "UPDATE t (a, b) VALUES (1, 2) WHERE id=1;"
        ],
        answer: 2,
        expl: "SET col1=val1, col2=val2 permet de modifier plusieurs colonnes en une seule requete. Chaque affectation est separee par une virgule."
      },
      {
        q: "Que fait REPLACE INTO t (id, nom) VALUES (5, 'Alice') ?",
        choices: [
          "Remplace le texte 'nom' par 'Alice' dans la table",
          "Supprime la ligne id=5 puis insere une nouvelle ligne",
          "Met a jour uniquement la colonne nom",
          "Cree une nouvelle table avec ces valeurs"
        ],
        answer: 1,
        expl: "REPLACE INTO supprime la ligne si la cle existe, puis insere une nouvelle. Contrairement a ON DUPLICATE KEY, toutes les colonnes non specifiees prennent leur valeur par defaut."
      },
      {
        q: "Quel mot-cle limite le nombre de lignes affectees par un DELETE ou UPDATE ?",
        choices: ["MAX", "TOP", "LIMIT", "ROWS"],
        answer: 2,
        expl: "DELETE FROM t WHERE ... LIMIT 100; supprime au maximum 100 lignes. Utile pour les suppressions par lots sur de grandes tables."
      },
      {
        q: "Qu'est-ce qu'un 'soft delete' (suppression douce) ?",
        choices: [
          "Supprimer avec DELETE tres lentement",
          "Marquer une ligne comme supprimee via une colonne (ex: deleted_at) sans la supprimer physiquement",
          "Sauvegarder la ligne avant de la supprimer",
          "Supprimer seulement les donnees sensibles"
        ],
        answer: 1,
        expl: "Le soft delete ajoute une colonne deleted_at TIMESTAMP NULL. La ligne reste en base mais est filtree dans les requetes (WHERE deleted_at IS NULL). Permet l'historique et la restauration."
      },
      {
        q: "Quelle syntaxe permet de conditionner un UPDATE avec les donnees d'une autre table ?",
        choices: [
          "UPDATE t1 JOIN t2 ON t1.id = t2.ref_id SET t1.col = t2.val WHERE ...",
          "UPDATE t1 FROM t2 SET t1.col = t2.val",
          "UPDATE t1 USING t2 SET t1.col = t2.val",
          "UPDATE t1 WHERE t1.id IN JOIN t2"
        ],
        answer: 0,
        expl: "MySQL supporte UPDATE avec JOIN: UPDATE t1 JOIN t2 ON condition SET t1.col = t2.val WHERE ... Tres utile pour les mises a jour basees sur des donnees d'une autre table."
      }
    ]
  },

  SQL06: {
    id: 'SQL06', emoji: '🏗️', titre: 'Structure & Index',
    module: '06-structure', couleur: '#3fb950',
    questions: [
      {
        q: "Comment ajouter une colonne 'telephone' VARCHAR(20) a la table clients ?",
        choices: [
          "MODIFY TABLE clients ADD telephone VARCHAR(20);",
          "ALTER TABLE clients ADD COLUMN telephone VARCHAR(20);",
          "INSERT COLUMN telephone VARCHAR(20) INTO clients;",
          "UPDATE TABLE clients ADD telephone VARCHAR(20);"
        ],
        answer: 1,
        expl: "ALTER TABLE t ADD COLUMN nom TYPE; ajoute une colonne. On peut specifier AFTER col ou FIRST pour la position."
      },
      {
        q: "Quel type d'index garantit que deux lignes ne peuvent avoir la meme valeur dans une colonne ?",
        choices: ["INDEX", "FULLTEXT", "UNIQUE", "PRIMARY"],
        answer: 2,
        expl: "UNIQUE INDEX interdit les doublons (comme PRIMARY KEY mais sans l'obligation NOT NULL). Une colonne UNIQUE peut contenir NULL (plusieurs NULL sont toleres)."
      },
      {
        q: "Sur quelle(s) colonne(s) est-il le plus utile de creer un index ?",
        choices: [
          "Toutes les colonnes pour maximiser les performances",
          "Uniquement les colonnes PRIMARY KEY",
          "Les colonnes utilisees dans WHERE, JOIN ON et ORDER BY frequemment",
          "Uniquement les colonnes de type INT"
        ],
        answer: 2,
        expl: "Les index accelerent les recherches sur les colonnes filtrees ou jointes. Trop d'index ralentit les INSERT/UPDATE/DELETE. L'analyse EXPLAIN aide a identifier les index manquants."
      },
      {
        q: "Que fait EXPLAIN SELECT * FROM produits WHERE prix > 100 ?",
        choices: [
          "Execute la requete et explique les resultats",
          "Affiche le plan d'execution de la requete sans l'executer",
          "Cree automatiquement les index manquants",
          "Retourne les statistiques de la table"
        ],
        answer: 1,
        expl: "EXPLAIN (ou EXPLAIN ANALYZE) montre comment MySQL execute la requete: quel index est utilise, combien de lignes sont scannees, le type de jointure..."
      },
      {
        q: "Qu'est-ce qu'un index composite (multi-colonne) ?",
        choices: [
          "Un index sur plusieurs tables",
          "Un index qui stocke les valeurs des colonnes",
          "Un index sur plusieurs colonnes, l'ordre des colonnes est important",
          "Un index qui se met a jour automatiquement"
        ],
        answer: 2,
        expl: "INDEX (col1, col2) est efficace pour les requetes filtrant sur col1 seule ou sur col1 + col2. Moins efficace si on filtre uniquement sur col2 (regle du prefixe gauche)."
      },
      {
        q: "Comment renommer la table 'produits' en 'articles' ?",
        choices: [
          "RENAME TABLE produits TO articles;",
          "ALTER TABLE produits RENAME articles;",
          "Les deux syntaxes sont correctes",
          "UPDATE TABLE produits SET name = 'articles';"
        ],
        answer: 2,
        expl: "Les deux syntaxes fonctionnent: RENAME TABLE old TO new; et ALTER TABLE old RENAME TO new; sont equivalentes en MySQL."
      },
      {
        q: "Quel est l'impact de trop d'index sur une table ?",
        choices: [
          "Les SELECT sont plus lents",
          "Les INSERT, UPDATE et DELETE sont plus lents car chaque index doit etre maintenu",
          "La table prend moins d'espace disque",
          "Les transactions sont impossibles"
        ],
        answer: 1,
        expl: "Chaque index est une structure de donnees supplementaire a maintenir. Sur une table avec beaucoup d'ecriture, trop d'index degrade les performances globales."
      },
      {
        q: "Comment changer le type de la colonne 'prix' de FLOAT en DECIMAL(10,2) ?",
        choices: [
          "ALTER TABLE produits MODIFY COLUMN prix DECIMAL(10,2);",
          "UPDATE TABLE produits CHANGE prix DECIMAL(10,2);",
          "CHANGE TABLE produits prix TO DECIMAL(10,2);",
          "ALTER COLUMN produits.prix TYPE DECIMAL(10,2);"
        ],
        answer: 0,
        expl: "ALTER TABLE t MODIFY COLUMN col nouveau_type; change le type. Attention: peut echouer si les donnees existantes ne sont pas convertibles."
      },
      {
        q: "Que signifie un 'full table scan' dans EXPLAIN (type = ALL) ?",
        choices: [
          "MySQL utilise l'index optimal",
          "MySQL lit chaque ligne de la table sans utiliser d'index",
          "MySQL fait une sauvegarde complete",
          "La requete utilise tous les index disponibles"
        ],
        answer: 1,
        expl: "type = ALL dans EXPLAIN signifie que MySQL parcourt chaque ligne. Sur une grande table, c'est tres lent. La solution est souvent d'ajouter un index sur la colonne filtree."
      },
      {
        q: "Comment supprimer un index nomme 'idx_prix' de la table produits ?",
        choices: [
          "DELETE INDEX idx_prix FROM produits;",
          "REMOVE INDEX idx_prix ON produits;",
          "DROP INDEX idx_prix ON produits;",
          "ALTER TABLE produits DESTROY INDEX idx_prix;"
        ],
        answer: 2,
        expl: "DROP INDEX nom ON table; supprime l'index. Pour la PRIMARY KEY: ALTER TABLE t DROP PRIMARY KEY;"
      }
    ]
  },

  SQL07: {
    id: 'SQL07', emoji: '⚡', titre: 'Sous-requetes, Vues & Transactions',
    module: '07-avance', couleur: '#d2a8ff',
    questions: [
      {
        q: "Qu'est-ce qu'une sous-requete correlee ?",
        choices: [
          "Une requete qui reference une autre base de donnees",
          "Une sous-requete qui reference une colonne de la requete externe",
          "Une requete executee en parallele",
          "Une requete qui retourne plusieurs colonnes"
        ],
        answer: 1,
        expl: "Une sous-requete correlee est re-executee pour chaque ligne de la requete externe. Ex: WHERE prix > (SELECT AVG(prix) FROM produits WHERE categorie_id = p.categorie_id)"
      },
      {
        q: "Que cree CREATE VIEW vente_mensuelle AS SELECT ... ?",
        choices: [
          "Une table temporaire qui expire au bout d'un mois",
          "Une requete stockee sous un nom, re-executee a chaque appel",
          "Une copie figee des donnees au moment de la creation",
          "Une table virtuelle indexee"
        ],
        answer: 1,
        expl: "Une VIEW est une requete stockee. A chaque SELECT * FROM vente_mensuelle, MySQL execute la requete sous-jacente. Les donnees sont toujours a jour."
      },
      {
        q: "Dans une transaction, que fait ROLLBACK ?",
        choices: [
          "Sauvegarde les modifications dans un fichier de sauvegarde",
          "Annule toutes les modifications depuis le dernier START TRANSACTION",
          "Valide partiellement les modifications",
          "Relance la transaction depuis le debut"
        ],
        answer: 1,
        expl: "ROLLBACK annule toutes les operations depuis START TRANSACTION (ou BEGIN). Garantit l'atomicite: soit tout reussit, soit rien n'est applique."
      },
      {
        q: "Que garantit la propriete ACID d'une transaction ?",
        choices: [
          "Atomicite, Coherence, Isolation, Durabilite",
          "Automatisation, Correction, Integration, Distribution",
          "Acces, Controle, Index, Donnees",
          "Asynchrone, Cache, Index, Duplication"
        ],
        answer: 0,
        expl: "ACID: Atomicite (tout ou rien), Coherence (la BDD reste valide), Isolation (transactions separees), Durabilite (les changements committed survivent aux pannes)."
      },
      {
        q: "Qu'est-ce qu'un TRIGGER en MySQL ?",
        choices: [
          "Un index special declenche par une requete lente",
          "Une procedure automatiquement executee avant/apres un INSERT, UPDATE ou DELETE",
          "Un type de cle etrangere qui se met a jour automatiquement",
          "Une vue qui se rafraichit automatiquement"
        ],
        answer: 1,
        expl: "TRIGGER: code SQL execute automatiquement BEFORE ou AFTER un evenement (INSERT, UPDATE, DELETE) sur une table. Utile pour l'audit ou les contraintes complexes."
      },
      {
        q: "Quelle est la difference entre EXISTS et IN dans une sous-requete ?",
        choices: [
          "EXISTS retourne les valeurs, IN retourne vrai/faux",
          "EXISTS s'arrete des la premiere correspondance (plus efficace sur de grandes tables), IN compare toute la liste",
          "IN est plus rapide qu'EXISTS dans tous les cas",
          "Il n'y a aucune difference fonctionnelle"
        ],
        answer: 1,
        expl: "EXISTS est souvent plus efficace: il s'arrete des que la sous-requete retourne une ligne. IN charge toutes les valeurs de la sous-requete en memoire avant de comparer."
      },
      {
        q: "Quelle est la difference entre une PROCEDURE et une FUNCTION en MySQL ?",
        choices: [
          "PROCEDURE peut prendre des parametres, FUNCTION non",
          "FUNCTION retourne une valeur scalaire, PROCEDURE peut executer plusieurs operations et ne retourne pas de valeur directement",
          "FUNCTION est plus rapide que PROCEDURE",
          "PROCEDURE ne peut pas modifier les donnees"
        ],
        answer: 1,
        expl: "FUNCTION retourne une valeur et s'utilise dans un SELECT. PROCEDURE est appelee avec CALL, peut avoir des params IN/OUT/INOUT et ne retourne pas de valeur directement."
      },
      {
        q: "Que fait WITH cte AS (SELECT ...) SELECT * FROM cte ?",
        choices: [
          "Cree une vue permanente nommee 'cte'",
          "Definit une expression de table commune (CTE) temporaire pour la requete",
          "Execute deux requetes en parallele",
          "Declare une variable SQL"
        ],
        answer: 1,
        expl: "WITH ... AS ... est une CTE (Common Table Expression): sous-requete nommee valable pour la requete suivante. Ameliore la lisibilite et permet la recursivite (WITH RECURSIVE)."
      },
      {
        q: "Comment s'assurer qu'une transaction est isolee des autres transactions concurrentes ?",
        choices: [
          "Ajouter LOCK TABLE avant la transaction",
          "Utiliser le niveau d'isolation adequat (SERIALIZABLE, REPEATABLE READ...)",
          "Executer la transaction dans un thread separe",
          "Ajouter un index sur les colonnes modifiees"
        ],
        answer: 1,
        expl: "MySQL propose 4 niveaux: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ (defaut InnoDB), SERIALIZABLE. Plus l'isolation est haute, moins il y a de problemes de concurrence mais plus il y a de verrous."
      },
      {
        q: "Peut-on mettre a jour des donnees via une vue (VIEW) ?",
        choices: [
          "Jamais, les vues sont toujours en lecture seule",
          "Oui, si la vue est simple (pas de GROUP BY, DISTINCT, JOIN, sous-requete)",
          "Oui, toujours, les vues sont transparentes",
          "Seulement si la vue a ete creee avec WITH CHECK OPTION"
        ],
        answer: 1,
        expl: "Une vue simple (1 table, pas d'agregation) est modifiable: UPDATE sur la vue modifie la table sous-jacente. Les vues complexes (jointures, GROUP BY) sont en lecture seule."
      }
    ]
  },

  SQL08: {
    id: 'SQL08', emoji: '🔌', titre: 'Connexion PHP & Node.js',
    module: '08-connexion', couleur: '#f78166',
    questions: [
      {
        q: "Quelle extension PHP est recommandee pour se connecter a MySQL en 2024 ?",
        choices: ["mysql_connect()", "mysqli", "PDO avec le driver mysql", "sqlsrv"],
        answer: 2,
        expl: "PDO (PHP Data Objects) est recommande: interface unifiee multi-BDD, requetes preparees, exceptions. mysql_connect() est supprime depuis PHP 7. mysqli est specifique MySQL."
      },
      {
        q: "Pourquoi utiliser des requetes preparees (prepared statements) ?",
        choices: [
          "Pour accelerer les requetes repetitives seulement",
          "Pour proteger contre l'injection SQL et ameliorer les performances sur les requetes repetees",
          "Parce que MySQL exige les requetes preparees pour tous les INSERT",
          "Pour eviter d'ecrire du SQL en minuscules"
        ],
        answer: 1,
        expl: "Les requetes preparees separent le code SQL des donnees: les parametres ne peuvent pas etre interpretes comme du SQL. Elles protegent contre l'injection SQL et optimisent les requetes repetees."
      },
      {
        q: "Dans PDO, comment passer des parametres a une requete preparee ?",
        choices: [
          "Par concatenation de chaine: $pdo->query('SELECT * FROM t WHERE id=' . $id)",
          "Via bindParam(), bindValue() ou en passant un tableau a execute([$val])",
          "En utilisant sprintf() avec %s",
          "En passant les valeurs dans le constructeur PDO"
        ],
        answer: 1,
        expl: "execute([':id' => $id]) ou bindParam(':id', $id) lient les parametres de facon securisee. Ne JAMAIS concatener des variables utilisateur dans le SQL."
      },
      {
        q: "Quel package Node.js est couramment utilise pour se connecter a MySQL ?",
        choices: ["node-mysql", "mysql2", "db-mysql", "sql-node"],
        answer: 1,
        expl: "mysql2 est la version moderne de mysql, avec support des Promises, des PreparedStatements et des pools de connexions. Installation: npm install mysql2"
      },
      {
        q: "Que fait createPool() dans mysql2 ?",
        choices: [
          "Cree une nouvelle base de donnees",
          "Cree un pool de connexions reutilisables pour eviter d'ouvrir/fermer une connexion a chaque requete",
          "Cree un pool de threads pour les requetes paralleles",
          "Genere automatiquement les requetes SQL"
        ],
        answer: 1,
        expl: "Un pool maintient des connexions ouvertes et les reutilise. Bien plus efficace qu'ouvrir/fermer une connexion a chaque requete HTTP en production."
      },
      {
        q: "Comment utiliser mysql2 en mode Promise (async/await) ?",
        choices: [
          "const result = await mysql2.query(...)",
          "const [rows] = await pool.promise().query('SELECT ...')",
          "pool.asyncQuery('SELECT ...').then(...)",
          "await pool.execute({ sql: 'SELECT ...' })"
        ],
        answer: 1,
        expl: "pool.promise() retourne une version promise-ifiee du pool. const [rows, fields] = await pool.promise().query(sql, params); permet l'utilisation avec async/await."
      },
      {
        q: "Que retourne fetchAll(PDO::FETCH_ASSOC) ?",
        choices: [
          "Un objet PDO avec toutes les lignes",
          "Un tableau de tableaux associatifs, chaque cle etant le nom de la colonne",
          "Un objet JSON des lignes",
          "Un tableau d'objets stdClass"
        ],
        answer: 1,
        expl: "PDO::FETCH_ASSOC retourne un tableau PHP ou chaque ligne est un tableau associatif [nom_colonne => valeur]. PDO::FETCH_OBJ retourne des objets. PDO::FETCH_CLASS mappe vers une classe."
      },
      {
        q: "Quelle option PDO active les exceptions pour les erreurs SQL ?",
        choices: [
          "PDO::ATTR_EXCEPTION => true",
          "PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION",
          "PDO::ERRMODE => 'exception'",
          "PDO::THROW_ERRORS => PDO::ALWAYS"
        ],
        answer: 1,
        expl: "PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION lance une PDOException en cas d'erreur SQL. Recommande: permet de gerer les erreurs avec try/catch plutot que de verifier chaque retour."
      },
      {
        q: "Comment securiser les identifiants de connexion MySQL en production ?",
        choices: [
          "Les ecrire en dur dans le code source versionne avec Git",
          "Les stocker dans des variables d'environnement ou un fichier .env hors du repertoire web",
          "Les encoder en base64 dans le code",
          "Utiliser un utilisateur root MySQL avec tous les privileges"
        ],
        answer: 1,
        expl: "Variables d'environnement ou fichier .env (hors de la racine web, dans .gitignore) sont les bonnes pratiques. En production: secrets manager (AWS Secrets Manager, Vault...)."
      },
      {
        q: "Qu'est-ce qu'une transaction en PDO PHP ?",
        choices: [
          "Un paiement en ligne securise",
          "Un groupe d'operations SQL qui sont toutes validees (commit) ou toutes annulees (rollback)",
          "Une requete SELECT sur plusieurs tables",
          "Un type de connexion persistante"
        ],
        answer: 1,
        expl: "pdo->beginTransaction(); operations SQL; pdo->commit() (ou rollback() en cas d'erreur). Essentiel pour les operations multi-tables ou l'atomicite est requise."
      }
    ]
  },

  SQLFINAL: {
    id: 'SQLFINAL', emoji: '🏆', titre: 'QCM Final — MySQL & SQL',
    module: null, couleur: '#f0c419',
    questions: [
      {
        q: "Quelle requete retourne les 5 clients ayant le plus de commandes ?",
        choices: [
          "SELECT client_id, MAX(id) FROM commandes GROUP BY client_id LIMIT 5",
          "SELECT client_id, COUNT(*) AS nb FROM commandes GROUP BY client_id ORDER BY nb DESC LIMIT 5",
          "SELECT TOP 5 client_id FROM commandes ORDER BY COUNT(*)",
          "SELECT client_id FROM commandes HAVING COUNT(*) > 5"
        ],
        answer: 1,
        expl: "COUNT(*) compte les commandes par client, GROUP BY les regroupe, ORDER BY nb DESC trie du plus au moins, LIMIT 5 prend les 5 premiers."
      },
      {
        q: "Comment ajouter une contrainte de cle etrangere a une table existante ?",
        choices: [
          "CREATE FOREIGN KEY ON commandes(client_id) REFERENCES clients(id)",
          "ALTER TABLE commandes ADD FOREIGN KEY (client_id) REFERENCES clients(id)",
          "UPDATE TABLE commandes SET FOREIGN KEY client_id = clients.id",
          "LINK TABLE commandes.client_id TO clients.id"
        ],
        answer: 1,
        expl: "ALTER TABLE t ADD FOREIGN KEY (col) REFERENCES autre(col); ajoute une FK sur une table existante. Necessite que la colonne et les valeurs existantes soient coherentes."
      },
      {
        q: "Dans une transaction, apres START TRANSACTION, on fait 3 INSERT. Le serveur tombe. Que se passe-t-il ?",
        choices: [
          "Les 3 INSERT sont sauvegardes car ils etaient dans la memoire",
          "InnoDB annule automatiquement la transaction incomplete: aucun INSERT n'est sauvegarde",
          "Le premier INSERT est sauvegarde, les deux autres sont perdus",
          "MySQL repete la transaction au redemarrage"
        ],
        answer: 1,
        expl: "La propriete D d'ACID (Durabilite) garantit que les transactions committed survivent. La propriete A (Atomicite) garantit qu'une transaction incomplete est annulee. InnoDB gere ca via son redo/undo log."
      },
      {
        q: "Quel est le resultat de : SELECT * FROM a LEFT JOIN b ON a.id = b.a_id WHERE b.id IS NULL ?",
        choices: [
          "Toutes les lignes de a et b",
          "Les lignes de a qui ont des correspondances dans b",
          "Les lignes de a qui N'ont PAS de correspondance dans b (anti-join)",
          "Les lignes ou b.id contient NULL"
        ],
        answer: 2,
        expl: "LEFT JOIN + WHERE b.id IS NULL = anti-join: retourne uniquement les lignes de a sans correspondance dans b. Pattern tres courant pour trouver les enregistrements orphelins."
      },
      {
        q: "Pourquoi DECIMAL(10,2) est-il prefere a FLOAT pour les montants financiers ?",
        choices: [
          "DECIMAL est plus rapide que FLOAT",
          "DECIMAL stocke la valeur exacte, FLOAT peut avoir des erreurs d'arrondi binaires",
          "FLOAT ne peut pas stocker les negatifs",
          "DECIMAL supporte plus de decimales que FLOAT"
        ],
        answer: 1,
        expl: "FLOAT est binaire: 0.1 + 0.2 peut donner 0.30000000000000004. DECIMAL(10,2) stocke exactement 2 decimales, indispensable pour les calculs financiers."
      },
      {
        q: "Quelle requete trouve les produits dont le prix est superieur a la moyenne de leur categorie ?",
        choices: [
          "SELECT * FROM produits WHERE prix > AVG(prix)",
          "SELECT p.* FROM produits p WHERE p.prix > (SELECT AVG(prix) FROM produits WHERE categorie_id = p.categorie_id)",
          "SELECT * FROM produits JOIN categories ON prix > AVG(prix)",
          "SELECT * FROM produits GROUP BY categorie_id HAVING prix > AVG(prix)"
        ],
        answer: 1,
        expl: "Sous-requete correlee: pour chaque produit p, on calcule la moyenne de sa categorie. C'est le pattern classique de la sous-requete correlee avec comparaison d'agregat."
      },
      {
        q: "Quelle option PDO empeche que des données numeriques soient retournees comme chaines de caracteres ?",
        choices: [
          "PDO::ATTR_STRINGIFY_FETCHES => false",
          "PDO::FETCH_NUMERIC => true",
          "PDO::ATTR_CAST_INTS => true",
          "PDO::NUMERIC_MODE => PDO::NATIVE"
        ],
        answer: 0,
        expl: "PDO::ATTR_STRINGIFY_FETCHES => false (+ PDO::ATTR_EMULATE_PREPARES => false) retourne les entiers comme int et les decimaux comme float au lieu de string."
      },
      {
        q: "Quelle est la meilleure approche pour paginer 1000 lignes par page dans une application web ?",
        choices: [
          "Charger toutes les lignes et les decouper en PHP",
          "SELECT ... LIMIT 1000 OFFSET (page-1)*1000 avec un index sur la colonne de tri",
          "Utiliser un curseur MySQL pour parcourir les resultats",
          "Creer une vue separee par page"
        ],
        answer: 1,
        expl: "LIMIT + OFFSET avec un index sur la colonne ORDER BY est efficace pour les premiereres pages. Pour les grandes offsets (> 100k), le keyset pagination (WHERE id > last_id LIMIT n) est plus performant."
      },
      {
        q: "Que retourne SHOW CREATE TABLE clients; ?",
        choices: [
          "Une liste de tous les enregistrements de la table",
          "Le DDL complet (CREATE TABLE avec colonnes, types, index, FK) de la table",
          "Le schema de la base de donnees",
          "Les permissions sur la table"
        ],
        answer: 1,
        expl: "SHOW CREATE TABLE nom; retourne le script SQL exact pour recreer la table, avec tous les types, contraintes, index et options. Tres utile pour la documentation et les sauvegardes."
      },
      {
        q: "Dans Node.js avec mysql2, comment executer plusieurs requetes dans une transaction ?",
        choices: [
          "pool.transaction([req1, req2, req3])",
          "const conn = await pool.promise().getConnection(); await conn.beginTransaction(); ... await conn.commit(); conn.release();",
          "await pool.promise().query('BEGIN; INSERT...; INSERT...; COMMIT;')",
          "pool.transact(async (conn) => { conn.query(...) })"
        ],
        answer: 1,
        expl: "Pour les transactions en mysql2: getConnection() obtient une connexion dediee, beginTransaction() demarre, commit() ou rollback() termine, release() rend la connexion au pool."
      }
    ]
  }

};
