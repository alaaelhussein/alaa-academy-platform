/* quiz/data.js — Formation Backend & BDD
   110 questions : BD01-BD10 (10 chacun) + BDFINAL (10)
   Distributions: voir PROMPT.md section 6 */
'use strict';

var QUIZ_DATA_BDD = {

  BD01: {
    id: 'BD01', emoji: '🐘', color: '#336791',
    title: 'PostgreSQL Fondamentaux',
    questions: [
      // answer: 2 → C
      { q: "Quel type PostgreSQL stocke un entier sur 4 octets avec auto-incrément ?",
        choices: ["BIGSERIAL","INT4","SERIAL","AUTOINCREMENT"],
        answer: 2,
        expl: "SERIAL est un raccourci PostgreSQL pour INTEGER NOT NULL DEFAULT nextval('seq'). BIGSERIAL pour les grands entiers (8 octets). En PostgreSQL 10+, on préfère GENERATED ALWAYS AS IDENTITY." },
      // answer: 0 → A
      { q: "Quelle contrainte garantit l'unicité d'une valeur dans une colonne ?",
        choices: ["UNIQUE","PRIMARY KEY","NOT NULL","CHECK"],
        answer: 0,
        expl: "UNIQUE garantit qu'aucune valeur en doublon n'existe dans la colonne. PRIMARY KEY implique UNIQUE + NOT NULL. Une table peut avoir plusieurs contraintes UNIQUE mais une seule PRIMARY KEY." },
      // answer: 3 → D
      { q: "Quelle clause SQL filtre les groupes après un GROUP BY ?",
        choices: ["WHERE","FILTER","GROUP FILTER","HAVING"],
        answer: 3,
        expl: "HAVING filtre les résultats d'un GROUP BY (sur des agrégats). WHERE filtre les lignes AVANT le groupement. Ex: SELECT dept, COUNT(*) FROM emp GROUP BY dept HAVING COUNT(*) > 5." },
      // answer: 1 → B
      { q: "Qu'est-ce qu'une transaction ACID dans PostgreSQL ?",
        choices: ["Une requête qui s'exécute en moins de 10ms","Un ensemble d'opérations Atomiques, Cohérentes, Isolées, Durables","Une contrainte d'intégrité référentielle","Un type de jointure optimisée"],
        answer: 1,
        expl: "ACID : Atomicité (tout ou rien), Cohérence (état valide avant/après), Isolation (transactions concurrentes s'ignorent), Durabilité (commit persistent même après crash). BEGIN / COMMIT / ROLLBACK." },
      // answer: 2 → C
      { q: "Quelle jointure retourne toutes les lignes de la table gauche même sans correspondance ?",
        choices: ["INNER JOIN","RIGHT JOIN","LEFT JOIN","CROSS JOIN"],
        answer: 2,
        expl: "LEFT JOIN (ou LEFT OUTER JOIN) retourne toutes les lignes de la table gauche + les lignes correspondantes de la table droite. Si pas de correspondance, NULL pour les colonnes droites." },
      // answer: 0 → A
      { q: "Quel type PostgreSQL stocke une adresse IP (IPv4 ou IPv6) ?",
        choices: ["INET","TEXT","VARCHAR(45)","CIDR"],
        answer: 0,
        expl: "INET stocke des adresses IPv4 et IPv6 avec validation. CIDR stocke des blocs réseau (ex: 192.168.0.0/24). PostgreSQL offre des opérateurs réseau (<< pour 'est contenu dans', >> etc.)." },
      // answer: 3 → D
      { q: "Que fait ON DELETE CASCADE sur une clé étrangère ?",
        choices: ["Empêche la suppression si des enfants existent","Met les enfants à NULL lors de la suppression du parent","Supprime d'abord les enfants puis le parent dans une transaction","Supprime automatiquement les lignes enfants quand le parent est supprimé"],
        answer: 3,
        expl: "ON DELETE CASCADE propage automatiquement la suppression aux lignes référençantes. ON DELETE RESTRICT (défaut) bloque. ON DELETE SET NULL met la FK à NULL. ON DELETE SET DEFAULT met la valeur par défaut." },
      // answer: 1 → B
      { q: "Quelle commande PostgreSQL liste toutes les tables d'une base ?",
        choices: ["SHOW TABLES;","\\dt dans psql","SELECT * FROM tables;","LIST TABLES;"],
        answer: 1,
        expl: "Dans psql : \\dt liste les tables, \\d table_name décrit la structure, \\di liste les index, \\dv les vues, \\dn les schémas. Ou : SELECT tablename FROM pg_tables WHERE schemaname='public'." },
      // answer: 0 → A
      { q: "Qu'est-ce qu'un INDEX B-Tree dans PostgreSQL ?",
        choices: ["Une structure arborescente équilibrée accélérant les requêtes =, <, >, BETWEEN, LIKE 'prefix%'","Un index qui stocke les données en ordre inverse","Un type d'index réservé aux colonnes JSONB","Un index partiel pour les valeurs NULL uniquement"],
        answer: 0,
        expl: "B-Tree (défaut) convient pour les comparaisons d'égalité et de plage. GIN pour full-text et JSONB. GiST pour géométrie. BRIN pour les très grandes tables avec données ordonnées." },
      // answer: 2 → C
      { q: "Comment créer un index partiel sur les emails des utilisateurs actifs ?",
        choices: ["CREATE INDEX idx ON users(email) FILTER active = true","CREATE PARTIAL INDEX idx ON users(email) WHERE active","CREATE INDEX idx ON users(email) WHERE active = true","CREATE INDEX PARTIAL idx ON users WHERE active ON (email)"],
        answer: 2,
        expl: "CREATE INDEX idx ON users(email) WHERE active = true crée un index partiel — seules les lignes où active=true sont indexées. Plus petit, plus rapide, moins de maintenance que l'index complet." }
    ]
  },

  BD02: {
    id: 'BD02', emoji: '⚡', color: '#1e4b6e',
    title: 'PostgreSQL Avancé',
    questions: [
      // answer: 1 → B
      { q: "Comment accéder à une clé dans une colonne JSONB PostgreSQL ?",
        choices: ["data.key","data->'key' (texte) ou data->>'key' (valeur)","JSON_EXTRACT(data, 'key')","data['key']"],
        answer: 1,
        expl: "-> retourne du JSON (avec guillemets), ->> retourne du texte. Pour imbriqué : data->'user'->>'email'. Pour tableau : data->0. Opérateurs JSONB : @> (contient), <@ (contenu dans), ? (clé existe)." },
      // answer: 3 → D
      { q: "Quelle fonction PostgreSQL effectue une recherche full-text en français ?",
        choices: ["FULLTEXT(content, 'terme', 'french')","SEARCH(content, 'terme') LANGUAGE french","content LIKE '%terme%'","to_tsvector('french', content) @@ to_tsquery('french', 'terme')"],
        answer: 3,
        expl: "PostgreSQL full-text : to_tsvector() convertit le texte en vecteur de lexèmes. to_tsquery() crée la requête. @@ est l'opérateur de correspondance. Indexable avec GIN : CREATE INDEX ON articles USING GIN(to_tsvector('french', content))." },
      // answer: 0 → A
      { q: "Qu'est-ce qu'une CTE (Common Table Expression) en SQL ?",
        choices: ["Une sous-requête nommée définie avec WITH, utilisable dans la requête principale","Un type de contrainte d'intégrité","Un index composite sur plusieurs colonnes","Une procédure stockée réutilisable"],
        answer: 0,
        expl: "WITH ma_cte AS (SELECT ...) SELECT * FROM ma_cte. Les CTEs rendent les requêtes complexes lisibles. WITH RECURSIVE permet des hiérarchies (arborescences). Matérialisées par défaut en PG 12+." },
      // answer: 2 → C
      { q: "À quoi sert une Window Function en PostgreSQL ?",
        choices: ["Filtrer les lignes d'une fenêtre temporelle","Partitionner physiquement la table","Effectuer des calculs sur un ensemble de lignes liées à la ligne courante (OVER, PARTITION BY)","Créer une vue matérialisée glissante"],
        answer: 2,
        expl: "Window functions (ROW_NUMBER, RANK, LAG, LEAD, SUM OVER...) calculent sur une 'fenêtre' sans grouper. Ex: SELECT name, salary, AVG(salary) OVER (PARTITION BY dept) FROM employees." },
      // answer: 1 → B
      { q: "Comment créer un index GIN sur une colonne JSONB pour recherche rapide ?",
        choices: ["CREATE GIN INDEX ON table(col)","CREATE INDEX idx ON table USING GIN(col)","CREATE INDEX idx ON table(col) TYPE GIN","ALTER TABLE table ADD GIN INDEX(col)"],
        answer: 1,
        expl: "CREATE INDEX idx ON articles USING GIN(metadata) crée un index GIN sur une colonne JSONB. Accélère les opérateurs @>, ?, ?&, ?|. Pour full-text: USING GIN(to_tsvector('french', content))." },
      // answer: 3 → D
      { q: "Quelle est la différence entre une VUE et une VUE MATÉRIALISÉE ?",
        choices: ["Les vues matérialisées sont en lecture seule, les vues normales acceptent INSERT","Les vues matérialisées ne supportent pas les jointures","Il n'y a aucune différence de performance","Une vue matérialisée stocke physiquement les résultats (mis à jour via REFRESH MATERIALIZED VIEW)"],
        answer: 3,
        expl: "Vue normale : recalculée à chaque requête. Vue matérialisée : résultats stockés sur disque, à rafraîchir explicitement. Avantage : très rapide. Inconvénient : données potentiellement stales." },
      // answer: 2 → C
      { q: "Comment créer un trigger qui s'exécute avant chaque UPDATE ?",
        choices: ["ON UPDATE TRIGGER function_name()","TRIGGER BEFORE UPDATE EXECUTE function_name","CREATE TRIGGER t BEFORE UPDATE ON table FOR EACH ROW EXECUTE FUNCTION f()","CREATE TRIGGER t ON UPDATE BEFORE TABLE FOR EACH ROW EXECUTE f()"],
        answer: 2,
        expl: "Syntaxe PostgreSQL : CREATE TRIGGER nom BEFORE|AFTER INSERT|UPDATE|DELETE ON table FOR EACH ROW|STATEMENT EXECUTE FUNCTION ma_fonction(). La fonction doit retourner TRIGGER." },
      // answer: 0 → A
      { q: "Qu'est-ce que le partitionnement de table PostgreSQL ?",
        choices: ["Diviser une grande table en sous-tables physiques (par plage, liste ou hash) pour de meilleures performances","Créer des vues différentes selon les utilisateurs","Répliquer la table sur plusieurs serveurs","Compresser les données d'une table volumineuse"],
        answer: 0,
        expl: "PARTITION BY RANGE/LIST/HASH divise une table en partitions physiques. PostgreSQL route les requêtes vers la bonne partition automatiquement (partition pruning). Idéal pour les timeseries (par mois/an)." },
      // answer: 1 → B
      { q: "Que retourne EXPLAIN ANALYZE dans PostgreSQL ?",
        choices: ["La syntaxe SQL optimisée","Le plan d'exécution réel avec temps mesurés et statistiques","La liste des index utilisés par la requête","Les statistiques de la table (nombre de lignes, taille)"],
        answer: 1,
        expl: "EXPLAIN ANALYZE exécute réellement la requête et affiche : plan d'exécution, coût estimé vs réel, nombre de lignes, temps d'exécution. Utile pour identifier les Seq Scans coûteux et optimiser." },
      // answer: 3 → D
      { q: "Quel type PostgreSQL stocke un tableau de valeurs ?",
        choices: ["COLLECTION","SET","MULTI","INTEGER[] ou TEXT[] (syntaxe tableau)"],
        answer: 3,
        expl: "PostgreSQL supporte les types tableau nativement : INTEGER[], TEXT[], JSONB[]. Opérateurs : = ANY(arr), @> (contient), unnest() pour dépiler. CREATE TABLE t (tags TEXT[], scores INT[])." }
    ]
  },

  BD03: {
    id: 'BD03', emoji: '🔌', color: '#5ba3c9',
    title: 'PostgreSQL & Node.js',
    questions: [
      // answer: 0 → A
      { q: "Quel package Node.js natif se connecte à PostgreSQL ?",
        choices: ["pg (node-postgres)","postgres-js","pg-native","node-pg"],
        answer: 0,
        expl: "'pg' (npm install pg) est le client PostgreSQL officiel pour Node.js. Il expose Client pour les connexions simples et Pool pour le pooling. Alternative moderne : 'postgres' (Slonik, postgres.js)." },
      // answer: 2 → C
      { q: "Pourquoi utiliser un Pool de connexions plutôt qu'une connexion unique ?",
        choices: ["Le pool est plus simple à configurer","Une seule connexion est suffisante pour la production","Réutiliser les connexions TCP existantes évite la latence d'établissement et gère la concurrence","PostgreSQL n'accepte qu'une connexion à la fois"],
        answer: 2,
        expl: "Établir une connexion TCP+TLS+auth coûte ~50ms. Un Pool (défaut: 10 connexions) les réutilise. Chaque requête prend une connexion libre, l'exécute, la rend au pool. Évite de saturer PostgreSQL (max_connections)." },
      // answer: 1 → B
      { q: "Comment éviter les injections SQL avec le client 'pg' Node.js ?",
        choices: ["Échapper manuellement les apostrophes : str.replace(/'/g, \"''\")", "Utiliser des requêtes paramétrées : client.query('SELECT * FROM users WHERE id = $1', [id])","Utiliser UPPER() sur toutes les entrées utilisateur","Valider les entrées avec une regex"],
        answer: 1,
        expl: "Les paramètres $1, $2... sont envoyés séparément du SQL. Le driver les sécurise. JAMAIS de template string avec des données utilisateur : 'SELECT * FROM users WHERE id = ' + id." },
      // answer: 3 → D
      { q: "Comment exécuter une transaction avec rollback automatique en Node.js/pg ?",
        choices: ["pool.query('BEGIN'); try { ... pool.query('COMMIT'); } catch { }","pool.transaction(async (client) => { ... })","client.startTransaction(async () => { ... })","Acquérir client du pool, BEGIN, try { COMMIT } catch { ROLLBACK } finally { client.release() }"],
        answer: 3,
        expl: "Pattern correct : const client = await pool.connect(); try { await client.query('BEGIN'); ... await client.query('COMMIT'); } catch(e) { await client.query('ROLLBACK'); throw e; } finally { client.release(); }" },
      // answer: 0 → A
      { q: "Qu'est-ce qu'une 'prepared statement' dans pg Node.js ?",
        choices: ["Une requête SQL compilée et mise en cache côté serveur, réutilisable avec différents paramètres","Une requête exécutée dans une transaction préparée","Un objet JSON décrivant la structure de la requête","Une requête pré-validée par class-validator"],
        answer: 0,
        expl: "{ name: 'fetch-user', text: 'SELECT * FROM users WHERE id = $1', values: [id] } — pg met en cache le plan d'exécution. Utile pour les requêtes répétées (gain de performance sur le parsing SQL)." },
      // answer: 3 → D
      { q: "Comment écouter des notifications PostgreSQL LISTEN/NOTIFY en Node.js ?",
        choices: ["pool.on('notify', callback)","client.subscribe('channel', callback)","pg.createNotificationListener('channel')","client.query('LISTEN channel') puis client.on('notification', handler)"],
        answer: 3,
        expl: "LISTEN/NOTIFY est le pub/sub natif PostgreSQL. client.query('LISTEN mon_canal') puis client.on('notification', msg => console.log(msg.payload)). Envoyer : NOTIFY mon_canal, 'payload'." },
      // answer: 1 → B
      { q: "Quel outil Node.js permet des migrations SQL versionnées pour PostgreSQL ?",
        choices: ["pg-migrate-tool","node-pg-migrate ou Flyway","postgres-migrations","pg-schema-version"],
        answer: 1,
        expl: "node-pg-migrate, Flyway, Liquibase, ou Knex.js migrations gèrent les migrations versionnées. Chaque migration a un timestamp + nom. Un tableau interne (migrations) trace ce qui a été appliqué." },
      // answer: 2 → C
      { q: "Comment streamer de grands volumes de données PostgreSQL sans saturer la mémoire ?",
        choices: ["pool.query('SELECT ...').pipe(res)","pg.streamQuery(query, { batchSize: 100 })","client.query(new Cursor('SELECT ...')) puis cursor.read(100, callback)","pool.readStream('SELECT ...').on('data', handler)"],
        answer: 2,
        expl: "pg-cursor ou pg-query-stream permettent de lire par lots. cursor.read(100, callback) retourne 100 lignes, réappeler pour la suite. Évite de charger un million de lignes en mémoire." },
      // answer: 0 → A
      { q: "Quelle est la valeur par défaut du pool.max dans le package 'pg' ?",
        choices: ["10 connexions maximum","5 connexions maximum","100 connexions maximum","Illimité (géré par PostgreSQL)"],
        answer: 0,
        expl: "pg.Pool défaut : { max: 10, idleTimeoutMillis: 30000, connectionTimeoutMillis: 2000 }. Adapter selon PostgreSQL max_connections (défaut 100) et le nombre de workers Node.js." },
      // answer: 3 → D
      { q: "Comment upsert (INSERT ou UPDATE) avec pg Node.js en PostgreSQL ?",
        choices: ["client.query('UPSERT INTO ...')","client.query('MERGE INTO ...')","client.query('INSERT OR UPDATE INTO ...')","client.query('INSERT INTO ... ON CONFLICT (col) DO UPDATE SET ...')"],
        answer: 3,
        expl: "INSERT INTO users (email, name) VALUES ($1, $2) ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, updated_at = NOW() — syntaxe PostgreSQL pour l'upsert. EXCLUDED référence les valeurs tentées." }
    ]
  },

  BD04: {
    id: 'BD04', emoji: '🍃', color: '#47A248',
    title: 'MongoDB Fondamentaux',
    questions: [
      // answer: 3 → D
      { q: "Quelle est l'unité de base de stockage dans MongoDB ?",
        choices: ["Une ligne (row)","Un tuple","Un enregistrement (record)","Un document BSON"],
        answer: 3,
        expl: "MongoDB stocke des documents BSON (Binary JSON). Un document est un objet JSON avec un _id unique. Les documents sont regroupés dans des collections (équivalent des tables). Pas de schéma fixe par défaut." },
      // answer: 1 → B
      { q: "Quelle méthode MongoDB insère plusieurs documents à la fois ?",
        choices: ["db.collection.insert([doc1, doc2])","db.collection.insertMany([doc1, doc2])","db.collection.bulkInsert([doc1, doc2])","db.collection.addMany([doc1, doc2])"],
        answer: 1,
        expl: "insertMany([...]) insère un tableau de documents. insertOne({...}) pour un seul. Les deux retournent un résultat avec insertedId(s). Options : ordered: false pour continuer malgré les erreurs." },
      // answer: 0 → A
      { q: "Comment trouver tous les utilisateurs avec l'âge supérieur à 18 en MongoDB ?",
        choices: ["db.users.find({ age: { $gt: 18 } })","db.users.find({ age > 18 })","db.users.where({ age: '> 18' })","db.users.filter({ age: { greater: 18 } })"],
        answer: 0,
        expl: "MongoDB utilise des opérateurs de comparaison : $gt (>), $gte (>=), $lt (<), $lte (<=), $eq (=), $ne (!=), $in ([a,b,c]), $nin. Ex: { age: { $gte: 18, $lte: 65 } }." },
      // answer: 2 → C
      { q: "Qu'est-ce que l'ObjectId dans MongoDB ?",
        choices: ["Un UUID v4 généré par l'application","Un entier auto-incrémenté","Un identifiant unique BSON de 12 octets encodant timestamp + machine + process + compteur","Un hash SHA256 du document"],
        answer: 2,
        expl: "ObjectId (12 bytes) : 4 bytes timestamp + 5 bytes machine/process + 3 bytes compteur. Génération côté client (driver). Tri par _id ≈ tri par date d'insertion. new ObjectId().getTimestamp() retourne la date." },
      // answer: 3 → D
      { q: "Quel opérateur MongoDB met à jour un champ sans remplacer tout le document ?",
        choices: ["$replace","$modify","$change","$set"],
        answer: 3,
        expl: "$set met à jour uniquement les champs spécifiés. Sans $set, updateOne remplace tout le document. Autres opérateurs : $unset (supprimer), $inc (incrémenter), $push (ajouter à un tableau), $pull (retirer)." },
      // answer: 0 → A
      { q: "Comment créer un index unique sur le champ 'email' dans MongoDB ?",
        choices: ["db.users.createIndex({ email: 1 }, { unique: true })","db.users.addIndex({ email: 'unique' })","db.users.ensureIndex({ email: 1, type: 'unique' })","CREATE UNIQUE INDEX ON users(email)"],
        answer: 0,
        expl: "createIndex({ email: 1 }, { unique: true }) crée un index unique ascendant. { email: -1 } pour descendant. { email: 1 }, { sparse: true } pour ignorer les documents sans email. TTL index : { expireAfterSeconds: 3600 }." },
      // answer: 2 → C
      { q: "Qu'est-ce que le schéma flexible de MongoDB signifie concrètement ?",
        choices: ["Tous les documents d'une collection doivent avoir exactement les mêmes champs","MongoDB ne peut pas stocker des données structurées","Des documents d'une même collection peuvent avoir des structures différentes (champs variables)","MongoDB ignore toute tentative de validation"],
        answer: 2,
        expl: "MongoDB n'impose pas de schéma fixe : doc1 peut avoir { name, email }, doc2 { name, phone, address }. Validation optionnelle via JSON Schema ($jsonSchema). Utile pour les données hétérogènes ou évolutives." },
      // answer: 1 → B
      { q: "Comment supprimer tous les documents d'une collection qui correspondent à un filtre ?",
        choices: ["db.collection.removeMany({ ... })","db.collection.deleteMany({ status: 'inactive' })","db.collection.drop({ status: 'inactive' })","db.collection.purge({ ... })"],
        answer: 1,
        expl: "deleteMany({ filtre }) supprime tous les documents correspondants. deleteOne() supprime le premier trouvé. drop() supprime TOUTE la collection. findOneAndDelete() supprime et retourne le document." },
      // answer: 3 → D
      { q: "Comment paginer les résultats dans MongoDB ?",
        choices: ["db.collection.find().page(2, 10)","db.collection.find({ page: 2, limit: 10 })","db.collection.find().range(10, 20)","db.collection.find().skip(10).limit(10)"],
        answer: 3,
        expl: "skip(n).limit(m) implémente la pagination offset. Problème de performance pour les grandes pages (skip scan tout). Préférer la pagination par curseur : find({ _id: { $gt: lastId } }).limit(10) — constant O(1)." },
      // answer: 0 → A
      { q: "Quel type de relation MongoDB utilise les références vs l'embedding ?",
        choices: ["Embedding : documents imbriqués (array/objet) dans le document parent ; Références : stocker l'_id d'un autre document","Embedding : stocker l'_id ; Références : dupliquer les données","MongoDB n'a pas de concepts de relations","Embedding est pour les 1-N, Références uniquement pour N-N"],
        answer: 0,
        expl: "Embedding (denormalization) : { user: { name, email, address: {...} } } — une seule lecture. Références : { authorId: ObjectId } + lookup séparé. Règle : si les données sont lues ensemble → embed. Si indépendantes → référence." }
    ]
  },

  BD05: {
    id: 'BD05', emoji: '🔍', color: '#2d6e2e',
    title: 'MongoDB Avancé & Agrégations',
    questions: [
      // answer: 2 → C
      { q: "Qu'est-ce que le pipeline d'agrégation MongoDB ?",
        choices: ["Un système de réplication des données","Une API REST pour interroger MongoDB","Une séquence de stages ($match, $group, $project...) qui transforment les documents","Un outil de migration de données"],
        answer: 2,
        expl: "db.col.aggregate([{ $match: {...} }, { $group: {...} }, { $sort: {...} }]) — chaque stage transforme le flux de documents. Les stages s'enchaînent, la sortie d'un stage alimente le suivant." },
      // answer: 0 → A
      { q: "Que fait le stage $lookup dans un pipeline d'agrégation ?",
        choices: ["Effectue une jointure avec une autre collection (équivalent LEFT JOIN SQL)","Cherche des documents par texte","Vérifie l'existence d'un index","Filtre les documents par valeur de champ"],
        answer: 0,
        expl: "$lookup: { from: 'orders', localField: '_id', foreignField: 'userId', as: 'orders' } joint la collection 'orders'. MongoDB 5+ : $lookup avec pipeline pour des jointures complexes." },
      // answer: 3 → D
      { q: "Quel stage MongoDB calcule le total des ventes par catégorie ?",
        choices: ["{ $calculate: { _id: '$category', total: { $sum: '$price' } } }","{ $aggregate: { _id: '$category', sum: '$price' } }","{ $reduce: { _id: '$category', total: '$price' } }","{ $group: { _id: '$category', total: { $sum: '$price' } } }"],
        answer: 3,
        expl: "$group est le stage d'agrégation. _id définit le groupement. $sum, $avg, $min, $max, $count, $push (tableau), $addToSet (ensemble). Ex: { $group: { _id: '$status', count: { $sum: 1 } } }." },
      // answer: 1 → B
      { q: "Comment créer un index sur un champ de tableau dans MongoDB ?",
        choices: ["db.col.createIndex({ 'tags': 'multikey' })","db.col.createIndex({ tags: 1 }) — MongoDB crée automatiquement un index multikey","db.col.createMultikeyIndex({ tags: 1 })","db.col.createIndex({ tags: { type: 'array' } })"],
        answer: 1,
        expl: "MongoDB crée automatiquement un index multikey quand le champ est un tableau. Un index sur tags: 1 indexe chaque élément du tableau individuellement. find({ tags: 'javascript' }) utilisera cet index." },
      // answer: 2 → C
      { q: "Que fait le stage $unwind dans un pipeline ?",
        choices: ["Supprime les champs null du document","Trie les éléments d'un tableau dans le document","Décompose un tableau en plusieurs documents (un par élément)","Fusionne plusieurs collections en une"],
        answer: 2,
        expl: "{ $unwind: '$tags' } transforme { name: 'A', tags: ['x','y'] } en deux documents : { name: 'A', tags: 'x' } et { name: 'A', tags: 'y' }. Utile avant $group sur des éléments de tableau." },
      // answer: 1 → B
      { q: "Comment créer un index full-text dans MongoDB ?",
        choices: ["db.articles.createIndex({ content: 'fulltext' })","db.articles.createIndex({ content: 'text', title: 'text' })","db.articles.createTextIndex({ content: 1 })","db.articles.createIndex({ content: { $text: true } })"],
        answer: 1,
        expl: "createIndex({ content: 'text', title: 'text' }) crée un index texte sur plusieurs champs. Recherche : { $text: { $search: 'terme' } }. Score de pertinence : { score: { $meta: 'textScore' } }." },
      // answer: 0 → A
      { q: "Qu'est-ce qu'une transaction multi-document dans MongoDB ?",
        choices: ["Opérations ACID sur plusieurs documents/collections garantissant atomicité et isolation (depuis MongoDB 4.0)","Un batch d'insertions optimisées","Un mécanisme de réplication synchrone","Un type de pipeline d'agrégation"],
        answer: 0,
        expl: "Depuis MongoDB 4.0 (replica set) et 4.2 (sharded), les transactions ACID multi-documents sont supportées. session.startTransaction() → operations → session.commitTransaction() / abortTransaction()." },
      // answer: 3 → D
      { q: "Comment exécuter une mise à jour conditionnelle 'si non existant, créer' dans MongoDB ?",
        choices: ["db.col.updateOne(filter, update, { createIfNotFound: true })","db.col.insertOrUpdate(filter, update)","db.col.findOrCreate(filter, update)","db.col.updateOne(filter, update, { upsert: true })"],
        answer: 3,
        expl: "{ upsert: true } dans updateOne/updateMany : si aucun document ne correspond, il en crée un nouveau avec le filtre + les opérateurs $set. Retourne upsertedId si création." },
      // answer: 2 → C
      { q: "Qu'est-ce que Change Streams dans MongoDB ?",
        choices: ["Un outil de migration de collections","Un mécanisme de compression des données","Une API qui permet d'écouter les changements en temps réel sur une collection","Un type de pipeline d'agrégation incrémental"],
        answer: 2,
        expl: "collection.watch() retourne un Change Stream : cursor qui émet des événements (insert, update, delete, replace) en temps réel via le oplog. Utile pour la sync temps réel, notifications, cache invalidation." },
      // answer: 1 → B
      { q: "Comment optimiser une requête MongoDB qui fait un COLLSCAN (scan complet) ?",
        choices: ["Augmenter le RAM du serveur MongoDB","Créer un index sur les champs utilisés dans le filtre et analyser avec explain('executionStats')","Diviser la collection en plusieurs petites collections","Utiliser $limit: 1000 sur toutes les requêtes"],
        answer: 1,
        expl: "db.col.find(query).explain('executionStats') révèle COLLSCAN vs IXSCAN. Solution : créer un index sur les champs du filtre. Index composites pour les requêtes multi-champs (ordre matière : égalité, tri, plage)." }
    ]
  },

  BD06: {
    id: 'BD06', emoji: '🦦', color: '#6dc26e',
    title: 'Mongoose & Node.js',
    questions: [
      // answer: 1 → B
      { q: "Qu'est-ce que Mongoose apporte par rapport au driver MongoDB natif ?",
        choices: ["De meilleures performances de requête","Un système de schéma, validation, middleware hooks, virtuals et population","Un ORM SQL pour MongoDB","Un gestionnaire de connexion automatique"],
        answer: 1,
        expl: "Mongoose ajoute : Schema (structure + types + validation), Model (API CRUD), middleware (pre/post hooks), virtuals (champs calculés), populate (join), discriminators. Le driver natif est plus bas niveau mais plus flexible." },
      // answer: 3 → D
      { q: "Comment définir une relation entre deux modèles Mongoose (User → Posts) ?",
        choices: ["posts: [PostSchema] dans UserSchema","posts: [{ type: Post }] dans UserSchema","UserSchema.hasMany(Post)","posts: [{ type: Schema.Types.ObjectId, ref: 'Post' }] dans UserSchema"],
        answer: 3,
        expl: "{ type: Schema.Types.ObjectId, ref: 'Post' } stocke la référence. User.find().populate('posts') résout automatiquement les ObjectIds en documents Post. populate({ path, select, match, options })." },
      // answer: 2 → C
      { q: "Comment exécuter du code avant chaque sauvegarde avec Mongoose ?",
        choices: ["UserSchema.on('save', async function() { ... })","UserSchema.hook('preSave', async function() { ... })","UserSchema.pre('save', async function() { this.updatedAt = new Date(); })","UserSchema.beforeSave(async function() { ... })"],
        answer: 2,
        expl: "UserSchema.pre('save', function(next) { ... next() }) ou async function(). 'this' est le document. Utilisé pour hasher les mots de passe, générer des slugs. Exists aussi : pre('validate'), post('save'), pre('remove')." },
      // answer: 0 → A
      { q: "Qu'est-ce qu'un 'virtual' Mongoose ?",
        choices: ["Un champ calculé non persisté en BDD, défini sur le schéma","Une collection temporaire en mémoire","Un index virtuel pour accélérer les requêtes","Un alias pour un champ existant"],
        answer: 0,
        expl: "UserSchema.virtual('fullName').get(function() { return this.firstName + ' ' + this.lastName }). Les virtuals ne sont pas persistés. Utile pour les champs dérivés. toJSON({ virtuals: true }) pour les inclure." },
      // answer: 1 → B
      { q: "Comment valider qu'un champ 'email' est unique dans un schéma Mongoose ?",
        choices: ["{ type: String, validate: { unique: true } }","{ type: String, unique: true } — crée un index unique MongoDB","{ type: String, required: true, distinct: true }","UserSchema.addUniqueConstraint('email')"],
        answer: 1,
        expl: "{ unique: true } dans le schéma crée un index unique MongoDB. Ce n'est PAS une validation Mongoose — c'est un index BDD. Pour avoir un message d'erreur propre, utiliser mongoose-unique-validator ou gérer l'erreur code 11000." },
      // answer: 3 → D
      { q: "Quel est le rôle de mongoose.connect() ?",
        choices: ["Créer une nouvelle collection","Définir le schéma de connexion","Tester si MongoDB est accessible","Établir la connexion à MongoDB et gérer les reconnexions automatiques"],
        answer: 3,
        expl: "mongoose.connect('mongodb://localhost:27017/mydb') établit la connexion avec gestion automatique de reconnexion. Événements : connection, error, disconnected. mongoose.connection.on('connected', () => console.log('ok'))." },
      // answer: 0 → A
      { q: "Comment utiliser une requête chaînable Mongoose pour filtrer et paginer ?",
        choices: ["User.find({ active: true }).select('name email').sort('-createdAt').skip(0).limit(10).lean()","User.query({ active: true }).fields('name email').paginate(1, 10)","User.where({ active: true }).project('name email').page(1, 10)","User.filter(u => u.active).slice(0, 10)"],
        answer: 0,
        expl: ".find() retourne un Query chaînable. .select() choisit les champs. .sort('-date') tri descendant. .skip(n).limit(m) pagination. .lean() retourne des plain objects (plus rapide, pas de méthodes Mongoose)." },
      // answer: 2 → C
      { q: "Qu'est-ce qu'un discriminateur Mongoose ?",
        choices: ["Un filtre qui exclut certains documents du résultat","Un validateur personnalisé pour les champs","Un mécanisme pour stocker différents sous-types de documents dans une même collection avec un champ type discriminant","Un index sur un champ de type enum"],
        answer: 2,
        expl: "Base.discriminator('Cat', CatSchema) permet à Cat et Dog d'avoir des schémas différents dans la collection 'animals'. Un champ __t (par défaut) distingue les types. Utile pour l'héritage de schéma." },
      // answer: 1 → B
      { q: "Comment gérer les erreurs de validation Mongoose ?",
        choices: ["try { await doc.save() } catch(e) { if (e.name === 'DatabaseError') ... }","try { await doc.save() } catch(e) { if (e.name === 'ValidationError') e.errors contient les détails }","doc.validate().then(...).catch(...)","mongoose.on('validationError', handler)"],
        answer: 1,
        expl: "ValidationError a une propriété errors : { field: { message, kind, value } }. On peut aussi appeler doc.validate() séparément. Erreur duplicate key (index unique) : error.code === 11000." },
      // answer: 0 → A
      { q: "Qu'est-ce que .lean() dans Mongoose et quand l'utiliser ?",
        choices: ["Retourne des plain JS objects au lieu d'instances Mongoose — lecture seule, plus rapide","Active le lazy loading des références populate","Compresse les documents avant de les retourner","Exclut les champs null du résultat"],
        answer: 0,
        expl: ".lean() retourne des POJO (Plain Old JavaScript Objects) sans les méthodes Mongoose (save, validate...). 2-5x plus rapide pour les opérations lecture seule. Ne pas utiliser si on doit modifier et sauvegarder." }
    ]
  },

  BD07: {
    id: 'BD07', emoji: '🔴', color: '#DC382D',
    title: 'Redis Fondamentaux',
    questions: [
      // answer: 0 → A
      { q: "Qu'est-ce que Redis fondamentalement ?",
        choices: ["Une base de données clé-valeur en mémoire, avec persistance optionnelle et structures de données avancées","Une base de données relationnelle NoSQL","Un message broker exclusivement (comme Kafka)","Un cache HTTP uniquement"],
        answer: 0,
        expl: "Redis (Remote Dictionary Server) est une base clé-valeur in-memory. Structures : String, List, Set, Sorted Set, Hash, Stream. Persistance : RDB (snapshots) ou AOF (log). Sub-ms latency." },
      // answer: 2 → C
      { q: "Quelle commande Redis définit une clé avec expiration automatique ?",
        choices: ["SET key value TTL 3600","SET key value TIMEOUT 3600","SET key value EX 3600","SETEX key value 3600"],
        answer: 2,
        expl: "SET key value EX 3600 (expire en secondes) ou SET key value PX 3600000 (millisecondes). SETEX key 3600 value est l'ancienne syntaxe. PERSIST key supprime l'expiration. TTL key retourne le temps restant." },
      // answer: 3 → D
      { q: "Quelle structure Redis est idéale pour stocker un objet avec plusieurs champs (ex: profil user) ?",
        choices: ["String avec JSON sérialisé","List avec les champs en éléments","Set avec les paires clé:valeur","Hash — HSET user:1 name 'Alice' email 'alice@ex.com' age 30"],
        answer: 3,
        expl: "Hash stocke des champs nommés : HSET key field value. HGET key field. HGETALL key. HMSET pour plusieurs. Avantage sur JSON String : mise à jour d'un seul champ sans réécrire tout l'objet." },
      // answer: 1 → B
      { q: "Comment implémenter une file d'attente FIFO avec Redis ?",
        choices: ["SADD queue item / SPOP queue","LPUSH queue item / RPOP queue (ou RPUSH / LPOP)","ZADD queue score item / ZPOPMIN queue","SET queue:head item / GET queue:head"],
        answer: 1,
        expl: "List Redis : RPUSH ajoute à droite (tail), LPOP retire à gauche (head) = FIFO. BLPOP (blocking pop) attend qu'un item soit disponible. Utilisé par BullMQ, Resque pour les job queues." },
      // answer: 0 → A
      { q: "Que fait la commande Redis INCR ?",
        choices: ["Incrémente atomiquement un compteur entier de 1","Incrémente un float","Ajoute un élément à une liste","Augmente le TTL d'une clé"],
        answer: 0,
        expl: "INCR key (équivalent de GET + 1 + SET atomique). INCRBY key 5. DECR key. INCRBYFLOAT key 1.5. Utilisé pour : compteurs de vues, rate limiting, séquences d'ID. Atomique = thread-safe." },
      // answer: 2 → C
      { q: "Quel type Redis stocke des membres uniques avec un score de tri ?",
        choices: ["Set (SET)","List triée","Sorted Set (ZSET) — ZADD key score member","Hash ordonné"],
        answer: 2,
        expl: "Sorted Set (ZSET) : chaque membre a un score float. ZADD leaderboard 1500 'Alice'. ZRANGE leaderboard 0 -1 WITHSCORES. ZRANK pour la position. Idéal pour leaderboards, classements, rate limiting glissant." },
      // answer: 3 → D
      { q: "Comment Redis garantit l'atomicité de plusieurs commandes ?",
        choices: ["Via un mutex Redis natif","Avec la commande LOCK / UNLOCK","Via WATCH + MULTI + EXEC (optimistic locking)","Via MULTI / EXEC (transaction) ou scripts Lua (atomiques par design)"],
        answer: 3,
        expl: "MULTI → commandes → EXEC exécute en bloc atomique. DISCARD annule. WATCH key active l'optimistic locking (EXEC échoue si la clé a changé). Scripts Lua (EVAL) sont toujours atomiques." },
      // answer: 0 → A
      { q: "Quelle est la différence entre RDB et AOF dans Redis ?",
        choices: ["RDB = snapshots périodiques (rapide recovery, perte possible) ; AOF = log de chaque commande (durable, plus lent)","RDB est pour la production, AOF pour le dev uniquement","AOF est obsolète depuis Redis 7","RDB et AOF sont identiques — différents noms pour la même chose"],
        answer: 0,
        expl: "RDB (default) : snapshots BGSAVE à intervalles (ex: toutes les 5min). Rapide au restart, risque de perdre les dernières minutes. AOF : log de chaque commande, plus durable. Redis 7 : RDB + AOF hybride recommandé." },
      // answer: 1 → B
      { q: "Quel pattern Redis permet d'implémenter un rate limiter ?",
        choices: ["HSET rate:ip field count","INCR rate:ip:minute + EXPIRE rate:ip:minute 60 + vérifier si > limit","ZADD rate:ip timestamp request + ZCOUNT dans la fenêtre","SET rate:ip:lock 1 NX EX 1"],
        answer: 1,
        expl: "Rate limiter fixed window : INCR rate:{ip}:{minute} retourne le nouveau compteur. Si =1, SET expire 60s. Si > limit, rejeter. Sliding window : ZADD avec timestamp + ZREMRANGEBYSCORE + ZCARD." },
      // answer: 2 → C
      { q: "Comment Redis Pub/Sub fonctionne-t-il ?",
        choices: ["PUBLISH envoie un message, SUBSCRIBE reçoit avec polling","Un broker centralisé distribue les messages","PUBLISH channel message → tous les SUBSCRIBE channel reçoivent immédiatement en push","Les messages sont persistés dans une liste avant distribution"],
        answer: 2,
        expl: "Pub/Sub Redis est fire-and-forget : PUBLISH canal 'message' délivre immédiatement à tous les abonnés actifs. Pas de persistance. Pour persistance : Redis Streams (XADD/XREAD). PSUBSCRIBE pour les patterns." }
    ]
  },

  BD08: {
    id: 'BD08', emoji: '🚀', color: '#a0231a',
    title: 'Redis Avancé & Patterns',
    questions: [
      // answer: 3 → D
      { q: "Comment implémenter le pattern Cache-Aside (Lazy Loading) avec Redis ?",
        choices: ["Redis intercepte toutes les requêtes BDD automatiquement","Cache-Through : toute écriture passe d'abord par Redis","Write-Behind : écriture dans Redis puis BDD en async","Vérifier le cache → si miss, lire BDD, écrire dans le cache → retourner"],
        answer: 3,
        expl: "Cache-Aside : 1) GET cache_key. 2) Si hit → retourner. 3) Si miss → requête BDD. 4) SET cache_key data EX ttl. 5) Retourner. Cache invalidation : DELETE cache_key lors des updates. Pattern le plus courant." },
      // answer: 1 → B
      { q: "Comment stocker les sessions Express.js dans Redis ?",
        choices: ["session({ store: new Redis() })","session({ store: new RedisStore({ client: redisClient }) }) avec connect-redis","session({ redis: redisClient, type: 'redis' })","RedisSession.init(app, redisClient)"],
        answer: 1,
        expl: "express-session + connect-redis : const RedisStore = connectRedis(session); app.use(session({ store: new RedisStore({ client: redisClient }), secret: '...', resave: false }))." },
      // answer: 0 → A
      { q: "Qu'est-ce qu'un Redis Stream (XADD/XREAD) ?",
        choices: ["Un log append-only persisté avec consumer groups, pour des messages durables (événements, audit log)","Un type de liste Redis avec déduplication","Un canal Pub/Sub persisté","Un Sorted Set avec timestamps comme scores"],
        answer: 0,
        expl: "Streams (Redis 5+) : XADD stream * field value ajoute un message avec ID auto (timestamp-seq). XREAD [GROUP] pour consommer. Consumer groups permettent la distribution de charge. Messages persistés contrairement à Pub/Sub." },
      // answer: 2 → C
      { q: "Comment implémenter un distributed lock avec Redis ?",
        choices: ["LOCK key EX 10 NX","SETNX lock:resource 1","SET lock:resource uuid NX EX 10 (Redlock pattern)","HSET locks resource uuid + TTL 10"],
        answer: 2,
        expl: "SET resource uuid NX EX 10 : NX (set only if Not eXists) + EX (expire en 10s). Stocker un UUID unique pour identifier le propriétaire. Pour libérer : script Lua (GET + compare + DEL atomique). Redlock pour Redis cluster." },
      // answer: 3 → D
      { q: "Qu'est-ce que le problème du 'cache stampede' et comment l'éviter ?",
        choices: ["Un cache trop plein qui rejette les nouvelles entrées","Des clés cache qui expirent toutes simultanément causant des requêtes BDD lentes","Un bug Redis qui corrompt les données","Plusieurs requêtes parallèles qui frappent la BDD lors d'un cache miss — solution : mutex ou probabilistic early expiration"],
        answer: 3,
        expl: "Thundering herd / cache stampede : expiration d'une clé populaire → N requêtes simultanées frappent la BDD. Solutions : distributed lock (1 seul recharge), jitter sur les TTL, probabilistic early recomputation." },
      // answer: 1 → B
      { q: "Quel package Node.js fournit un client Redis moderne avec TypeScript ?",
        choices: ["node-redis-client","ioredis ou redis (v4+)","redis-node","redisdb"],
        answer: 1,
        expl: "ioredis (API riche, Cluster, Sentinel, pipeline, Lua) et redis (v4, le client officiel, API Promise-based). Installation : npm install ioredis. const client = new Redis({ host, port, password })." },
      // answer: 2 → C
      { q: "Comment envoyer plusieurs commandes Redis en un seul round-trip réseau ?",
        choices: ["redis.batch([['SET', 'k', 'v'], ['GET', 'k']])","redis.multi(['SET k v', 'GET k'])","redis.pipeline().set('k','v').get('k').exec()","redis.bulk.set('k','v').get('k').send()"],
        answer: 2,
        expl: "ioredis : pipeline = envoi batch sans atomicité. multi().exec() = transaction MULTI/EXEC atomique. pipeline().set().get().exec() retourne un tableau de résultats. Réduit la latence réseau de N RTT à 1 RTT." },
      // answer: 0 → A
      { q: "Comment implémenter un leaderboard temps réel avec Redis Sorted Set ?",
        choices: ["ZADD leaderboard score userId → ZREVRANGE leaderboard 0 9 WITHSCORES pour le top 10","HSET leaderboard userId score → HSORT pour le top 10","SADD leaderboard 'userId:score' → tri côté application","SET leaderboard:{userId} score → SCAN + tri"],
        answer: 0,
        expl: "ZADD leaderboard 1500 'user:42' ajoute/met à jour. ZINCRBY leaderboard 100 'user:42' incrémente. ZREVRANGE leaderboard 0 9 WITHSCORES retourne les 10 meilleurs. ZRANK pour la position d'un utilisateur." },
      // answer: 3 → D
      { q: "Qu'est-ce que Redis Cluster ?",
        choices: ["Un outil de monitoring pour Redis","Un mode Redis qui réplique les données sur plusieurs serveurs","Un proxy Redis pour la haute disponibilité","Un mode Redis qui sharde les données sur 16384 slots répartis entre plusieurs nœuds"],
        answer: 3,
        expl: "Redis Cluster partitionne les données sur 16384 hash slots distribués entre N maîtres (avec répliques). Pas de requêtes multi-keys sur des slots différents. Client cluster-aware (ioredis.Cluster) route automatiquement." },
      // answer: 1 → B
      { q: "Comment exécuter un script Lua atomique dans Redis avec ioredis ?",
        choices: ["client.lua('script', keys, args)","client.eval('script Lua', numkeys, ...keys, ...args)","client.exec(luaScript, keys, args)","client.runLua({ script, keys, args })"],
        answer: 1,
        expl: "client.eval(script, numkeys, key1, key2, arg1, arg2) — ex: EVAL 'return redis.call(\"GET\", KEYS[1])' 1 mykey. Scripts Lua s'exécutent atomiquement (pas d'interférence). EVALSHA pour les scripts précédemment mis en cache (SCRIPT LOAD)." }
    ]
  },

  BD09: {
    id: 'BD09', emoji: '🔷', color: '#5A67D8',
    title: 'Prisma ORM',
    questions: [
      // answer: 1 → B
      { q: "Qu'est-ce que Prisma Schema et quel fichier le définit ?",
        choices: ["Un fichier JSON décrivant la structure des tables","prisma/schema.prisma — définit les models, relations, provider BDD et génère le client TypeScript","Un fichier YAML pour les migrations","Un module TypeScript décrivant les entités"],
        answer: 1,
        expl: "prisma/schema.prisma définit datasource (provider + url), generator (client), et les models. 'npx prisma generate' génère le client TypeScript typé. 'npx prisma migrate dev' synchronise la BDD." },
      // answer: 0 → A
      { q: "Comment déclarer une relation one-to-many entre User et Post dans Prisma ?",
        choices: ["User: posts Post[] et Post: author User avec @relation(fields: [authorId], references: [id])","User: hasMany('Post') et Post: belongsTo('User')","@OneToMany sur User.posts et @ManyToOne sur Post.user","User: posts: { many: Post } et Post: author: { one: User }"],
        answer: 0,
        expl: "Prisma : model User { posts Post[] } et model Post { author User @relation(fields: [authorId], references: [id]) authorId Int }. Prisma génère les méthodes include: { posts: true } automatiquement." },
      // answer: 3 → D
      { q: "Comment créer un enregistrement avec Prisma Client en TypeScript ?",
        choices: ["prisma.user.insert({ name: 'Alice', email: 'a@ex.com' })","prisma.user.add({ data: { name: 'Alice' } })","prisma.user.save({ name: 'Alice', email: 'a@ex.com' })","prisma.user.create({ data: { name: 'Alice', email: 'a@ex.com' } })"],
        answer: 3,
        expl: "prisma.user.create({ data: { ... } }) retourne l'enregistrement créé, typé. prisma.user.findMany(), findUnique({ where: { id } }), update({ where, data }), delete({ where }), upsert({ where, create, update })." },
      // answer: 2 → C
      { q: "Comment filtrer avec des conditions multiples en Prisma ?",
        choices: ["prisma.user.findMany({ filter: { AND: [...] } })","prisma.user.where({ age: { gt: 18 }, active: true })","prisma.user.findMany({ where: { AND: [{ age: { gt: 18 } }, { active: true }] } })","prisma.user.findMany({ conditions: { age: '> 18' } })"],
        answer: 2,
        expl: "Prisma where : { age: { gt: 18 }, active: true } (AND implicite). Opérateurs : gt, gte, lt, lte, equals, not, in, notIn, contains, startsWith, endsWith. Opérateurs logiques : AND, OR, NOT." },
      // answer: 1 → B
      { q: "Qu'est-ce que Prisma Migrate ?",
        choices: ["Un outil de synchronisation en temps réel avec la BDD","Un système de migrations SQL versionné qui génère et applique les changements de schéma","Un outil pour exporter les données entre bases","Un module de sauvegarde automatique"],
        answer: 1,
        expl: "'prisma migrate dev --name add-user-email' génère une migration SQL dans prisma/migrations/ et l'applique. 'prisma migrate deploy' pour la production (sans régénérer). 'prisma db push' pour le prototypage rapide (sans fichier de migration)." },
      // answer: 0 → A
      { q: "Comment charger les relations avec Prisma (équivalent JOIN) ?",
        choices: ["prisma.user.findMany({ include: { posts: true } })","prisma.user.findMany({ join: ['posts'] })","prisma.user.findMany({ populate: 'posts' })","prisma.user.findMany({ with: { posts: true } })"],
        answer: 0,
        expl: "include: { posts: true } charge les posts de chaque user. Nested include : { posts: { include: { comments: true } } }. select: { name: true, posts: { select: { title: true } } } pour des projections précises." },
      // answer: 3 → D
      { q: "Comment exécuter une transaction avec Prisma Client ?",
        choices: ["prisma.transaction(async (tx) => { await tx.user.create(...) })","prisma.$begin(); ... prisma.$commit()","prisma.user.create({ transaction: true, data: {...} })","prisma.$transaction([ prisma.user.create({...}), prisma.post.create({...}) ])"],
        answer: 3,
        expl: "prisma.$transaction([op1, op2]) pour les transactions batch (séquentielles). prisma.$transaction(async (tx) => { await tx.user.create(); await tx.post.create(); }) pour les transactions interactives avec logique métier." },
      // answer: 2 → C
      { q: "Qu'est-ce que Prisma Studio ?",
        choices: ["Un éditeur de schéma Prisma dans VS Code","Un outil de génération de migrations","Une interface graphique web pour explorer et modifier les données de la BDD","Un dashboard de monitoring des requêtes"],
        answer: 2,
        expl: "'npx prisma studio' ouvre une interface web (localhost:5555) pour naviguer dans les tables, créer/modifier/supprimer des enregistrements. Utile pour le debugging et l'inspection des données en dev." },
      // answer: 1 → B
      { q: "Comment utiliser une requête SQL brute avec Prisma ?",
        choices: ["prisma.query('SELECT * FROM users WHERE id = ?', [id])","prisma.$queryRaw`SELECT * FROM users WHERE id = ${id}` ou prisma.$executeRaw","prisma.rawQuery({ sql: 'SELECT...', params: [id] })","prisma.unsafe.query('SELECT...')"],
        answer: 1,
        expl: "prisma.$queryRaw`SQL` pour SELECT (retourne des résultats). prisma.$executeRaw`SQL` pour INSERT/UPDATE/DELETE (retourne le count). Template literals sécurisent contre l'injection SQL. prisma.$queryRawUnsafe() pour les requêtes dynamiques (attention!)." },
      // answer: 0 → A
      { q: "Comment gérer les soft deletes (suppression logique) avec Prisma ?",
        choices: ["Ajouter deletedAt DateTime? dans le schéma, filtrer WHERE deletedAt IS NULL, utiliser un middleware Prisma pour l'automatiser","Utiliser @softDelete sur le model dans schema.prisma","prisma.user.softDelete({ where: { id } })","Prisma gère nativement les soft deletes avec @deleted"],
        answer: 0,
        expl: "Prisma n'a pas de soft delete natif. Pattern : ajout de deletedAt DateTime? dans schema. Middleware Prisma : prisma.$use() pour injecter automatiquement le filtre WHERE deletedAt IS NULL sur les find. Ou extension Prisma (prisma-soft-delete-middleware)." }
    ]
  },

  BD10: {
    id: 'BD10', emoji: '🏗️', color: '#f59e0b',
    title: 'Architecture & Performance',
    questions: [
      // answer: 2 → C
      { q: "Qu'est-ce que le pattern CQRS appliqué aux bases de données ?",
        choices: ["Une architecture microservices avec une BDD par service","Un système de cache en couche devant la BDD","Séparer les modèles de lecture (Query) et d'écriture (Command) — souvent avec deux datastores différents","Un ORM qui génère automatiquement les requêtes SQL"],
        answer: 2,
        expl: "CQRS : Commands (écritures) → BDD relationnelle normalisée. Queries (lectures) → BDD optimisée lecture (dénormalisée, MongoDB, Redis, ElasticSearch). Event sourcing souvent associé : stocker les événements, reconstruire l'état." },
      // answer: 3 → D
      { q: "Qu'est-ce que la réplication master/replica dans PostgreSQL ?",
        choices: ["Un backup automatique quotidien","Une copie chiffrée des données sur un serveur distant","Un cluster actif-actif où tous les nœuds acceptent les écritures","Le master accepte les écritures, les replicas sont des copies en lecture seule (streaming replication)"],
        answer: 3,
        expl: "PostgreSQL streaming replication (WAL-based) : le master envoie le Write-Ahead Log aux replicas en temps réel. Replicas = read-only. Failover : promouvoir un replica en master. Utilisé pour la scalabilité lecture et la haute disponibilité." },
      // answer: 1 → B
      { q: "Qu'est-ce que le connection pooling externe avec PgBouncer ?",
        choices: ["Un proxy Redis qui bufferise les requêtes PostgreSQL","Un pooler de connexions entre l'application et PostgreSQL — réduit le nombre de connexions réelles","Un ORM léger pour PostgreSQL","Un système de backup incrémental"],
        answer: 1,
        expl: "PgBouncer maintient un pool de connexions avec PostgreSQL. L'app ouvre N connexions avec PgBouncer, qui en ouvre seulement M avec PostgreSQL (M << N). Modes : session (1 conn/session), transaction (mutualisé), statement." },
      // answer: 0 → A
      { q: "Comment choisir entre PostgreSQL et MongoDB pour un nouveau projet ?",
        choices: ["PostgreSQL pour les données structurées avec relations complexes et intégrité ; MongoDB pour les données flexibles, documents hétérogènes, scale horizontal","MongoDB est toujours plus rapide que PostgreSQL","PostgreSQL ne peut pas stocker du JSON","MongoDB est uniquement pour les big data"],
        answer: 0,
        expl: "PostgreSQL : transactions ACID, jointures, schéma fort, SQL riche (JSONB si besoin flex). MongoDB : schéma flexible, scale horizontal natif, documents imbriqués, agrégations. Les deux supportent JSON — le choix dépend du modèle de données." },
      // answer: 2 → C
      { q: "Qu'est-ce que le N+1 problem dans les ORM ?",
        choices: ["Une erreur qui survient quand N transactions échouent en même temps","Un problème de performance Redis avec N clés qui expirent simultanément","1 requête pour la liste + N requêtes pour charger les relations de chaque item, au lieu d'une jointure","N workers qui accèdent à 1 connexion BDD en même temps"],
        answer: 2,
        expl: "Exemple : findAll() retourne 100 users, puis pour chaque user on fait findOne(user.id) pour les posts → 101 requêtes. Solution : JOIN (SQL), eager loading (include/populate), DataLoader (batching). EXPLAIN ANALYZE révèle ce pattern." },
      // answer: 3 → D
      { q: "Quel outil surveille les requêtes lentes en PostgreSQL ?",
        choices: ["pg_stat_statements sans configuration","SHOW SLOW_QUERIES dans psql","pg_monitor extension","pg_stat_statements (extension) + log_min_duration_statement dans postgresql.conf"],
        answer: 3,
        expl: "log_min_duration_statement = 1000 (ms) dans postgresql.conf log toutes les requêtes > 1s. pg_stat_statements extension collecte les statistiques globales. pg_activity ou pgBadger pour l'analyse. auto_explain pour les plans." },
      // answer: 0 → A
      { q: "Qu'est-ce que le sharding horizontal dans MongoDB ?",
        choices: ["Distribuer les données sur plusieurs serveurs (shards) selon une shard key — scale horizontal","Diviser une collection en plusieurs petites collections","Répliquer les données pour la haute disponibilité","Créer des index sur plusieurs champs"],
        answer: 0,
        expl: "MongoDB Cluster shard les collections selon une shard key. Chaque shard contient un sous-ensemble des documents. mongos (router) route les requêtes vers le bon shard. Shard key choice critique (éviter hotspot)." },
      // answer: 1 → B
      { q: "Quel pattern utiliser pour gérer plusieurs BDD dans une même application Node.js ?",
        choices: ["Une seule connexion partagée entre tous les services","Repository pattern + Dependency Injection — chaque repository encapsule sa BDD, injecté dans les services","Accès direct depuis les controllers à chaque BDD","Fichiers de config séparés par BDD"],
        answer: 1,
        expl: "Repository pattern : UserRepository (PostgreSQL), EventRepository (MongoDB), CacheRepository (Redis). Les services reçoivent les repositories par injection. Les services ne connaissent pas le type de stockage. Facilite les tests (mocks)." },
      // answer: 2 → C
      { q: "Comment implémenter un cache de requêtes PostgreSQL avec invalidation correcte ?",
        choices: ["Mettre en cache toutes les requêtes 1h sans invalidation","Invalider tout le cache à chaque écriture","Nommer les clés cache par entité+id (user:42), invalider seulement les clés affectées lors des mutations","Utiliser uniquement des TTL courts (1s) pour éviter les données stales"],
        answer: 2,
        expl: "Cache granulaire : user:42, posts:user:42. Lors d'un UPDATE user id=42 → DEL user:42 + DEL posts:user:42. Tag-based invalidation : SET cache_key + SADD user:42:tags cache_key. Évite de vider tout le cache." },
      // answer: 3 → D
      { q: "Qu'est-ce que l'Event Sourcing appliqué aux bases de données ?",
        choices: ["L'utilisation de triggers PostgreSQL pour auditer les changements","La synchronisation en temps réel entre PostgreSQL et MongoDB","Un ORM qui génère des événements DOM lors des mutations","Stocker l'historique complet des événements plutôt que l'état courant — reconstruire l'état en rejouant les événements"],
        answer: 3,
        expl: "Event Sourcing : au lieu de UPDATE user SET name='Alice', on INSERT event { type: 'USER_RENAMED', userId: 1, name: 'Alice' }. L'état courant = replay de tous les événements. Audit trail complet, time travel, CQRS naturel." }
    ]
  },

  BDFINAL: {
    id: 'BDFINAL', emoji: '🏆', color: '#f78166',
    title: 'QCM Final BDD',
    questions: [
      // answer: 0 → A
      { q: "Quel outil Node.js utiliser pour une application nécessitant transactions ACID strictes, jointures complexes et schéma fort ?",
        choices: ["PostgreSQL avec Prisma ou pg — transactions ACID natives, SQL riche, intégrité référentielle","MongoDB — plus flexible et scalable","Redis — le plus rapide","SQLite — portable et sans serveur"],
        answer: 0,
        expl: "PostgreSQL est le choix canonique pour les données relationnelles avec intégrité stricte. Prisma ajoute un DX TypeScript excellent. MongoDB pour les docs hétérogènes. Redis pour le cache et l'état éphémère." },
      // answer: 2 → C
      { q: "Comment implémenter un système de cache multi-couche (L1 mémoire + L2 Redis) ?",
        choices: ["Utiliser uniquement Redis pour toutes les couches de cache","Dupliquer toutes les données en mémoire et Redis sans coordination","L1 (in-process Map/node-cache), L2 (Redis) — vérifier L1 → L2 → BDD, écrire dans les deux","Cache L1 dans PostgreSQL, L2 dans MongoDB"],
        answer: 2,
        expl: "L1 (microseconds, limité) : Map ou LRU en mémoire Node.js. L2 (milliseconds, partagé) : Redis. Lecture : L1 miss → L2 miss → BDD → écrire L2 → écrire L1. Invalidation : L2 Pub/Sub pour synchroniser les L1 de chaque instance." },
      // answer: 1 → B
      { q: "Pourquoi éviter SELECT * dans une requête SQL en production ?",
        choices: ["SELECT * est interdit en PostgreSQL 16","Transfert de données inutiles sur le réseau, impossible d'utiliser des index couvrants, couplage fort avec le schéma","SELECT * est plus lent car PostgreSQL ne peut pas l'optimiser","SELECT * ignore les contraintes de sécurité row-level"],
        answer: 1,
        expl: "SELECT col1, col2 : 1) Moins de données transférées. 2) Index couvrant possible (PostgreSQL utilise l'index sans toucher la table). 3) Évite les bugs si colonnes ajoutées. 4) Plus explicite sur les besoins." },
      // answer: 3 → D
      { q: "Quelle stratégie utiliser pour la haute disponibilité Redis en production ?",
        choices: ["Un seul serveur Redis avec AOF activé","Plusieurs clients qui se connectent au même Redis","Backups manuels quotidiens","Redis Sentinel (failover automatique master/replica) ou Redis Cluster (sharding + HA)"],
        answer: 3,
        expl: "Redis Sentinel : monitore le master, promeut automatiquement un replica en cas de panne. Redis Cluster : sharding + réplication intégrés, tolerance aux pannes. Managed (AWS ElastiCache, Upstash) pour éviter l'opérationnel." },
      // answer: 0 → A
      { q: "Comment sécuriser les connexions aux bases de données en production ?",
        choices: ["TLS/SSL pour les connexions, credentials dans des variables d'env ou secrets manager, réseau privé (VPC), rotation des mots de passe","Utiliser uniquement des connexions locales (localhost)","Hasher les mots de passe dans la chaîne de connexion","Désactiver l'authentification dans le réseau interne de confiance"],
        answer: 0,
        expl: "Best practices : SSL/TLS obligatoire (sslmode=require PostgreSQL, tls: true Redis). Secrets dans AWS SSM/Vault, pas dans le code. Réseau privé (VPC), pas d'exposition publique. Least privilege (1 user BDD par app)." },
      // answer: 2 → C
      { q: "Quel est le bon usage de MongoDB Change Streams avec Redis Pub/Sub ?",
        choices: ["Change Streams remplace Redis Pub/Sub dans tous les cas","Ils sont incompatibles et ne peuvent pas coexister","Change Streams écoute les mutations BDD MongoDB → publie dans Redis Pub/Sub → les services Node.js abonnés réagissent","Redis Pub/Sub remplace Change Streams pour les mutations MongoDB"],
        answer: 2,
        expl: "Pattern event bridge : collection.watch() (MongoDB Change Stream) → détecte INSERT/UPDATE → redis.publish('user:updated', data) → services Node.js qui ont fait redis.subscribe('user:updated') réagissent en temps réel." },
      // answer: 3 → D
      { q: "Comment Prisma gère-t-il les migrations en production de façon sécurisée ?",
        choices: ["'prisma migrate dev' en production","'prisma db push' en production pour synchroniser rapidement","'prisma generate' en production pour mettre à jour le client","'prisma migrate deploy' — applique uniquement les migrations non encore appliquées, sans régénération"],
        answer: 3,
        expl: "'migrate deploy' lit les migrations dans prisma/migrations/, compare avec la table _prisma_migrations en BDD, applique seulement les nouvelles. Sécurisé pour CI/CD. 'migrate dev' est pour le développement uniquement." },
      // answer: 1 → B
      { q: "Quelle requête MongoDB est la plus efficace pour récupérer un utilisateur par email ?",
        choices: ["db.users.find({ email: 'alice@ex.com' }) sans index","db.users.findOne({ email: 'alice@ex.com' }) avec un index unique sur email","db.users.aggregate([{ $match: { email: 'alice@ex.com' } }])","db.users.findOne({ email: /alice@ex.com/ }) avec regex"],
        answer: 1,
        expl: "findOne avec index unique : O(log n) via l'index IXSCAN. Sans index : COLLSCAN O(n). La regex /alice/ ne peut pas utiliser pleinement un index B-Tree. Toujours créer un index sur les champs de recherche fréquents." },
      // answer: 0 → A
      { q: "Quel pattern utiliser pour synchroniser PostgreSQL et un cache Redis ?",
        choices: ["Write-through : écrire en BDD ET Redis dans la même transaction applicative, ou utiliser LISTEN/NOTIFY","Laisser le cache expirer naturellement avec un TTL court","Synchronisation batch toutes les heures","Event polling : vérifier la BDD toutes les secondes"],
        answer: 0,
        expl: "Write-through (cohérence forte) : UPDATE BDD → SET Redis atomiquement. Ou LISTEN/NOTIFY PostgreSQL → Node.js écoute → invalide Redis. TTL seul = consistency éventuelle. Le choix dépend de la tolérance aux données stales." },
      // answer: 2 → C
      { q: "Comment déboguer une requête Prisma lente en production ?",
        choices: ["Activer le mode verbose: true dans PrismaClient","Utiliser prisma.$queryRaw pour écrire le SQL manuellement","Activer le query logging Prisma, analyser avec EXPLAIN ANALYZE PostgreSQL, vérifier les index manquants","Réduire le nombre de champs dans select"],
        answer: 2,
        expl: "new PrismaClient({ log: ['query', 'slow'] }) logue les requêtes. Copier le SQL généré dans EXPLAIN ANALYZE. Chercher les SEQSCAN → ajouter un index. Utiliser @@index dans schema.prisma. Vérifier N+1 avec les includes." }
    ]
  }

};
