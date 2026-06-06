const QUIZ_DATA = {
  "01": {
    title: "Introduction aux BDD",
    emoji: "🗄️",
    color: "#3ECF8E",
    module: "01-introduction",
    questions: [
      {
        q: "Qu'est-ce qu'un SGBD ?",
        options: [
          "Un langage de programmation pour créer des sites web",
          "Un Système de Gestion de Bases de Données qui permet de stocker et manipuler des données",
          "Un protocole réseau pour transférer des fichiers",
          "Un framework JavaScript"
        ],
        answer: 1,
        explanation: "SGBD = Système de Gestion de Bases de Données. Exemples : MySQL, PostgreSQL, MongoDB. C'est le logiciel qui gère le stockage, l'accès et la sécurité des données."
      },
      {
        q: "Quel type de base de données utilise des tables avec lignes et colonnes ?",
        options: [
          "Base de données document (NoSQL)",
          "Base de données clé-valeur",
          "Base de données relationnelle (SQL)",
          "Base de données graphe"
        ],
        answer: 2,
        explanation: "Les bases de données relationnelles (SQL) organisent les données en tables avec des colonnes (attributs) et des lignes (enregistrements). Exemples : MySQL, PostgreSQL, SQLite."
      },
      {
        q: "Quel hébergeur offre PostgreSQL avec un free tier en 2026 ?",
        options: [
          "OVHcloud",
          "SiteGround",
          "Supabase",
          "IONOS"
        ],
        answer: 2,
        explanation: "Supabase offre PostgreSQL avec un free tier généreux (2 projets, 500MB). Railway et Render offrent également des free tiers avec PostgreSQL."
      },
      {
        q: "Quelle est la principale différence entre une base SQL et une base clé-valeur comme Redis ?",
        options: [
          "Redis ne peut pas stocker du texte",
          "SQL stocke sur disque avec relations complexes, Redis stocke en mémoire pour la vitesse",
          "Redis est plus récent que SQL",
          "SQL ne supporte pas les transactions"
        ],
        answer: 1,
        explanation: "Redis stocke en RAM pour une latence sous la milliseconde. SQL stocke sur disque avec support des relations, jointures et transactions ACID. Redis complète SQL, il ne le remplace pas."
      },
      {
        q: "Qu'est-ce qu'une clé primaire ?",
        options: [
          "Le mot de passe pour accéder à la base de données",
          "Le premier index créé sur une table",
          "Un identifiant unique qui identifie chaque ligne d'une table",
          "Une colonne obligatoire de type VARCHAR"
        ],
        answer: 2,
        explanation: "La clé primaire (PRIMARY KEY) identifie de façon unique chaque ligne d'une table. Elle est obligatoire, non nulle, et unique. C'est généralement un id auto-incrémenté ou un UUID."
      },
      {
        q: "Quel hébergeur est idéal pour un site WordPress sur hébergement mutualisé ?",
        options: [
          "AWS DynamoDB",
          "Firebase",
          "SiteGround ou Hostinger avec MySQL",
          "Neo4j"
        ],
        answer: 2,
        explanation: "WordPress utilise MySQL. Les hébergeurs mutualisés comme SiteGround, Hostinger ou OVHcloud proposent MySQL par défaut et sont optimisés pour WordPress/PHP."
      },
      {
        q: "Le modèle client/serveur d'une BDD signifie que :",
        options: [
          "La base de données est toujours sur le même serveur que l'application",
          "L'application envoie des requêtes SQL au serveur BDD qui traite et renvoie les résultats",
          "Le client télécharge toute la BDD localement",
          "Il faut obligatoirement un navigateur web pour accéder aux données"
        ],
        answer: 1,
        explanation: "L'application (client) envoie des requêtes SQL via une connexion réseau (TCP) au serveur BDD. Le serveur parse la requête, crée un plan d'exécution, lit les données et renvoie les résultats."
      },
      {
        q: "Quel type de base de données est le mieux adapté pour un réseau social avec des recommandations ?",
        options: [
          "Base de données relationnelle SQL",
          "Base de données clé-valeur",
          "Base de données graphe (Neo4j, Amazon Neptune)",
          "Base de données document"
        ],
        answer: 2,
        explanation: "Les bases de données graphe sont optimisées pour les relations complexes entre entités. Pour un réseau social (amis d'amis, recommandations), les graphes permettent des traversées de relations très efficaces."
      },
      {
        q: "Qu'est-ce qu'une clé étrangère (FOREIGN KEY) ?",
        options: [
          "Une clé d'accès à une BDD distante",
          "Une colonne qui référence la clé primaire d'une autre table",
          "Un index sur une colonne texte",
          "Le mot de passe d'un utilisateur BDD"
        ],
        answer: 1,
        explanation: "La clé étrangère crée un lien entre deux tables en référençant la clé primaire de la table parente. Elle garantit l'intégrité référentielle : impossible de créer une commande pour un utilisateur inexistant."
      },
      {
        q: "Pour un projet Node.js/TypeScript moderne avec free tier, quelle stack est recommandée en 2026 ?",
        options: [
          "Oracle Database sur IBM Cloud",
          "PostgreSQL (Supabase ou Railway) + Prisma",
          "MySQL sur SiteGround",
          "DynamoDB sur AWS"
        ],
        answer: 1,
        explanation: "Pour un projet Node.js/TypeScript moderne, la stack recommandée est PostgreSQL (via Supabase ou Railway pour le free tier) + Prisma pour l'ORM type-safe. C'est déployable en moins d'une heure."
      }
    ]
  },
  "02": {
    title: "Bases du SQL",
    emoji: "📝",
    color: "#00758F",
    module: "02-sql-bases",
    questions: [
      {
        q: "Quelle requête lit toutes les colonnes de la table 'users' ?",
        options: [
          "READ * FROM users;",
          "GET ALL FROM users;",
          "SELECT * FROM users;",
          "FETCH users;"
        ],
        answer: 2,
        explanation: "SELECT * FROM users; est la syntaxe correcte pour lire toutes les colonnes. L'astérisque * signifie 'toutes les colonnes'. En production, préférer sélectionner les colonnes spécifiques."
      },
      {
        q: "Comment filtrer les utilisateurs dont l'âge est supérieur à 18 ?",
        options: [
          "SELECT * FROM users FILTER age > 18;",
          "SELECT * FROM users WHERE age > 18;",
          "SELECT * FROM users HAVING age > 18;",
          "SELECT * FROM users IF age > 18;"
        ],
        answer: 1,
        explanation: "WHERE est la clause pour filtrer les lignes. HAVING s'utilise après GROUP BY pour filtrer les groupes. FILTER et IF n'existent pas en SQL standard."
      },
      {
        q: "Quelle est la syntaxe correcte pour insérer un utilisateur ?",
        options: [
          "ADD INTO users VALUES ('Alaa', 'alaa@ex.com');",
          "INSERT users SET nom='Alaa', email='alaa@ex.com';",
          "INSERT INTO users (nom, email) VALUES ('Alaa', 'alaa@ex.com');",
          "CREATE ROW IN users (nom, email) = ('Alaa', 'alaa@ex.com');"
        ],
        answer: 2,
        explanation: "La syntaxe INSERT INTO table (col1, col2) VALUES (val1, val2) est correcte. Toujours préciser les colonnes pour éviter les erreurs si la structure de la table change."
      },
      {
        q: "Quelle différence entre DELETE et TRUNCATE ?",
        options: [
          "Aucune différence, les deux font la même chose",
          "DELETE supprime ligne par ligne (WHERE possible), TRUNCATE vide toute la table plus rapidement et remet l'auto-increment à 0",
          "TRUNCATE peut être annulé avec ROLLBACK, pas DELETE",
          "DELETE supprime la table entière, TRUNCATE seulement les lignes"
        ],
        answer: 1,
        explanation: "DELETE supprime ligne par ligne (peut avoir un WHERE), TRUNCATE vide toute la table d'un coup (plus rapide) et remet l'auto-increment à 0. TRUNCATE ne peut généralement pas être rollbacké."
      },
      {
        q: "Comment trier les résultats par date de création du plus récent au plus ancien ?",
        options: [
          "ORDER BY created_at NEWEST",
          "SORT BY created_at DESC",
          "ORDER BY created_at DESC",
          "ORDER BY created_at ASC"
        ],
        answer: 2,
        explanation: "ORDER BY col DESC trie du plus grand au plus petit (décroissant = le plus récent en premier pour les dates). ASC (ascendant) est l'ordre par défaut = du plus petit au plus grand."
      },
      {
        q: "Qu'est-ce que GROUP BY fait ?",
        options: [
          "Trie les résultats dans l'ordre alphabétique",
          "Regroupe les lignes ayant les mêmes valeurs dans une colonne pour appliquer des fonctions d'agrégation",
          "Joint deux tables ensemble",
          "Filtre les lignes vides"
        ],
        answer: 1,
        explanation: "GROUP BY regroupe les lignes ayant la même valeur. Utilisé avec des fonctions d'agrégation (COUNT, SUM, AVG). Ex: compter le nombre d'utilisateurs par ville."
      },
      {
        q: "Quelle fonction SQL compte le nombre total de lignes ?",
        options: [
          "TOTAL(*)",
          "SUM(*)",
          "NUMBER(*)",
          "COUNT(*)"
        ],
        answer: 3,
        explanation: "COUNT(*) compte le nombre total de lignes. COUNT(col) compte les valeurs non-NULL d'une colonne spécifique. SUM additionne des valeurs numériques."
      },
      {
        q: "Pour afficher la page 3 avec 10 résultats par page, quelle requête utiliser ?",
        options: [
          "SELECT * FROM articles PAGE 3 SIZE 10;",
          "SELECT * FROM articles LIMIT 10 OFFSET 20;",
          "SELECT * FROM articles LIMIT 30 OFFSET 10;",
          "SELECT * FROM articles SKIP 20 TAKE 10;"
        ],
        answer: 1,
        explanation: "LIMIT 10 OFFSET 20 affiche 10 résultats en sautant les 20 premiers. Page 3 = (3-1) * 10 = 20 de décalage. OFFSET = (page - 1) * limit."
      },
      {
        q: "Quelle clause filtre les GROUPES (après GROUP BY) ?",
        options: [
          "WHERE",
          "FILTER",
          "HAVING",
          "WHEN"
        ],
        answer: 2,
        explanation: "HAVING filtre les groupes APRÈS le GROUP BY. WHERE filtre les lignes AVANT le GROUP BY. Ex: HAVING COUNT(*) > 5 ne garde que les groupes avec plus de 5 lignes."
      },
      {
        q: "Que retourne SELECT AVG(age) FROM users ?",
        options: [
          "L'âge maximum de tous les utilisateurs",
          "La somme de tous les âges",
          "La moyenne des âges de tous les utilisateurs",
          "Le nombre d'utilisateurs"
        ],
        answer: 2,
        explanation: "AVG (Average) calcule la moyenne. Pour les âges : somme de tous les âges divisée par le nombre d'utilisateurs. Les autres fonctions : MAX = maximum, SUM = somme, COUNT = nombre."
      }
    ]
  },
  "03": {
    title: "Modélisation des données",
    emoji: "🏗️",
    color: "#4A90D9",
    module: "03-modelisation",
    questions: [
      {
        q: "Quel type SQL utiliser pour stocker un prix comme 49.99 ?",
        options: [
          "FLOAT",
          "INT",
          "DECIMAL(10,2)",
          "VARCHAR(10)"
        ],
        answer: 2,
        explanation: "DECIMAL(10,2) stocke un nombre décimal exact avec 2 décimales. FLOAT a des erreurs d'arrondi (ex: 49.99 peut être stocké 49.9899999...). Pour les prix, toujours utiliser DECIMAL."
      },
      {
        q: "Quelle contrainte garantit qu'une valeur est unique dans toute la table ?",
        options: [
          "NOT NULL",
          "PRIMARY KEY uniquement",
          "UNIQUE",
          "CHECK"
        ],
        answer: 2,
        explanation: "UNIQUE interdit les doublons dans une colonne (ex: email UNIQUE). PRIMARY KEY implique aussi UNIQUE mais il ne peut y en avoir qu'une par table. UNIQUE peut être ajouté sur plusieurs colonnes."
      },
      {
        q: "Que signifie ON DELETE CASCADE sur une clé étrangère ?",
        options: [
          "Les données sont archivées avant la suppression",
          "La suppression est bloquée si des données liées existent",
          "Quand la ligne parente est supprimée, les lignes enfants sont automatiquement supprimées",
          "La colonne est mise à NULL après suppression"
        ],
        answer: 2,
        explanation: "ON DELETE CASCADE : si un utilisateur est supprimé, tous ses posts/commentaires le sont automatiquement. ON DELETE RESTRICT bloque la suppression. ON DELETE SET NULL met la FK à NULL."
      },
      {
        q: "Comment modéliser une relation N-N entre users et courses ?",
        options: [
          "Ajouter une colonne course_ids dans la table users",
          "Créer une table pivot 'enrollments' avec user_id et course_id comme clé primaire composite",
          "Dupliquer les données de users dans la table courses",
          "Utiliser un champ JSON dans users pour stocker les IDs des cours"
        ],
        answer: 1,
        explanation: "Une relation N-N nécessite une table pivot (table de jonction). La table 'enrollments' avec (user_id, course_id) comme PRIMARY KEY composite crée le lien. Elle peut aussi contenir des colonnes supplémentaires (ex: enrolled_at)."
      },
      {
        q: "Quelle est la différence entre VARCHAR(255) et TEXT ?",
        options: [
          "TEXT ne peut contenir que du texte, VARCHAR accepte les chiffres",
          "VARCHAR(255) limite à 255 caractères, TEXT stocke du texte long illimité",
          "Aucune différence",
          "VARCHAR est uniquement pour MySQL, TEXT pour PostgreSQL"
        ],
        answer: 1,
        explanation: "VARCHAR(n) limite à n caractères, optimisé pour les textes courts de longueur connue (nom, email). TEXT stocke du texte potentiellement très long sans limite pratique (articles, descriptions)."
      },
      {
        q: "Quel type est recommandé pour une colonne booléenne en MySQL ?",
        options: [
          "BOOLEAN ou TINYINT(1)",
          "SMALLINT",
          "VARCHAR(5)",
          "CHAR(1)"
        ],
        answer: 0,
        explanation: "MySQL accepte BOOLEAN (alias de TINYINT(1)) pour les colonnes vrai/faux. TINYINT(1) stocke 0 ou 1. En pratique, MySQL n'a pas de vrai type booléen, il utilise TINYINT(1) en interne."
      },
      {
        q: "Qu'est-ce qu'AUTO_INCREMENT en MySQL ?",
        options: [
          "Une sauvegarde automatique des données",
          "Un mécanisme qui génère automatiquement une valeur incrémentée à chaque INSERT",
          "Un index qui se met à jour automatiquement",
          "Une option pour les mises à jour automatiques de colonnes"
        ],
        answer: 1,
        explanation: "AUTO_INCREMENT génère automatiquement 1, 2, 3... pour la clé primaire à chaque insertion. L'équivalent PostgreSQL est SERIAL. Cela évite de gérer les IDs manuellement."
      },
      {
        q: "Quelle est la relation entre un user et son profil (un user a exactement un profil) ?",
        options: [
          "Relation N-N",
          "Relation 1-N",
          "Relation 1-1",
          "Relation 0-N"
        ],
        answer: 2,
        explanation: "Un user a UN profil, un profil appartient à UN user = relation 1-1. Elle se modélise avec une FK UNIQUE dans la table profiles. La contrainte UNIQUE force le 1-1."
      },
      {
        q: "Pourquoi utiliser UUID comme clé primaire plutôt qu'un INT auto-incrémenté ?",
        options: [
          "UUID est toujours plus rapide que INT",
          "UUID prend moins de place disque",
          "UUID est plus sécurisé (non devinable), meilleur pour les APIs publiques et la synchronisation multi-serveurs",
          "UUID est obligatoire pour PostgreSQL"
        ],
        answer: 2,
        explanation: "UUID (ex: 550e8400-e29b-41d4-a716-446655440000) ne peut pas être deviné par un attaquant (contrairement à /api/users/42 → /api/users/43). Aussi utile pour synchroniser des BDD distribuées."
      },
      {
        q: "Quelle est la valeur de DEFAULT CURRENT_TIMESTAMP dans la définition d'une table ?",
        options: [
          "Stocke '00:00:00' comme valeur par défaut",
          "Stocke automatiquement la date et l'heure de l'insertion",
          "Met à jour la colonne à chaque modification",
          "Crée une contrainte de date minimale"
        ],
        answer: 1,
        explanation: "DEFAULT CURRENT_TIMESTAMP insère automatiquement la date et l'heure actuelles lors d'un INSERT. Idéal pour les colonnes created_at. ON UPDATE CURRENT_TIMESTAMP met à jour à chaque UPDATE."
      }
    ]
  },
  "04": {
    title: "Jointures SQL",
    emoji: "🔗",
    color: "#5A67D8",
    module: "04-jointures",
    questions: [
      {
        q: "Qu'est-ce que INNER JOIN retourne ?",
        options: [
          "Toutes les lignes de la table de gauche",
          "Toutes les lignes des deux tables",
          "Seulement les lignes qui ont une correspondance dans les DEUX tables",
          "Toutes les lignes de la table de droite"
        ],
        answer: 2,
        explanation: "INNER JOIN retourne uniquement les lignes qui ont une correspondance dans les deux tables. Si un user n'a aucune commande, il n'apparaît pas dans un INNER JOIN entre users et orders."
      },
      {
        q: "Quelle requête récupère tous les utilisateurs, même ceux sans commande ?",
        options: [
          "SELECT u.*, o.* FROM users u INNER JOIN orders o ON u.id = o.user_id",
          "SELECT u.*, o.* FROM users u LEFT JOIN orders o ON u.id = o.user_id",
          "SELECT u.*, o.* FROM users u RIGHT JOIN orders o ON u.id = o.user_id",
          "SELECT u.*, o.* FROM users u OUTER JOIN orders o ON u.id = o.user_id"
        ],
        answer: 1,
        explanation: "LEFT JOIN retourne TOUTES les lignes de la table de gauche (users) + les correspondances de droite (orders). Si pas de commande, les colonnes de orders seront NULL."
      },
      {
        q: "Comment trouver les utilisateurs qui n'ont PAS de commande ?",
        options: [
          "SELECT u.* FROM users u INNER JOIN orders o ON u.id = o.user_id WHERE o.id IS NULL",
          "SELECT u.* FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.user_id IS NULL",
          "SELECT u.* FROM users u WHERE NOT EXISTS (SELECT 1 FROM orders WHERE user_id = u.id)",
          "Les options B et C sont correctes"
        ],
        answer: 3,
        explanation: "Deux façons : LEFT JOIN + WHERE right.col IS NULL (les lignes sans correspondance ont NULL côté droit), ou NOT EXISTS avec sous-requête. Les deux fonctionnent, le LEFT JOIN est souvent plus rapide."
      },
      {
        q: "Qu'est-ce qu'une sous-requête corrélée ?",
        options: [
          "Une requête qui s'exécute une seule fois pour toute la requête principale",
          "Une requête dans le SELECT qui référence les colonnes de la requête externe et s'exécute pour chaque ligne",
          "Une requête stockée dans une variable",
          "Un alias pour une table"
        ],
        answer: 1,
        explanation: "Une sous-requête corrélée référence les colonnes de la requête externe. Elle s'exécute pour CHAQUE ligne de la requête principale. Ex: WHERE score > (SELECT AVG(score) FROM quizzes WHERE module = q.module)."
      },
      {
        q: "Quel est l'avantage d'un index sur une colonne utilisée dans WHERE ?",
        options: [
          "Il réduit la taille du fichier de la BDD",
          "Il permet d'éviter les full table scans, réduisant de O(n) à O(log n) la recherche",
          "Il force l'unicité des valeurs",
          "Il compresse les données"
        ],
        answer: 1,
        explanation: "Sans index, MySQL parcourt TOUTES les lignes (O(n) = full table scan). Avec un index (B-tree), la recherche est O(log n). Pour 1 million de lignes : ~1M opérations sans index vs ~20 avec index."
      },
      {
        q: "Qu'est-ce qu'une CTE (Common Table Expression) ?",
        options: [
          "Un type spécial de clé étrangère",
          "Une sous-requête nommée définie avec WITH ... AS (...) avant la requête principale",
          "Un index de type texte complet",
          "Un synonyme pour une vue SQL"
        ],
        answer: 1,
        explanation: "WITH nom AS (SELECT ...) crée une 'table temporaire nommée' utilisable dans la requête suivante. Plus lisible que les sous-requêtes imbriquées, surtout pour les requêtes complexes à plusieurs étapes."
      },
      {
        q: "La commande EXPLAIN en SQL sert à :",
        options: [
          "Afficher la documentation d'une table",
          "Montrer le plan d'exécution d'une requête pour diagnostiquer les performances",
          "Expliquer les erreurs SQL",
          "Afficher les contraintes d'une table"
        ],
        answer: 1,
        explanation: "EXPLAIN affiche le plan d'exécution : quel index est utilisé, si c'est un full table scan, le nombre de lignes estimé. Un 'type: ALL' indique un full scan à optimiser. EXPLAIN ANALYZE exécute réellement et mesure."
      },
      {
        q: "Peut-on chaîner plusieurs JOIN dans une même requête ?",
        options: [
          "Non, on ne peut faire qu'un seul JOIN par requête",
          "Oui, mais seulement si les tables ont une clé primaire numérique",
          "Oui, on peut chaîner autant de JOIN que nécessaire",
          "Oui, mais uniquement en PostgreSQL"
        ],
        answer: 2,
        explanation: "On peut chaîner autant de JOIN que nécessaire. Ex: users INNER JOIN enrollments ON ... INNER JOIN courses ON ... INNER JOIN quizzes ON ... Chaque JOIN ajoute une table à la requête."
      },
      {
        q: "Quelle est la différence entre WHERE et ON dans un JOIN ?",
        options: [
          "Aucune différence, les deux filtrent de la même façon",
          "ON spécifie la condition de jointure (comment relier les tables), WHERE filtre les lignes du résultat final",
          "ON s'utilise avec INNER JOIN uniquement, WHERE avec LEFT JOIN",
          "WHERE est plus rapide que ON"
        ],
        answer: 1,
        explanation: "ON définit comment les tables sont reliées (ex: ON u.id = o.user_id). WHERE filtre ensuite les lignes du résultat. Pour un LEFT JOIN, mettre les filtres dans ON pour ne pas perdre les lignes NULL."
      },
      {
        q: "Quel index utiliser pour une colonne JSONB en PostgreSQL afin d'accélérer les requêtes @> ?",
        options: [
          "INDEX BTREE",
          "INDEX HASH",
          "INDEX GIN",
          "INDEX BRIN"
        ],
        answer: 2,
        explanation: "L'index GIN (Generalized Inverted Index) est optimisé pour les colonnes JSONB, les tableaux et le full-text search. Il indexe les éléments à l'intérieur du JSON/tableau, pas seulement la colonne entière."
      }
    ]
  },
  "05": {
    title: "MySQL en pratique",
    emoji: "🐬",
    color: "#00758F",
    module: "05-mysql",
    questions: [
      {
        q: "Quel outil est inclus dans XAMPP pour gérer MySQL via un navigateur ?",
        options: [
          "MySQL Workbench",
          "DBeaver",
          "phpMyAdmin",
          "TablePlus"
        ],
        answer: 2,
        explanation: "XAMPP inclut phpMyAdmin, une interface web pour gérer MySQL. Accessible via http://localhost/phpmyadmin. MySQL Workbench est une application desktop séparée."
      },
      {
        q: "Quel encodage utiliser pour MySQL pour supporter les emojis ?",
        options: [
          "utf8",
          "latin1",
          "utf8mb4",
          "ascii"
        ],
        answer: 2,
        explanation: "utf8mb4 est le vrai UTF-8 qui supporte les emojis (4 octets). En MySQL, 'utf8' est en réalité un UTF-8 tronqué à 3 octets qui ne supporte pas les emojis. Toujours utiliser utf8mb4."
      },
      {
        q: "Quel type MySQL utiliser pour des valeurs fixes comme 'pending', 'paid', 'shipped' ?",
        options: [
          "VARCHAR(50)",
          "SET",
          "ENUM('pending', 'paid', 'shipped')",
          "TEXT"
        ],
        answer: 2,
        explanation: "ENUM définit une liste de valeurs autorisées. C'est plus efficace que VARCHAR (stocké sur 1-2 octets), empêche les valeurs invalides, et documente les valeurs possibles dans le schéma."
      },
      {
        q: "Comment démarrer MySQL avec Docker ?",
        options: [
          "npm install mysql",
          "docker run -p 3306:3306 -e MYSQL_ROOT_PASSWORD=pass mysql:8.0",
          "mysql --start",
          "service mysql start"
        ],
        answer: 1,
        explanation: "Docker permet de lancer MySQL sans installation. -p 3306:3306 expose le port, -e MYSQL_ROOT_PASSWORD définit le mot de passe root. Ajouter un volume -v pour persister les données."
      },
      {
        q: "En Node.js avec mysql2, quel caractère est utilisé pour les paramètres ?",
        options: [
          ":param",
          "$1, $2...",
          "?",
          "@param"
        ],
        answer: 2,
        explanation: "mysql2 utilise ? comme placeholder. Les valeurs sont passées dans un tableau : pool.query('SELECT * WHERE id = ?', [id]). PostgreSQL utilise $1, $2... PDO PHP utilise :nom ou ?."
      },
      {
        q: "Que retourne result.insertId après un INSERT avec mysql2 ?",
        options: [
          "Le nombre de lignes affectées",
          "L'ID auto-incrémenté de la ligne insérée",
          "La requête SQL exécutée",
          "Un objet de la ligne insérée"
        ],
        answer: 1,
        explanation: "Après un INSERT, result.insertId contient l'ID auto-généré (AUTO_INCREMENT). Exemple : const [result] = await pool.query('INSERT...'); const id = result.insertId;"
      },
      {
        q: "Quelle est la bonne façon de gérer une transaction avec mysql2 ?",
        options: [
          "Les transactions ne sont pas supportées dans mysql2",
          "Utiliser pool.transaction(() => {})",
          "Obtenir une connexion avec getConnection(), beginTransaction(), puis commit() ou rollback()",
          "Envelopper les requêtes dans try/catch suffit"
        ],
        answer: 2,
        explanation: "Workflow : const conn = await pool.getConnection(); conn.beginTransaction(); ... await conn.commit() ou conn.rollback() si erreur; conn.release(). Le try/catch seul ne garantit pas l'atomicité."
      },
      {
        q: "Comment voir la structure d'une table MySQL ?",
        options: [
          "SELECT * FROM INFORMATION_SCHEMA WHERE table='users';",
          "DESCRIBE users; ou SHOW CREATE TABLE users;",
          "SHOW STRUCTURE users;",
          "EXPLAIN TABLE users;"
        ],
        answer: 1,
        explanation: "DESCRIBE users (ou DESC users) affiche les colonnes, types, et contraintes. SHOW CREATE TABLE users affiche le SQL complet pour recréer la table. Les deux fonctionnent."
      },
      {
        q: "Quel port utilise MySQL par défaut ?",
        options: [
          "5432",
          "27017",
          "6379",
          "3306"
        ],
        answer: 3,
        explanation: "MySQL utilise le port 3306 par défaut. PostgreSQL utilise 5432, MongoDB 27017, Redis 6379. Ces ports peuvent être changés dans la configuration."
      },
      {
        q: "Pourquoi utiliser un pool de connexions plutôt qu'une connexion unique ?",
        options: [
          "Pour économiser de la RAM",
          "Le pool réutilise des connexions préétablies, évitant le coût d'établir une connexion à chaque requête",
          "Une connexion unique suffit pour toutes les applications",
          "Le pool est requis par la sécurité PCI-DSS"
        ],
        answer: 1,
        explanation: "Établir une connexion TCP à MySQL prend ~5-50ms. Un pool maintient N connexions ouvertes et les réutilise. Pour 100 requêtes/sec, cela économise 500-5000ms de latence inutile."
      }
    ]
  },
  "06": {
    title: "PostgreSQL avancé",
    emoji: "🐘",
    color: "#336791",
    module: "06-postgresql",
    questions: [
      {
        q: "Quelle commande PostgreSQL liste toutes les tables de la base courante ?",
        options: [
          "SHOW TABLES;",
          "\\dt",
          "LIST TABLES;",
          "SELECT * FROM pg_tables;"
        ],
        answer: 1,
        explanation: "Dans psql, \\dt liste les tables. \\l liste les bases de données, \\d table décrit une table, \\q quitte psql. SHOW TABLES est la commande MySQL."
      },
      {
        q: "Quelle est la différence entre JSON et JSONB en PostgreSQL ?",
        options: [
          "JSON supporte plus de types de données que JSONB",
          "JSONB stocke en format binaire optimisé, est indexable et supporte plus d'opérateurs que JSON (texte brut)",
          "Ils sont identiques",
          "JSON est plus rapide en écriture et lecture"
        ],
        answer: 1,
        explanation: "JSONB stocke le JSON en binaire optimisé : déduplique les clés, permet les index GIN, supporte les opérateurs @> (contient), ->> (extraire valeur). JSON stocke le texte brut, plus rapide à insérer mais moins flexible."
      },
      {
        q: "Comment générer un UUID v4 nativement en PostgreSQL ?",
        options: [
          "UUID()",
          "NEW_UUID()",
          "gen_random_uuid()",
          "generate_uuid_v4()"
        ],
        answer: 2,
        explanation: "gen_random_uuid() est disponible nativement dans PostgreSQL 13+. Dans les versions antérieures, il fallait activer l'extension pgcrypto. MySQL utilise UUID() mais retourne une chaîne CHAR(36)."
      },
      {
        q: "Quelle fonctionnalité de PostgreSQL n'existe pas dans MySQL ?",
        options: [
          "Les transactions",
          "Les index",
          "Les colonnes ARRAY nativement",
          "Les vues"
        ],
        answer: 2,
        explanation: "PostgreSQL supporte nativement les colonnes de type ARRAY (tableau de valeurs). Ex: tags TEXT[], scores INT[]. MySQL ne supporte pas les arrays natifs (il faut utiliser JSON ou une table pivot)."
      },
      {
        q: "Quel opérateur JSONB vérifie que le document contient un sous-document ?",
        options: [
          "->",
          "->>",
          "@>",
          "#>"
        ],
        answer: 2,
        explanation: "@> est l'opérateur 'containment'. Ex: meta @> '{\"tags\": [\"promo\"]}' vérifie que le JSONB contient cette structure. -> extrait un champ JSON, ->> l'extrait comme texte."
      },
      {
        q: "Quel est l'équivalent PostgreSQL de AUTO_INCREMENT (MySQL) ?",
        options: [
          "AUTOINCREMENT",
          "SERIAL ou GENERATED ALWAYS AS IDENTITY",
          "SEQUENCE_AUTO",
          "INCREMENT PRIMARY KEY"
        ],
        answer: 1,
        explanation: "SERIAL est le raccourci PostgreSQL pour INTEGER NOT NULL DEFAULT nextval('seq'). GENERATED ALWAYS AS IDENTITY est la syntaxe SQL standard plus moderne. Les deux créent un entier auto-incrémenté."
      },
      {
        q: "Comment faire une recherche full-text en français avec PostgreSQL ?",
        options: [
          "SELECT * FROM articles WHERE title LIKE '%sql%';",
          "SELECT * FROM articles WHERE FULLTEXT(title) MATCH 'sql';",
          "SELECT * FROM articles WHERE to_tsvector('french', title) @@ to_tsquery('french', 'sql');",
          "SELECT * FROM articles WHERE title SEARCH 'sql';"
        ],
        answer: 2,
        explanation: "to_tsvector('french', text) convertit le texte en vecteur avec stemming français. to_tsquery transforme la recherche. @@ teste si le vecteur correspond à la requête. Bien plus puissant que LIKE."
      },
      {
        q: "Quel package npm utilise $1, $2 comme placeholders pour PostgreSQL ?",
        options: [
          "mysql2",
          "mongoose",
          "pg (node-postgres)",
          "sqlite3"
        ],
        answer: 2,
        explanation: "Le package pg (node-postgres) utilise $1, $2... comme placeholders. pool.query('SELECT * WHERE id = $1', [id]). mysql2 utilise ?. postgres.js utilise des template literals."
      },
      {
        q: "Pourquoi PostgreSQL est-il meilleur que MySQL pour les transactions DDL ?",
        options: [
          "PostgreSQL est plus rapide que MySQL pour les transactions",
          "PostgreSQL supporte les instructions DDL (CREATE, ALTER, DROP) dans les transactions, permettant le rollback de migrations",
          "MySQL ne supporte pas du tout les transactions",
          "PostgreSQL n'a pas de limite de taille de transaction"
        ],
        answer: 1,
        explanation: "PostgreSQL supporte les DDL transactionnels : tu peux créer une table, insérer des données, et rollback si quelque chose se passe mal. MySQL exécute les DDL en dehors des transactions (auto-commit forcé)."
      },
      {
        q: "Quel outil en ligne de commande est équivalent à la CLI MySQL mais pour PostgreSQL ?",
        options: [
          "pg-admin",
          "psql",
          "pgcli",
          "postgresl-cli"
        ],
        answer: 1,
        explanation: "psql est le client CLI officiel de PostgreSQL. Commandes : psql -h host -U user -d dbname. Dans psql : \\l (bases), \\dt (tables), \\d table (structure), \\q (quitter)."
      }
    ]
  },
  "07": {
    title: "MongoDB et NoSQL",
    emoji: "🍃",
    color: "#4DB33D",
    module: "07-mongodb",
    questions: [
      {
        q: "Qu'est-ce qu'un document dans MongoDB ?",
        options: [
          "Un fichier PDF stocké dans la base",
          "Un objet JSON/BSON représentant une entité (équivalent d'une ligne SQL)",
          "Un script JavaScript exécuté par MongoDB",
          "Une documentation auto-générée"
        ],
        answer: 1,
        explanation: "Dans MongoDB, un document est un objet JSON/BSON — l'équivalent d'une ligne en SQL. Il peut contenir des sous-documents imbriqués, des tableaux, et des types enrichis (ObjectId, Date...)."
      },
      {
        q: "Quelle méthode MongoDB insère un seul document ?",
        options: [
          "collection.insert({})",
          "collection.insertOne({})",
          "collection.add({})",
          "collection.create({})"
        ],
        answer: 1,
        explanation: "insertOne({...}) insère un document. insertMany([...]) insère plusieurs documents. L'ancienne API .insert() est dépréciée. Le document reçoit automatiquement un _id ObjectId."
      },
      {
        q: "Comment trouver tous les documents dont l'âge est >= 18 en MongoDB ?",
        options: [
          "collection.find({ age: >= 18 })",
          "collection.find({ age: { $gte: 18 } })",
          "collection.find('age >= 18')",
          "collection.where('age').gte(18).exec()"
        ],
        answer: 1,
        explanation: "$gte signifie 'greater than or equal'. Les opérateurs MongoDB commencent par $. Autres : $gt (>), $lte (<=), $lt (<), $ne (!=), $in ([v1,v2]), $regex (/pattern/)."
      },
      {
        q: "Quelle est l'équivalence MongoDB de GROUP BY en SQL ?",
        options: [
          "collection.groupBy()",
          "$group dans le pipeline d'agrégation",
          "collection.aggregate.group()",
          "collection.count()"
        ],
        answer: 1,
        explanation: "$group est l'étape du pipeline d'agrégation équivalente à GROUP BY. Ex: { $group: { _id: '$city', count: { $sum: 1 } } }. Le pipeline enchaîne : $match → $group → $sort → $limit."
      },
      {
        q: "Quel est l'opérateur MongoDB pour mettre à jour un champ spécifique sans écraser tout le document ?",
        options: [
          "$update",
          "$replace",
          "$set",
          "$modify"
        ],
        answer: 2,
        explanation: "$set met à jour seulement les champs spécifiés. Ex: updateOne({}, { $set: { score: 95 } }) ne modifie que 'score'. Sans $set, MongoDB remplacerait tout le document par { score: 95 }."
      },
      {
        q: "C'est quoi Mongoose ?",
        options: [
          "Un driver MongoDB pour Python",
          "Un ODM (Object Document Mapper) pour Node.js qui ajoute validation, schéma et méthodes à MongoDB",
          "Une interface graphique pour MongoDB",
          "Un service d'hébergement MongoDB"
        ],
        answer: 1,
        explanation: "Mongoose est un ODM (Object Document Mapper) pour Node.js. Il définit des schémas avec types et validation, crée des modèles, et ajoute des méthodes. Comme un ORM mais pour des documents MongoDB."
      },
      {
        q: "Quand MongoDB est-il meilleur que PostgreSQL ?",
        options: [
          "Toujours, car MongoDB est plus moderne",
          "Pour les transactions financières avec ACID strict",
          "Pour les catalogues avec schémas très variables, les logs, et les données imbriquées complexes",
          "Pour remplacer Redis comme cache"
        ],
        answer: 2,
        explanation: "MongoDB excelle pour les schémas variables (catalogue produits avec attributs différents par catégorie), les données très imbriquées, et les logs volumineux. PostgreSQL avec JSONB couvre beaucoup de ces cas aussi."
      },
      {
        q: "Qu'est-ce que $lookup dans le pipeline d'agrégation MongoDB ?",
        options: [
          "Chercher un document par son _id",
          "L'équivalent de JOIN en SQL — relier deux collections",
          "Vérifier si un champ existe",
          "Créer un index"
        ],
        answer: 1,
        explanation: "$lookup effectue une jointure entre deux collections (comme SQL JOIN). Ex: $lookup: { from: 'users', localField: 'user_id', foreignField: '_id', as: 'author' } joint la collection users."
      },
      {
        q: "Comment ajouter un élément à un tableau dans un document MongoDB ?",
        options: [
          "{ $append: { scores: { module: 'sql', pct: 90 } } }",
          "{ $add: { scores: { module: 'sql', pct: 90 } } }",
          "{ $push: { scores: { module: 'sql', pct: 90 } } }",
          "{ $insert: { scores: { module: 'sql', pct: 90 } } }"
        ],
        answer: 2,
        explanation: "$push ajoute un élément à la fin d'un tableau existant. $pull supprime des éléments. $addToSet ajoute seulement si l'élément n'existe pas déjà (Set = pas de doublons)."
      },
      {
        q: "Quel est l'identifiant unique auto-généré par MongoDB dans chaque document ?",
        options: [
          "id (integer auto-incrémenté)",
          "_id (ObjectId de 12 octets)",
          "uuid (UUID v4)",
          "docId (hash SHA-256)"
        ],
        answer: 1,
        explanation: "_id est l'identifiant auto-généré. ObjectId encode l'horodatage (4 octets) + machine ID (5 octets) + compteur aléatoire (3 octets). Il est unique globalement sans coordination entre serveurs."
      }
    ]
  },
  "08": {
    title: "Redis",
    emoji: "⚡",
    color: "#DC382D",
    module: "08-redis",
    questions: [
      {
        q: "Où Redis stocke-t-il principalement ses données ?",
        options: [
          "Sur disque SSD uniquement",
          "Dans une base de données relationnelle",
          "En mémoire RAM",
          "Dans des fichiers JSON"
        ],
        answer: 2,
        explanation: "Redis stocke les données en RAM, ce qui lui donne une latence sous la milliseconde. Il peut persister sur disque (RDB/AOF) mais c'est optionnel. C'est pourquoi Redis est utilisé comme cache, pas comme BDD principale."
      },
      {
        q: "Quelle commande Redis définit une valeur avec une expiration de 300 secondes ?",
        options: [
          "SET key value EXPIRE 300",
          "SETEX key 300 value",
          "SET key value TTL 300",
          "SET key value TIMEOUT 300"
        ],
        answer: 1,
        explanation: "SETEX key seconds value est la commande combinée SET + EXPIRE. Equivalente à : SET key value ; EXPIRE key 300. La commande moderne SET key value EX 300 fait la même chose."
      },
      {
        q: "Quelle commande Redis retourne le temps restant avant l'expiration d'une clé ?",
        options: [
          "TIMEOUT key",
          "EXPIRY key",
          "TTL key",
          "REMAIN key"
        ],
        answer: 2,
        explanation: "TTL key retourne le temps restant en secondes. -1 = pas d'expiration, -2 = la clé n'existe pas. PTTL retourne en millisecondes. Utile pour débugger le cache."
      },
      {
        q: "Quel type de données Redis est idéal pour un leaderboard de scores ?",
        options: [
          "String",
          "List",
          "Hash",
          "Sorted Set (ZSet)"
        ],
        answer: 3,
        explanation: "Sorted Set (ZSet) stocke des membres avec un score numérique, triés automatiquement. ZADD leaderboard 9500 'user:1'; ZRANGE leaderboard 0 9 REV WITHSCORES donne le top 10."
      },
      {
        q: "Pourquoi utiliser SCAN plutôt que KEYS * en production ?",
        options: [
          "SCAN est plus sécurisé car il chiffre les données",
          "KEYS * bloque le serveur Redis pendant l'opération (single-threaded), SCAN itère sans bloquer",
          "SCAN retourne plus de résultats",
          "KEYS * ne fonctionne pas avec les clusters"
        ],
        answer: 1,
        explanation: "Redis est single-threaded. KEYS * scanne toutes les clés en une fois et bloque le serveur — catastrophique en production avec des millions de clés. SCAN itère par petits lots sans bloquer."
      },
      {
        q: "Quelle commande Redis incrémente atomiquement un compteur ?",
        options: [
          "ADD key 1",
          "UPDATE key +1",
          "INCR key",
          "COUNT key"
        ],
        answer: 2,
        explanation: "INCR key incrémente de 1 de façon atomique. INCRBY key n incrémente de n. L'atomicité garantit qu'avec 100 clients simultanés, chaque +1 est bien pris en compte (pas de race condition)."
      },
      {
        q: "Quel est le cas d'usage principal d'un Hash Redis ?",
        options: [
          "Stocker des fichiers binaires",
          "Stocker un objet avec plusieurs champs (ex: profil utilisateur)",
          "Créer des files de messages",
          "Faire des calculs cryptographiques"
        ],
        answer: 1,
        explanation: "Hash Redis stocke des paires champ/valeur dans une clé : HSET user:42 nom 'Alaa' score 95. Comme un objet JS. Plus efficace que de sérialiser tout en JSON si on accède souvent à des champs individuels."
      },
      {
        q: "Comment implémenter un rate limiter avec Redis ?",
        options: [
          "Utiliser un Hash avec la date comme clé",
          "Utiliser INCR sur une clé incluant l'IP et la minute courante, avec EXPIRE de 60 secondes",
          "Utiliser un Sorted Set avec les timestamps",
          "Redis ne peut pas faire de rate limiting"
        ],
        answer: 1,
        explanation: "Pattern : clé = 'ratelimit:IP:minute'. INCR sur cette clé à chaque requête. Si count=1, EXPIRE 60. Si count > limit, bloquer. La clé expire automatiquement à la fin de la minute."
      },
      {
        q: "Quel type de données Redis est utilisé pour les files de messages (queue) ?",
        options: [
          "String",
          "List avec LPUSH/RPOP",
          "Set",
          "Sorted Set"
        ],
        answer: 1,
        explanation: "List avec LPUSH (push gauche) + RPOP (pop droite) crée une file FIFO (First In First Out). BLPOP/BRPOP bloquent jusqu'à ce qu'un élément soit disponible, parfait pour les workers de queue."
      },
      {
        q: "Redis peut-il remplacer une base de données principale comme PostgreSQL ?",
        options: [
          "Oui, Redis est plus rapide donc meilleur pour tout",
          "Oui, mais seulement pour les petits projets",
          "Non, Redis est un complément : il manque les requêtes SQL, les relations, la durabilité par défaut",
          "Oui, si on active la persistance RDB"
        ],
        answer: 2,
        explanation: "Redis est un complément, jamais un remplacement. Il manque : les requêtes complexes (JOIN, GROUP BY), les relations entre données, la durabilité garantie, et il est limité par la taille RAM disponible."
      }
    ]
  },
  "09": {
    title: "ORM et Prisma",
    emoji: "🔷",
    color: "#5B8FB9",
    module: "09-orm-prisma",
    questions: [
      {
        q: "Qu'est-ce qu'un ORM ?",
        options: [
          "Un outil de monitoring pour bases de données",
          "Un Object-Relational Mapper qui traduit les opérations objet JavaScript en requêtes SQL",
          "Un format de fichier pour les schémas de BDD",
          "Un protocole de connexion sécurisé"
        ],
        answer: 1,
        explanation: "ORM = Object-Relational Mapper. Il traduit le code objet (JS/TS) en SQL. Tu manipules des objets JavaScript, l'ORM génère le SQL optimisé. Avantages : type-safety, migrations, protection SQL injection."
      },
      {
        q: "Comment définir un modèle Prisma avec un ID auto-incrémenté ?",
        options: [
          "id Int @primaryKey @auto",
          "id Int @id @default(autoincrement())",
          "id Integer PRIMARY_KEY AUTO_INCREMENT",
          "id: { type: Int, primaryKey: true, autoIncrement: true }"
        ],
        answer: 1,
        explanation: "Dans Prisma schema : @id marque la clé primaire, @default(autoincrement()) génère automatiquement 1, 2, 3... Autres défauts : @default(uuid()) pour UUID, @default(now()) pour timestamp."
      },
      {
        q: "Quelle commande Prisma crée et applique une migration en développement ?",
        options: [
          "npx prisma db push",
          "npx prisma migrate prod",
          "npx prisma migrate dev --name nom",
          "npx prisma schema apply"
        ],
        answer: 2,
        explanation: "npx prisma migrate dev génère un fichier de migration SQL et l'applique. --name donne un nom descriptif. En production : npx prisma migrate deploy (applique sans créer). db push : synchronise sans migration."
      },
      {
        q: "Que fait prisma.user.findUnique({ where: { email } }) ?",
        options: [
          "Cherche tous les utilisateurs avec cet email",
          "Cherche le premier utilisateur avec cet email",
          "Cherche exactement un utilisateur par champ unique (email), retourne null si non trouvé",
          "Lance une erreur si plusieurs utilisateurs ont le même email"
        ],
        answer: 2,
        explanation: "findUnique cherche par une colonne @unique (ex: email) ou @id. Retourne le document ou null. findFirst retourne le premier résultat d'une requête filtrée. findMany retourne un tableau."
      },
      {
        q: "Comment charger les relations d'un modèle avec Prisma ?",
        options: [
          "prisma.user.find({ join: ['courses'] })",
          "prisma.user.findMany({ include: { courses: true } })",
          "prisma.user.findMany({ with: 'courses' })",
          "prisma.user.findMany({ populate: ['courses'] })"
        ],
        answer: 1,
        explanation: "include charge les relations (génère un JOIN SQL). Ex: { include: { courses: { include: { course: true } } } }. select choisit les champs. Ne pas confondre avec Mongoose's populate."
      },
      {
        q: "Que fait upsert dans Prisma ?",
        options: [
          "Supprime et recrée un enregistrement",
          "Met à jour uniquement si l'enregistrement existe",
          "Crée un enregistrement s'il n'existe pas, le met à jour sinon",
          "Synchronise deux tables"
        ],
        answer: 2,
        explanation: "upsert = UPDATE ou INSERT selon l'existence. prisma.user.upsert({ where: { email }, create: {...}, update: {...} }). Utile pour les seed data et les synchronisations."
      },
      {
        q: "Comment exécuter plusieurs opérations Prisma atomiquement ?",
        options: [
          "prisma.atomic([op1, op2])",
          "prisma.$batch([op1, op2])",
          "prisma.$transaction([op1, op2])",
          "prisma.transaction(() => { op1; op2; })"
        ],
        answer: 2,
        explanation: "prisma.$transaction([array d'opérations]) ou prisma.$transaction(async (tx) => { ... }) exécute atomiquement. Si une opération échoue, tout est rollback. Essentiel pour les opérations liées."
      },
      {
        q: "Comment accéder au nombre de relations dans un select Prisma ?",
        options: [
          "{ select: { courses: { count: true } } }",
          "{ select: { _count: { select: { courses: true } } } }",
          "{ include: { _count: true } }",
          "{ count: { courses: true } }"
        ],
        answer: 1,
        explanation: "_count dans select permet de compter les relations sans les charger toutes. Ex: { select: { nom: true, _count: { select: { courses: true } } } } retourne le nom + le nombre de cours."
      },
      {
        q: "Quel fichier définit les modèles, la BDD et le client dans Prisma ?",
        options: [
          "models/schema.js",
          "database.config.ts",
          "prisma/schema.prisma",
          ".prismarc"
        ],
        answer: 2,
        explanation: "prisma/schema.prisma est le fichier central de Prisma. Il contient : datasource (connexion BDD), generator (client), et les model (tables). C'est la source de vérité pour toute la structure."
      },
      {
        q: "Quel est l'avantage majeur de Prisma par rapport au SQL brut en TypeScript ?",
        options: [
          "Prisma est toujours plus rapide que le SQL brut",
          "Prisma génère automatiquement des types TypeScript pour chaque modèle, avec autocomplétion complète",
          "Prisma n'a pas besoin d'une base de données",
          "Prisma supporte uniquement PostgreSQL"
        ],
        answer: 1,
        explanation: "Prisma Client génère des types TypeScript précis depuis le schema. Tu bénéficies de l'autocomplétion complète : prisma.user.findMany({ where: { ... } }) connaît exactement tous les champs et leurs types."
      }
    ]
  },
  "10": {
    title: "Supabase",
    emoji: "🟢",
    color: "#3ECF8E",
    module: "10-supabase",
    questions: [
      {
        q: "Sur quelle base de données Supabase est-il construit ?",
        options: [
          "MySQL",
          "MongoDB",
          "PostgreSQL",
          "SQLite"
        ],
        answer: 2,
        explanation: "Supabase est construit sur PostgreSQL. C'est une alternative open-source à Firebase qui utilise PostgreSQL comme BDD principale, avec PostgREST pour l'API auto-générée."
      },
      {
        q: "Qu'est-ce que PostgREST dans Supabase ?",
        options: [
          "Un outil de migration de BDD",
          "Un serveur qui génère automatiquement une API REST depuis le schéma PostgreSQL",
          "Un client mobile pour PostgreSQL",
          "Un système de cache intégré"
        ],
        answer: 1,
        explanation: "PostgREST génère automatiquement une API REST à partir du schéma PostgreSQL. Chaque table devient des endpoints GET/POST/PATCH/DELETE. Le SDK Supabase JS utilise PostgREST en interne."
      },
      {
        q: "Comment se connecter à Supabase en JavaScript ?",
        options: [
          "const db = new Database(SUPABASE_URL);",
          "const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);",
          "const conn = connect({ host: SUPABASE_URL, key: ANON_KEY });",
          "import { db } from '@supabase/db';"
        ],
        answer: 1,
        explanation: "createClient(url, key) du package @supabase/supabase-js crée le client. SUPABASE_URL est l'URL du projet, SUPABASE_ANON_KEY est la clé publique (safe pour le frontend)."
      },
      {
        q: "Comment filtrer les posts publiés avec le SDK Supabase ?",
        options: [
          "supabase.from('posts').select().filter('published', true)",
          "supabase.query('SELECT * FROM posts WHERE published = true')",
          "supabase.from('posts').select('*').eq('published', true)",
          "supabase.posts.where({ published: true })"
        ],
        answer: 2,
        explanation: ".eq('col', val) génère WHERE col = val. Autres méthodes : .gt(), .lt(), .gte(), .lte(), .like(), .ilike(), .in(), .is(). La syntaxe chaînée ressemble à un builder de requêtes."
      },
      {
        q: "C'est quoi le RLS (Row Level Security) dans Supabase ?",
        options: [
          "Un système de chiffrement des données",
          "Des politiques PostgreSQL qui limitent l'accès aux lignes selon l'utilisateur connecté",
          "Un rate limiter sur les requêtes API",
          "Un système de réplication des données"
        ],
        answer: 1,
        explanation: "RLS = Row Level Security. Des policies PostgreSQL définissent qui peut voir/modifier quelles lignes. Ex: CREATE POLICY 'own_posts' ON posts USING (auth.uid() = user_id). Chaque user ne voit que ses propres données."
      },
      {
        q: "Par défaut dans Supabase, les nouvelles tables ont-elles le RLS activé ?",
        options: [
          "Oui, toutes les tables ont le RLS activé par défaut",
          "Non, le RLS est désactivé par défaut — n'importe qui peut lire toutes les données",
          "Cela dépend du plan Supabase",
          "Le RLS est automatiquement configuré selon les Foreign Keys"
        ],
        answer: 1,
        explanation: "DANGER : Par défaut, le RLS est DÉSACTIVÉ sur les nouvelles tables. Avec la clé anon, n'importe qui peut lire toutes les données. Activer immédiatement : ALTER TABLE posts ENABLE ROW LEVEL SECURITY."
      },
      {
        q: "Comment écouter les nouveaux posts en temps réel avec Supabase ?",
        options: [
          "supabase.watch('posts').on('insert', handler)",
          "supabase.channel('posts').on('postgres_changes', { event: 'INSERT', table: 'posts' }, handler).subscribe()",
          "supabase.realtime.listen('posts', 'INSERT', handler)",
          "setInterval(() => supabase.from('posts').select(), 1000)"
        ],
        answer: 1,
        explanation: "L'API Realtime de Supabase utilise .channel().on('postgres_changes', {...}, callback).subscribe(). Elle écoute les changements PostgreSQL via WebSocket. Events: INSERT, UPDATE, DELETE, *."
      },
      {
        q: "Quelle fonction Supabase permet auth.uid() dans les policies RLS ?",
        options: [
          "L'authentification MySQL",
          "Le système d'authentification intégré Supabase Auth",
          "JWT généré manuellement",
          "L'extension pg_auth"
        ],
        answer: 1,
        explanation: "Supabase Auth gère les utilisateurs (email/password, OAuth...). auth.uid() dans les policies retourne l'UUID de l'utilisateur connecté via Supabase Auth. auth.jwt() accède aux claims JWT complets."
      },
      {
        q: "Quel est le free tier de Supabase en 2026 ?",
        options: [
          "1 projet, 100MB de stockage",
          "Illimité pour les projets personnels",
          "2 projets, 500MB de BDD, 5GB de bande passante, 50k MAU",
          "3 projets, 1GB de stockage"
        ],
        answer: 2,
        explanation: "Le free tier Supabase offre 2 projets simultanés, 500MB de stockage BDD, 5GB de bande passante, et 50 000 Monthly Active Users (MAU). Largement suffisant pour un side project ou MVP."
      },
      {
        q: "Comment insérer un enregistrement et récupérer le résultat avec Supabase JS ?",
        options: [
          "await supabase.from('posts').insert({...})",
          "await supabase.from('posts').insert({...}).select().single()",
          "await supabase.insert('posts', {...})",
          "await supabase.from('posts').add({...}).return()"
        ],
        answer: 1,
        explanation: ".insert({...}).select().single() insère et retourne l'enregistrement créé. Sans .select(), Supabase retourne null par défaut (pour économiser la bande passante). .single() retourne un objet au lieu d'un tableau."
      }
    ]
  },
  "11": {
    title: "Hébergement en production",
    emoji: "☁️",
    color: "#8B5CF6",
    module: "11-hebergement",
    questions: [
      {
        q: "Quel format a une DATABASE_URL PostgreSQL standard ?",
        options: [
          "mysql://user:pass@host:5432/db",
          "db://postgresql/user:pass@host/db",
          "postgresql://user:pass@host:5432/dbname?sslmode=require",
          "postgres+ssl://user@host:5432/db?password=pass"
        ],
        answer: 2,
        explanation: "Format standard : postgresql://user:password@host:port/dbname?options. Le port 5432 est celui de PostgreSQL. sslmode=require force le chiffrement SSL. MySQL utilise mysql://... sur le port 3306."
      },
      {
        q: "Quel hébergeur est recommandé pour un MVP Node.js avec free tier PostgreSQL en 2026 ?",
        options: [
          "Oracle Cloud",
          "IBM Cloud",
          "Railway ou Supabase",
          "Azure SQL"
        ],
        answer: 2,
        explanation: "Railway et Supabase offrent tous deux PostgreSQL avec free tiers généreux, déploiement simple depuis GitHub, et configuration minimale. Idéaux pour un MVP ou un side project."
      },
      {
        q: "Pourquoi ne jamais committer les variables d'environnement (.env) dans git ?",
        options: [
          "Les fichiers .env sont trop volumineux pour git",
          "Les mots de passe/API keys dans git sont accessibles à tous, GitHub scanne et alerte les secrets exposés",
          "Git ne supporte pas les fichiers .env",
          "Les variables d'environnement ne fonctionnent pas avec git"
        ],
        answer: 1,
        explanation: "Un .env commité expose les credentials à tous les collaborateurs et potentiellement sur GitHub public. Des bots scannent les repos pour détecter les clés API. Si accidentellement commité, changer immédiatement les credentials."
      },
      {
        q: "Quelle est la règle 3-2-1 pour les backups ?",
        options: [
          "3 backups par jour, 2 fois par semaine, 1 fois par mois",
          "3 copies des données, sur 2 supports différents, dont 1 copie hors site",
          "3 serveurs BDD, 2 en actif, 1 en standby",
          "Backup toutes les 3h, 2 semaines de rétention, 1 test de restauration"
        ],
        answer: 1,
        explanation: "Règle 3-2-1 : 3 copies (original + 2 backups), sur 2 supports différents (ex: disque local + S3), dont 1 copie hors site (protection contre incendie/vol). Standard de l'industrie pour la durabilité des données."
      },
      {
        q: "Qu'est-ce que le connection pooling ?",
        options: [
          "Un système de backup des connexions réseau",
          "La gestion d'un ensemble de connexions pré-établies réutilisées par plusieurs clients",
          "Le chiffrement des connexions BDD",
          "Un load balancer pour les requêtes SQL"
        ],
        answer: 1,
        explanation: "Un pool maintient N connexions ouvertes. Les requêtes empruntent une connexion du pool, l'utilisent, et la relâchent. Évite le coût d'établir une connexion TCP à chaque requête (~5-50ms)."
      },
      {
        q: "Quelle commande crée un backup complet d'une BDD PostgreSQL ?",
        options: [
          "mysql-dump $DATABASE_URL > backup.sql",
          "pg_dump $DATABASE_URL > backup.sql",
          "postgres --backup $DATABASE_URL backup.sql",
          "psql --export $DATABASE_URL > backup.sql"
        ],
        answer: 1,
        explanation: "pg_dump est l'outil officiel PostgreSQL pour les backups. Il exporte le schéma + les données en SQL. pg_dump URL > fichier.sql. Pour restorer : psql URL < fichier.sql."
      },
      {
        q: "Pourquoi le connection pooling est-il essentiel pour les applications serverless ?",
        options: [
          "Les fonctions serverless ne supportent pas PostgreSQL sans pooling",
          "Chaque invocation serverless ouvre une nouvelle connexion BDD, dépassant rapidement la limite de connexions PostgreSQL",
          "Le pooling réduit le coût des fonctions serverless",
          "Sans pooling, les fonctions serverless sont plus lentes"
        ],
        answer: 1,
        explanation: "Serverless = une nouvelle instance par requête. Avec 1000 requêtes/sec, 1000 connexions PostgreSQL s'ouvrent. PostgreSQL peut être dépassé (max_connections ~100 par défaut). PgBouncer ou Prisma Accelerate résolvent ça."
      },
      {
        q: "Quel paramètre ajouter à DATABASE_URL pour forcer le SSL sur PostgreSQL ?",
        options: [
          "?ssl=true",
          "?encrypt=yes",
          "?sslmode=require",
          "?secure=1"
        ],
        answer: 2,
        explanation: "?sslmode=require force le chiffrement SSL de la connexion. Sans SSL, les données voyagent en clair sur le réseau. En production sur cloud, toujours utiliser sslmode=require (ou verify-full pour plus de sécurité)."
      },
      {
        q: "Quelle est la différence entre prisma migrate dev et prisma migrate deploy ?",
        options: [
          "Ils sont identiques",
          "migrate dev crée des migrations et les applique (dev), migrate deploy applique les migrations sans en créer (prod)",
          "migrate dev est pour MySQL, migrate deploy pour PostgreSQL",
          "migrate deploy est plus rapide"
        ],
        answer: 1,
        explanation: "migrate dev : crée un fichier de migration SQL et l'applique. Pour le développement local. migrate deploy : applique les migrations existantes sans en créer. Pour la CI/CD et la production."
      },
      {
        q: "Pour un hébergement européen abordable avec VPS, quel hébergeur est recommandé ?",
        options: [
          "AWS US-East",
          "Google Cloud US-Central",
          "Hetzner Cloud (Allemagne/Finlande)",
          "Oracle Cloud Japan"
        ],
        answer: 2,
        explanation: "Hetzner Cloud (Allemagne, Finlande) offre un excellent rapport qualité/prix pour l'Europe. VPS à partir de ~3-5€/mois, centres de données en Europe, et bonne performance. Idéal pour respecter le RGPD."
      }
    ]
  },
  "12": {
    title: "Sécurité des BDD",
    emoji: "🛡️",
    color: "#EF4444",
    module: "12-securite",
    questions: [
      {
        q: "Qu'est-ce qu'une injection SQL ?",
        options: [
          "Un bug causé par l'insertion de données trop volumineuses",
          "Une attaque qui insère du code SQL malveillant dans une requête via des données utilisateur non sanitizées",
          "Une méthode pour importer des données en masse",
          "Un type d'index spécial"
        ],
        answer: 1,
        explanation: "Injection SQL : l'attaquant envoie une valeur comme email = \"' OR '1'='1\" qui modifie la logique de la requête SQL. Peut bypasser l'auth, lire toute la BDD, ou même supprimer des tables."
      },
      {
        q: "Quelle est la protection principale contre les injections SQL ?",
        options: [
          "Filtrer les guillemets dans les inputs",
          "Utiliser des requêtes paramétrées (prepared statements) qui séparent le code SQL des données",
          "Chiffrer la base de données",
          "Utiliser HTTPS"
        ],
        answer: 1,
        explanation: "Les requêtes paramétrées (placeholders ? ou $1) passent les données séparément du SQL. Le moteur traite les paramètres comme des données pures, jamais comme du code. C'est la seule protection fiable."
      },
      {
        q: "Quel algorithme utiliser pour hasher les mots de passe ?",
        options: [
          "MD5",
          "SHA-256",
          "SHA-1",
          "bcrypt avec salt rounds 12+"
        ],
        answer: 3,
        explanation: "bcrypt est conçu pour les mots de passe : lent par design (résistant aux bruteforce), intègre un sel aléatoire automatiquement, et le cost factor est ajustable. MD5/SHA-1/SHA-256 sont trop rapides pour les mots de passe."
      },
      {
        q: "Qu'est-ce que le principe du moindre privilège appliqué aux BDD ?",
        options: [
          "Utiliser le minimum de tables nécessaires",
          "Créer un utilisateur BDD pour l'application avec seulement les droits SELECT/INSERT/UPDATE/DELETE, jamais root",
          "Stocker le minimum de données possible",
          "Désactiver les logs de la BDD"
        ],
        answer: 1,
        explanation: "L'application ne doit pas se connecter avec root. Créer un user dédié avec GRANT SELECT, INSERT, UPDATE, DELETE seulement. Si l'app est compromise, l'attaquant ne peut pas DROP les tables ou lire les configs."
      },
      {
        q: "Que se passe-t-il si email = \"'; DROP TABLE users; --\" dans une requête non paramétrée ?",
        options: [
          "Une erreur SQL est retournée sans impact",
          "La table users est supprimée si la BDD supporte les multi-statements",
          "Le -- est ignoré par SQL",
          "Seule la partie avant le ; est exécutée"
        ],
        answer: 1,
        explanation: "-- est un commentaire SQL qui ignore le reste. '; termine la requête SELECT. DROP TABLE users; est une nouvelle commande. Si la BDD et le driver supportent les multi-statements, la table est supprimée."
      },
      {
        q: "Pourquoi ne jamais stocker des numéros de carte bancaire dans sa BDD ?",
        options: [
          "Les numéros de carte sont trop longs pour les colonnes VARCHAR",
          "C'est illégal sans certification PCI-DSS, coûteuse et complexe à obtenir",
          "PostgreSQL ne supporte pas les numéros de carte",
          "Les numéros de carte expirent et sont inutiles à stocker"
        ],
        answer: 1,
        explanation: "Stocker des cartes bancaires nécessite la certification PCI-DSS (audit annuel, infrastructure sécurisée, très coûteux). Déléguer à Stripe, PayPal ou Mollie qui gèrent ça. Stocker seulement les 4 derniers chiffres pour l'affichage."
      },
      {
        q: "Lequel des codes suivants est vulnérable à l'injection SQL ?",
        options: [
          "await pool.query('SELECT * WHERE id = ?', [id])",
          "await prisma.user.findUnique({ where: { id } })",
          "const q = `SELECT * WHERE email = '${email}'`; await pool.query(q);",
          "await sql`SELECT * WHERE email = ${email}`"
        ],
        answer: 2,
        explanation: "L'interpolation dans une template literal SQL (${email}) est vulnérable — email peut contenir du SQL malveillant. Les options A (?, paramètre), B (Prisma ORM), et D (postgres.js template) sont toutes sécurisées."
      },
      {
        q: "Quel est l'avantage d'un ORM comme Prisma en termes de sécurité ?",
        options: [
          "Prisma chiffre automatiquement les données",
          "Prisma génère des requêtes paramétrées par construction, rendant les injections SQL quasi impossibles",
          "Prisma vérifie automatiquement les droits des utilisateurs",
          "Prisma bloque les requêtes lentes"
        ],
        answer: 1,
        explanation: "Prisma génère toujours des requêtes paramétrées. Tu n'écris pas de SQL directement, donc pas de risque d'injection involontaire. Seule exception : $queryRawUnsafe qui doit être évité."
      },
      {
        q: "Quel salt rounds est recommandé pour bcrypt en 2026 ?",
        options: [
          "4 (très rapide, recommandé pour les tests)",
          "8 (bon compromis)",
          "12 ou plus",
          "20 (maximum sécurisé)"
        ],
        answer: 2,
        explanation: "12 salt rounds (ou plus) est recommandé. Cost 12 = 2^12 = 4096 itérations ≈ 200-300ms. Assez lent pour décourager le bruteforce, assez rapide pour l'expérience utilisateur. 4 ou 8 sont trop rapides."
      },
      {
        q: "Que faire si des credentials de BDD sont accidentellement commités dans git ?",
        options: [
          "Supprimer le commit et refaire git push --force",
          "Ne rien faire si le repo est privé",
          "Changer immédiatement les credentials sur la plateforme d'hébergement et considérer les données comme compromises",
          "Effacer l'historique git avec git filter-branch"
        ],
        answer: 2,
        explanation: "La priorité est de CHANGER les credentials sur l'hébergeur immédiatement — même si le repo est privé. Des bots scannent GitHub en temps réel. Effacer l'historique git ne suffit pas (des clones peuvent exister)."
      }
    ]
  },
  "13": {
    title: "Quelle BDD choisir ?",
    emoji: "🧭",
    color: "#F59E0B",
    module: "13-quand-utiliser-quoi",
    questions: [
      {
        q: "Pour un blog WordPress sur hébergement mutualisé, quelle BDD choisir ?",
        options: [
          "PostgreSQL sur Supabase",
          "MongoDB Atlas",
          "MySQL (disponible sur tous les hébergeurs mutualisés)",
          "Redis"
        ],
        answer: 2,
        explanation: "WordPress est optimisé pour MySQL et c'est la BDD disponible sur tous les hébergeurs mutualisés (OVH, Hostinger, SiteGround...). PostgreSQL n'est pas disponible sur la plupart des hébergements mutualisés PHP."
      },
      {
        q: "Pour une application Node.js/TypeScript avec besoin d'auth et de realtime, quelle solution choisir ?",
        options: [
          "MySQL sur XAMPP",
          "Oracle Database",
          "Supabase (PostgreSQL + Auth + Realtime tout-en-un)",
          "DynamoDB"
        ],
        answer: 2,
        explanation: "Supabase offre tout-en-un : PostgreSQL, Auth (email, OAuth), Realtime (WebSocket), Storage, Edge Functions. Free tier généreux. Idéal pour une app JS moderne avec ces besoins."
      },
      {
        q: "Redis doit-il être utilisé comme base de données principale ?",
        options: [
          "Oui, Redis supporte toutes les opérations SQL",
          "Oui, si on active la persistance RDB",
          "Non, Redis est un complément — cache, sessions, rate limiting — pas une BDD principale",
          "Oui, pour les projets avec moins de 1 million d'enregistrements"
        ],
        answer: 2,
        explanation: "Redis est un complément : vitesse en mémoire pour le cache et les opérations temporaires. Il manque les requêtes complexes, les relations, et la durabilité garantie. PostgreSQL reste la source de vérité."
      },
      {
        q: "Pour une app mobile Android/iOS avec synchronisation offline, quelle BDD cloud recommander ?",
        options: [
          "PostgreSQL sur Hetzner",
          "Firebase (Firestore + SDK natif Android/iOS/Flutter)",
          "MySQL sur OVHcloud",
          "Redis sur Railway"
        ],
        answer: 1,
        explanation: "Firebase Firestore a des SDK natifs Android (Kotlin/Java) et iOS (Swift), avec synchronisation offline native et temps réel. Supabase manque encore de bons SDK mobiles natifs comparé à Firebase."
      },
      {
        q: "Pour un catalogue e-commerce où chaque produit a des attributs différents (vêtements: taille/couleur, électronique: CPU/RAM), quelle approche choisir ?",
        options: [
          "Une table SQL avec 100 colonnes nullable",
          "MongoDB ou PostgreSQL avec JSONB pour les attributs variables",
          "Redis avec des Hash pour chaque produit",
          "Créer une table par catégorie de produit"
        ],
        answer: 1,
        explanation: "Pour des attributs variables par catégorie, MongoDB (document flexible) ou PostgreSQL + JSONB (colonne meta JSONB) sont la meilleure approche. Une table SQL avec 100 colonnes NULL est un anti-pattern."
      },
      {
        q: "Pour une startup qui veut démarrer rapidement avec un budget limité, quelle est la meilleure stack BDD ?",
        options: [
          "Oracle Database Enterprise + IBM Cloud",
          "AWS RDS MySQL Multi-AZ",
          "Supabase (free) ou Railway (free tier) + PostgreSQL + Prisma",
          "MySQL sur un dédié Hetzner avec réplication"
        ],
        answer: 2,
        explanation: "Pour une startup : Supabase ou Railway offrent PostgreSQL gratuit, déploiement en minutes depuis GitHub, et Prisma pour l'ORM. C'est scalable (passer au plan payant quand ça grandit) et déployable sans DevOps."
      },
      {
        q: "Quelle BDD choisir pour une application enterprise Java avec beaucoup de procédures stockées existantes ?",
        options: [
          "MongoDB",
          "Redis",
          "Oracle Database ou SQL Server (AWS RDS)",
          "Firebase"
        ],
        answer: 2,
        explanation: "Oracle et SQL Server ont la meilleure compatibilité avec les codebases Java enterprise (JPA/Hibernate, procédures stockées PL/SQL). Les apps Java enterprise ont souvent des procédures stockées spécifiques à Oracle."
      },
      {
        q: "PostgreSQL + JSONB peut-il remplacer MongoDB dans la plupart des cas ?",
        options: [
          "Non, MongoDB est toujours meilleur pour le NoSQL",
          "Oui, PostgreSQL + JSONB couvre 90-95% des cas d'usage MongoDB tout en gardant les avantages SQL",
          "Non, JSONB est trop lent pour la production",
          "Oui, mais seulement si on n'a pas besoin de transactions"
        ],
        answer: 1,
        explanation: "PostgreSQL + JSONB supporte les opérateurs avancés (@>, ->>, #>>), les index GIN, et le full-text search. Pour 90-95% des cas NoSQL, PostgreSQL est suffisant et offre en plus les transactions ACID et les JOINs."
      },
      {
        q: "Pour stocker les sessions JWT des utilisateurs d'une API, quelle est la meilleure solution ?",
        options: [
          "Une table SQL 'sessions' dans PostgreSQL",
          "Un fichier JSON sur le serveur",
          "Redis avec TTL = durée de vie du token",
          "MongoDB avec index TTL"
        ],
        answer: 2,
        explanation: "Redis est idéal pour les sessions : TTL automatique (expire comme le token), accès ultra-rapide pour valider chaque requête, et invalidation immédiate possible (blacklist de tokens révoqués)."
      },
      {
        q: "Quelle est la règle d'or #1 pour choisir une BDD selon ce module ?",
        options: [
          "Toujours choisir la BDD la plus populaire sur GitHub",
          "Commencer par PostgreSQL — polyvalent, moderne, couvre 95% des besoins",
          "Choisir MongoDB car c'est sans schéma et plus flexible",
          "Toujours utiliser la même BDD que l'équipe technique précédente"
        ],
        answer: 1,
        explanation: "Règle d'or #1 : Commence par PostgreSQL. C'est la BDD la plus polyvalente, avec JSONB pour le NoSQL, full-text search, UUID natif, et transactions ACID. Changer de BDD plus tard est possible mais coûteux."
      }
    ]
  },
  "14": {
    title: "Projet Final",
    emoji: "🚀",
    color: "#10B981",
    module: "14-projet-final",
    questions: [
      {
        q: "Dans le projet TodoApp Pro, quel ORM est utilisé ?",
        options: [
          "Sequelize",
          "TypeORM",
          "Prisma",
          "Mongoose"
        ],
        answer: 2,
        explanation: "Prisma est l'ORM utilisé dans le projet final. Il gère le schéma, les migrations, et les requêtes type-safe. Le schéma Prisma définit User, Project, ProjectMember, Task et Comment."
      },
      {
        q: "Quelle relation existe entre Task et Comment dans le projet final ?",
        options: [
          "N-N via une table pivot",
          "1-N : une tâche peut avoir plusieurs commentaires",
          "1-1 : une tâche a exactement un commentaire",
          "Les tasks et comments ne sont pas liés"
        ],
        answer: 1,
        explanation: "Une Task peut avoir plusieurs Comments (1-N). Comment a taskId comme FK. Chaque commentaire appartient à une seule tâche. Un user peut aussi avoir plusieurs commentaires (1-N entre User et Comment)."
      },
      {
        q: "Comment le middleware d'authentification JWT vérifie-t-il le token ?",
        options: [
          "En cherchant le token dans la table users",
          "En déchiffrant le token avec la clé secrète via jwt.verify()",
          "En faisant une requête HTTP vers un service externe",
          "En vérifiant la date d'expiration dans Redis"
        ],
        answer: 1,
        explanation: "jwt.verify(token, JWT_SECRET) décode et vérifie le token sans requête BDD. Si la signature est valide, le payload (id, email...) est attaché à req.user. Pas besoin de chercher en BDD à chaque requête."
      },
      {
        q: "Quelle commande déploie les migrations Prisma en production ?",
        options: [
          "npx prisma migrate dev",
          "npx prisma db push",
          "npx prisma migrate deploy",
          "npx prisma schema push"
        ],
        answer: 2,
        explanation: "npx prisma migrate deploy applique les migrations existantes sans en créer de nouvelles. C'est la commande pour la CI/CD et la production. migrate dev crée et applique (dev uniquement)."
      },
      {
        q: "Dans le script de seed, pourquoi hasher le mot de passe avant d'insérer l'utilisateur ?",
        options: [
          "bcrypt est requis par Prisma",
          "Pour ne jamais stocker de mots de passe en clair dans la BDD — même en développement",
          "Pour réduire la taille du stockage",
          "Pour accélérer les requêtes de connexion"
        ],
        answer: 1,
        explanation: "Même en développement/seed, les mots de passe ne doivent jamais être en clair. Si la BDD de dev est accessible ou copiée, les mots de passe sont exposés. Bonne habitude dès le début."
      },
      {
        q: "Pourquoi la route PATCH /tasks/:id inclut userId: req.user.id dans le WHERE Prisma ?",
        options: [
          "Pour filtrer les tâches par date",
          "Pour limiter les mises à jour aux tâches appartenant à l'utilisateur connecté (sécurité IDOR)",
          "Pour accélérer la requête avec l'index sur userId",
          "Prisma le requiert obligatoirement"
        ],
        answer: 1,
        explanation: "Sans userId dans le WHERE, un utilisateur pourrait modifier les tâches d'un autre en devinant l'ID (attaque IDOR = Insecure Direct Object Reference). Toujours filtrer par l'ID de l'utilisateur connecté."
      },
      {
        q: "Sur quelle plateforme le projet final est-il déployé ?",
        options: [
          "Heroku",
          "Vercel",
          "Railway",
          "Netlify"
        ],
        answer: 2,
        explanation: "Railway est utilisé pour le déploiement. Il propose PostgreSQL intégré, déploiement depuis GitHub, variables d'environnement faciles à configurer, et un free tier généreux. Idéal pour un projet Node.js + BDD."
      },
      {
        q: "Quel script npm déclenche les migrations Prisma lors du déploiement sur Railway ?",
        options: [
          "postinstall",
          "predeploy",
          "build (avec 'prisma generate && prisma migrate deploy')",
          "start"
        ],
        answer: 2,
        explanation: "Le script 'build' dans package.json exécute 'prisma generate && prisma migrate deploy'. Railway exécute npm run build avant de démarrer l'application. Cela génère le client Prisma et applique les migrations."
      },
      {
        q: "Quelle est la bonne pratique pour valider les inputs dans une API Express ?",
        options: [
          "Faire confiance aux données du frontend",
          "Utiliser une bibliothèque de validation comme zod ou joi",
          "Valider uniquement les champs requis",
          "Laisser Prisma gérer toute la validation"
        ],
        answer: 1,
        explanation: "zod ou joi permettent de définir des schémas de validation précis (type, format, longueur min/max, regex...). Prisma valide les types BDD, mais pas les règles métier (ex: email valide, longueur min du titre)."
      },
      {
        q: "Quels sont les 3 conseils pour aller plus loin après cette formation ?",
        options: [
          "Apprendre un nouveau framework, créer une startup, apprendre le DevOps",
          "Pratiquer en construisant le projet, explorer PostgreSQL avancé (Window Functions), apprendre EXPLAIN ANALYZE",
          "Apprendre MongoDB, Redis, et Neo4j",
          "Migrer vers Oracle, apprendre PL/SQL, et DevOps AWS"
        ],
        answer: 1,
        explanation: "Les 3 conseils du module 14 : 1) Pratiquer en déployant réellement le projet, 2) Explorer PostgreSQL avancé (Window Functions, triggers, PostGIS), 3) Maîtriser EXPLAIN ANALYZE pour optimiser les requêtes."
      }
    ]
  }
};

if (typeof module !== 'undefined') module.exports = { QUIZ_DATA };
