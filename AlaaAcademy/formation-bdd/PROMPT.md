# PROMPT — Formation Backend & BDD (PostgreSQL · MongoDB · Redis)
## Instruction de génération complète

---

## 0. RÈGLE ABSOLUE — NE JAMAIS IGNORER

> **Avant de générer le moindre fichier, relire entièrement ce PROMPT.**
> Toutes les couleurs, IDs, préfixes, réponses QCM et noms de fichiers sont
> définis ici de façon définitive. Ne pas inventer, ne pas approximer.

---

## 1. Identité de la formation

| Clé | Valeur |
|-----|--------|
| Nom | 🗄️ Formation Backend & BDD |
| Sous-titre | PostgreSQL · MongoDB · Redis |
| Dossier racine | `formation-bdd/` |
| Section portail | Backend & BDD |
| Stack | PostgreSQL 16, MongoDB 7, Redis 7, Prisma 5, Mongoose 8, Node.js 20 |
| Niveau | Intermédiaire → Avancé |
| Durée estimée | ~25h |
| Modules | **10 modules** + projet final |
| QCM | **110 questions** (10 par module + 10 final) |
| Mini-projets | 10 (un par module) |
| Exercices | 10 fichiers `exercices.html` (1 par module, 5 exercices + solutions) |

---

## 2. Couleurs & variables CSS

```css
/* variables à ajouter dans shared.css */
--pg:           #336791;   /* bleu PostgreSQL officiel */
--pg-light:     #5ba3c9;
--pg-dark:      #1e4b6e;
--pg-bg:        rgba(51,103,145,0.08);
--glow-pg:      0 0 24px rgba(51,103,145,0.28);

--mongo:        #47A248;   /* vert MongoDB officiel */
--mongo-light:  #6dc26e;
--mongo-dark:   #2d6e2e;
--mongo-bg:     rgba(71,162,72,0.08);
--glow-mongo:   0 0 24px rgba(71,162,72,0.22);

--redis:        #DC382D;   /* rouge Redis officiel */
--redis-light:  #f06355;
--redis-dark:   #a0231a;
--redis-bg:     rgba(220,56,45,0.08);
--glow-redis:   0 0 24px rgba(220,56,45,0.22);

--prisma:       #5A67D8;   /* violet Prisma */
--prisma-light: #7f8de8;
--prisma-bg:    rgba(90,103,216,0.08);

--node:         #68A063;   /* vert Node.js */
```

### Hero gradient
```css
background: linear-gradient(135deg, #336791 0%, #47A248 45%, #DC382D 100%);
```

### Bouton principal
```css
.btn-bdd { color: var(--pg); background: rgba(51,103,145,0.08); border-color: rgba(51,103,145,0.28); }
.btn-bdd:hover { background: rgba(51,103,145,0.16); border-color: var(--pg); }
```

### Badges
```css
.badge-pg     { background: rgba(51,103,145,0.12);  color: var(--pg); }
.badge-mongo  { background: rgba(71,162,72,0.12);   color: var(--mongo); }
.badge-redis  { background: rgba(220,56,45,0.10);   color: var(--redis); }
.badge-prisma { background: rgba(90,103,216,0.10);  color: var(--prisma); }
```

---

## 3. Structure des fichiers à générer (ordre strict)

```
formation-bdd/
├── PROMPT.md                              ← déjà créé
├── shared.css                             ← step 1
├── shared.js                              ← step 2
├── index.html                             ← step 3
│
├── quiz/
│   ├── data.js                            ← step 4
│   ├── index.html                         ← step 5
│   └── quiz.html                          ← step 6
│
├── 01-postgresql-fondamentaux/
│   ├── cours.html                         ← step 7
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 02-postgresql-avance/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 03-postgresql-nodejs/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 04-mongodb-fondamentaux/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 05-mongodb-avance/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 06-mongoose-nodejs/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 07-redis-fondamentaux/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 08-redis-avance/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 09-prisma-orm/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
├── 10-architecture-performance/
│   ├── cours.html
│   ├── exercices.html
│   └── mini-projet/index.html
│
└── projet-final/
    └── index.html
```

---

## 4. index.html — page d'accueil formation

### Header
```html
<span class="header-title">🗄️ Formation Backend & BDD</span>
```

### Hero
```html
<h1 class="hero-title">🗄️ Formation Backend & BDD</h1>
<p class="hero-sub">PostgreSQL avancé, MongoDB, Redis, Prisma — maîtrisez les bases de données modernes et les patterns d'architecture backend.</p>
```

### Statistiques
| Stat | Valeur |
|------|--------|
| Modules | 10 |
| Mini-projets | 10 |
| Questions QCM | 110 |
| Durée | ~25h |

### LocalStorage key
```js
var STORAGE_KEY = 'formation-bdd-progress';
```

### STORAGE_PREFIX (pour quiz)
```js
var STORAGE_PREFIX = 'bdd-quiz-result-';
```

### Sections de modules

**PostgreSQL (modules 01–03)**
```
01 — 🐘 PostgreSQL Fondamentaux     → 01-postgresql-fondamentaux/cours.html
02 — ⚡ PostgreSQL Avancé           → 02-postgresql-avance/cours.html
03 — 🔌 PostgreSQL & Node.js        → 03-postgresql-nodejs/cours.html
```

**MongoDB (modules 04–06)**
```
04 — 🍃 MongoDB Fondamentaux        → 04-mongodb-fondamentaux/cours.html
05 — 🔍 MongoDB Avancé              → 05-mongodb-avance/cours.html
06 — 🦦 Mongoose & Node.js          → 06-mongoose-nodejs/cours.html
```

**Redis & Architecture (modules 07–10)**
```
07 — 🔴 Redis Fondamentaux          → 07-redis-fondamentaux/cours.html
08 — 🚀 Redis Avancé                → 08-redis-avance/cours.html
09 — 🔷 Prisma ORM                  → 09-prisma-orm/cours.html
10 — 🏗️ Architecture & Performance  → 10-architecture-performance/cours.html
```

---

## 5. Quiz — IDs et données

### Variable globale
```js
var QUIZ_DATA_BDD = { ... };
```

### STORAGE_PREFIX
```js
var STORAGE_PREFIX = 'bdd-quiz-result-';
```

### MODULES_VALIDES
```js
var MODULES_VALIDES = new Set(['BD01','BD02','BD03','BD04','BD05','BD06','BD07','BD08','BD09','BD10','BDFINAL']);
```

### CONFETTI_COLORS
```js
var CONFETTI_COLORS = ['#336791','#5ba3c9','#47A248','#6dc26e','#DC382D','#f06355'];
```

### IDs et emojis des modules
| ID | Emoji | Titre |
|----|-------|-------|
| BD01 | 🐘 | PostgreSQL Fondamentaux |
| BD02 | ⚡ | PostgreSQL Avancé |
| BD03 | 🔌 | PostgreSQL & Node.js |
| BD04 | 🍃 | MongoDB Fondamentaux |
| BD05 | 🔍 | MongoDB Avancé & Agrégations |
| BD06 | 🦦 | Mongoose & Node.js |
| BD07 | 🔴 | Redis Fondamentaux |
| BD08 | 🚀 | Redis Avancé & Patterns |
| BD09 | 🔷 | Prisma ORM |
| BD10 | 🏗️ | Architecture & Performance |
| BDFINAL | 🏆 | QCM Final BDD |

### Couleurs des modules dans data.js
```js
BD01: '#336791'    (PostgreSQL bleu)
BD02: '#1e4b6e'    (PostgreSQL bleu foncé)
BD03: '#5ba3c9'    (PostgreSQL bleu clair)
BD04: '#47A248'    (MongoDB vert)
BD05: '#2d6e2e'    (MongoDB vert foncé)
BD06: '#6dc26e'    (MongoDB vert clair)
BD07: '#DC382D'    (Redis rouge)
BD08: '#a0231a'    (Redis rouge foncé)
BD09: '#5A67D8'    (Prisma violet)
BD10: '#f59e0b'    (ambre — architecture)
BDFINAL: '#f78166' (rouge-orange)
```

---

## 6. Distribution des réponses QCM — RÈGLE CRITIQUE

**JAMAIS toutes les réponses à la même position.**
`answer` = index 0-based de la bonne réponse dans `choices[]`.

### Distribution par module (10 questions chacun)
```
BD01: [2, 0, 3, 1, 2, 0, 3, 1, 0, 2]
BD02: [1, 3, 0, 2, 1, 3, 2, 0, 1, 3]
BD03: [0, 2, 1, 3, 0, 3, 1, 2, 0, 3]
BD04: [3, 1, 0, 2, 3, 0, 2, 1, 3, 0]
BD05: [2, 0, 3, 1, 2, 1, 0, 3, 2, 1]
BD06: [1, 3, 2, 0, 1, 3, 0, 2, 1, 0]
BD07: [0, 2, 3, 1, 0, 2, 3, 0, 1, 2]
BD08: [3, 1, 0, 2, 3, 1, 2, 0, 3, 1]
BD09: [1, 0, 3, 2, 1, 0, 3, 2, 1, 0]
BD10: [2, 3, 1, 0, 2, 3, 0, 1, 2, 3]
BDFINAL: [0, 2, 1, 3, 0, 2, 3, 1, 0, 2]
```

---

## 7. Questions QCM complètes

### BD01 — PostgreSQL Fondamentaux
Answers: [2, 0, 3, 1, 2, 0, 3, 1, 0, 2]

**Q1** (answer: 2 → C)
```
q: "Quel type PostgreSQL stocke un entier sur 4 octets avec auto-incrément ?"
choices: [
  "BIGSERIAL",
  "INT4",
  "SERIAL",
  "AUTOINCREMENT"
]
expl: "SERIAL est un raccourci PostgreSQL pour INTEGER NOT NULL DEFAULT nextval('seq'). BIGSERIAL pour les grands entiers (8 octets). En PostgreSQL 10+, on préfère GENERATED ALWAYS AS IDENTITY."
```

**Q2** (answer: 0 → A)
```
q: "Quelle contrainte garantit l'unicité d'une valeur dans une colonne ?"
choices: [
  "UNIQUE",
  "PRIMARY KEY",
  "NOT NULL",
  "CHECK"
]
expl: "UNIQUE garantit qu'aucune valeur en doublon n'existe dans la colonne. PRIMARY KEY implique UNIQUE + NOT NULL. Une table peut avoir plusieurs contraintes UNIQUE mais une seule PRIMARY KEY."
```

**Q3** (answer: 3 → D)
```
q: "Quelle clause SQL filtre les groupes après un GROUP BY ?"
choices: [
  "WHERE",
  "FILTER",
  "GROUP FILTER",
  "HAVING"
]
expl: "HAVING filtre les résultats d'un GROUP BY (sur des agrégats). WHERE filtre les lignes AVANT le groupement. Ex: SELECT dept, COUNT(*) FROM emp GROUP BY dept HAVING COUNT(*) > 5."
```

**Q4** (answer: 1 → B)
```
q: "Qu'est-ce qu'une transaction ACID dans PostgreSQL ?"
choices: [
  "Une requête qui s'exécute en moins de 10ms",
  "Un ensemble d'opérations Atomiques, Cohérentes, Isolées, Durables",
  "Une contrainte d'intégrité référentielle",
  "Un type de jointure optimisée"
]
expl: "ACID : Atomicité (tout ou rien), Cohérence (état valide avant/après), Isolation (transactions concurrentes s'ignorent), Durabilité (commit persistent même après crash). BEGIN / COMMIT / ROLLBACK."
```

**Q5** (answer: 2 → C)
```
q: "Quelle jointure retourne toutes les lignes de la table gauche même sans correspondance ?"
choices: [
  "INNER JOIN",
  "RIGHT JOIN",
  "LEFT JOIN",
  "CROSS JOIN"
]
expl: "LEFT JOIN (ou LEFT OUTER JOIN) retourne toutes les lignes de la table gauche + les lignes correspondantes de la table droite. Si pas de correspondance, NULL pour les colonnes droites."
```

**Q6** (answer: 0 → A)
```
q: "Quel type PostgreSQL stocke une adresse IP (IPv4 ou IPv6) ?"
choices: [
  "INET",
  "TEXT",
  "VARCHAR(45)",
  "CIDR"
]
expl: "INET stocke des adresses IPv4 et IPv6 avec validation. CIDR stocke des blocs réseau (ex: 192.168.0.0/24). PostgreSQL offre des opérateurs réseau (<< pour 'est contenu dans', >> etc.)."
```

**Q7** (answer: 3 → D)
```
q: "Que fait ON DELETE CASCADE sur une clé étrangère ?"
choices: [
  "Empêche la suppression si des enfants existent",
  "Met les enfants à NULL lors de la suppression du parent",
  "Supprime d'abord les enfants puis le parent dans une transaction",
  "Supprime automatiquement les lignes enfants quand le parent est supprimé"
]
expl: "ON DELETE CASCADE propage automatiquement la suppression aux lignes référençantes. ON DELETE RESTRICT (défaut) bloque. ON DELETE SET NULL met la FK à NULL. ON DELETE SET DEFAULT met la valeur par défaut."
```

**Q8** (answer: 1 → B)
```
q: "Quelle commande PostgreSQL liste toutes les tables d'une base ?"
choices: [
  "SHOW TABLES;",
  "\\dt dans psql",
  "SELECT * FROM tables;",
  "LIST TABLES;"
]
expl: "Dans psql : \\dt liste les tables, \\d table_name décrit la structure, \\di liste les index, \\dv les vues, \\dn les schémas. Ou : SELECT tablename FROM pg_tables WHERE schemaname='public'."
```

**Q9** (answer: 0 → A)
```
q: "Qu'est-ce qu'un INDEX B-Tree dans PostgreSQL ?"
choices: [
  "Une structure arborescente équilibrée accélérant les requêtes =, <, >, BETWEEN, LIKE 'prefix%'",
  "Un index qui stocke les données en ordre inverse",
  "Un type d'index réservé aux colonnes JSONB",
  "Un index partiel pour les valeurs NULL uniquement"
]
expl: "B-Tree (défaut) convient pour les comparaisons d'égalité et de plage. GIN pour full-text et JSONB. GiST pour géométrie. BRIN pour les très grandes tables avec données ordonnées."
```

**Q10** (answer: 2 → C)
```
q: "Comment créer un index partiel sur les emails des utilisateurs actifs ?"
choices: [
  "CREATE INDEX idx ON users(email) FILTER active = true",
  "CREATE PARTIAL INDEX idx ON users(email) WHERE active",
  "CREATE INDEX idx ON users(email) WHERE active = true",
  "CREATE INDEX PARTIAL idx ON users WHERE active ON (email)"
]
expl: "CREATE INDEX idx ON users(email) WHERE active = true crée un index partiel — seules les lignes où active=true sont indexées. Plus petit, plus rapide, moins de maintenance que l'index complet."
```

---

### BD02 — PostgreSQL Avancé
Answers: [1, 3, 0, 2, 1, 3, 2, 0, 1, 3]

**Q1** (answer: 1 → B)
```
q: "Comment accéder à une clé dans une colonne JSONB PostgreSQL ?"
choices: [
  "data.key",
  "data->'key' (texte) ou data->>'key' (valeur)",
  "JSON_EXTRACT(data, 'key')",
  "data['key']"
]
expl: "-> retourne du JSON (avec guillemets), ->> retourne du texte. Pour imbriqué : data->'user'->>'email'. Pour tableau : data->0. Opérateurs JSONB : @> (contient), <@ (contenu dans), ? (clé existe)."
```

**Q2** (answer: 3 → D)
```
q: "Quelle fonction PostgreSQL effectue une recherche full-text en français ?"
choices: [
  "FULLTEXT(content, 'terme', 'french')",
  "SEARCH(content, 'terme') LANGUAGE french",
  "content LIKE '%terme%'",
  "to_tsvector('french', content) @@ to_tsquery('french', 'terme')"
]
expl: "PostgreSQL full-text : to_tsvector() convertit le texte en vecteur de lexèmes. to_tsquery() crée la requête. @@ est l'opérateur de correspondance. Indexable avec GIN : CREATE INDEX ON articles USING GIN(to_tsvector('french', content))."
```

**Q3** (answer: 0 → A)
```
q: "Qu'est-ce qu'une CTE (Common Table Expression) en SQL ?"
choices: [
  "Une sous-requête nommée définie avec WITH, utilisable dans la requête principale",
  "Un type de contrainte d'intégrité",
  "Un index composite sur plusieurs colonnes",
  "Une procédure stockée réutilisable"
]
expl: "WITH ma_cte AS (SELECT ...) SELECT * FROM ma_cte. Les CTEs rendent les requêtes complexes lisibles. WITH RECURSIVE permet des hiérarchies (arborescences). Matérialisées par défaut en PG 12+."
```

**Q4** (answer: 2 → C)
```
q: "À quoi sert une Window Function en PostgreSQL ?"
choices: [
  "Filtrer les lignes d'une fenêtre temporelle",
  "Partitionner physiquement la table",
  "Effectuer des calculs sur un ensemble de lignes liées à la ligne courante (OVER, PARTITION BY)",
  "Créer une vue matérialisée glissante"
]
expl: "Window functions (ROW_NUMBER, RANK, LAG, LEAD, SUM OVER...) calculent sur une 'fenêtre' sans grouper. Ex: SELECT name, salary, AVG(salary) OVER (PARTITION BY dept) FROM employees."
```

**Q5** (answer: 1 → B)
```
q: "Comment créer un index GIN sur une colonne JSONB pour recherche rapide ?"
choices: [
  "CREATE GIN INDEX ON table(col)",
  "CREATE INDEX idx ON table USING GIN(col)",
  "CREATE INDEX idx ON table(col) TYPE GIN",
  "ALTER TABLE table ADD GIN INDEX(col)"
]
expl: "CREATE INDEX idx ON articles USING GIN(metadata) crée un index GIN sur une colonne JSONB. Accélère les opérateurs @>, ?, ?&, ?|. Pour full-text: USING GIN(to_tsvector('french', content))."
```

**Q6** (answer: 3 → D)
```
q: "Quelle est la différence entre une VUE et une VUE MATÉRIALISÉE ?"
choices: [
  "Les vues matérialisées sont en lecture seule, les vues normales acceptent INSERT",
  "Les vues matérialisées ne supportent pas les jointures",
  "Il n'y a aucune différence de performance",
  "Une vue matérialisée stocke physiquement les résultats (mis à jour via REFRESH MATERIALIZED VIEW)"
]
expl: "Vue normale : recalculée à chaque requête. Vue matérialisée : résultats stockés sur disque, à rafraîchir explicitement. Avantage : très rapide. Inconvénient : données potentiellement stales."
```

**Q7** (answer: 2 → C)
```
q: "Comment créer un trigger qui s'exécute avant chaque UPDATE ?"
choices: [
  "ON UPDATE TRIGGER function_name()",
  "TRIGGER BEFORE UPDATE EXECUTE function_name",
  "CREATE TRIGGER t BEFORE UPDATE ON table FOR EACH ROW EXECUTE FUNCTION f()",
  "CREATE TRIGGER t ON UPDATE BEFORE TABLE FOR EACH ROW EXECUTE f()"
]
expl: "Syntaxe PostgreSQL : CREATE TRIGGER nom BEFORE|AFTER INSERT|UPDATE|DELETE ON table FOR EACH ROW|STATEMENT EXECUTE FUNCTION ma_fonction(). La fonction doit retourner TRIGGER."
```

**Q8** (answer: 0 → A)
```
q: "Qu'est-ce que le partitionnement de table PostgreSQL ?"
choices: [
  "Diviser une grande table en sous-tables physiques (par plage, liste ou hash) pour de meilleures performances",
  "Créer des vues différentes selon les utilisateurs",
  "Répliquer la table sur plusieurs serveurs",
  "Compresser les données d'une table volumineuse"
]
expl: "PARTITION BY RANGE/LIST/HASH divise une table en partitions physiques. PostgreSQL route les requêtes vers la bonne partition automatiquement (partition pruning). Idéal pour les timeseries (par mois/an)."
```

**Q9** (answer: 1 → B)
```
q: "Que retourne EXPLAIN ANALYZE dans PostgreSQL ?"
choices: [
  "La syntaxe SQL optimisée",
  "Le plan d'exécution réel avec temps mesurés et statistiques",
  "La liste des index utilisés par la requête",
  "Les statistiques de la table (nombre de lignes, taille)"
]
expl: "EXPLAIN ANALYZE exécute réellement la requête et affiche : plan d'exécution, coût estimé vs réel, nombre de lignes, temps d'exécution. Utile pour identifier les Seq Scans coûteux et optimiser."
```

**Q10** (answer: 3 → D)
```
q: "Quel type PostgreSQL stocke un tableau de valeurs ?"
choices: [
  "COLLECTION",
  "SET",
  "MULTI",
  "INTEGER[] ou TEXT[] (syntaxe tableau)"
]
expl: "PostgreSQL supporte les types tableau nativement : INTEGER[], TEXT[], JSONB[]. Opérateurs : = ANY(arr), @> (contient), unnest() pour dépiler. CREATE TABLE t (tags TEXT[], scores INT[])."
```

---

### BD03 — PostgreSQL & Node.js
Answers: [0, 2, 1, 3, 0, 3, 1, 2, 0, 3]

**Q1** (answer: 0 → A)
```
q: "Quel package Node.js natif se connecte à PostgreSQL ?"
choices: [
  "pg (node-postgres)",
  "postgres-js",
  "pg-native",
  "node-pg"
]
expl: "'pg' (npm install pg) est le client PostgreSQL officiel pour Node.js. Il expose Client pour les connexions simples et Pool pour le pooling. Alternative moderne : 'postgres' (Slonik, postgres.js)."
```

**Q2** (answer: 2 → C)
```
q: "Pourquoi utiliser un Pool de connexions plutôt qu'une connexion unique ?"
choices: [
  "Le pool est plus simple à configurer",
  "Une seule connexion est suffisante pour la production",
  "Réutiliser les connexions TCP existantes évite la latence d'établissement et gère la concurrence",
  "PostgreSQL n'accepte qu'une connexion à la fois"
]
expl: "Établir une connexion TCP+TLS+auth coûte ~50ms. Un Pool (défaut: 10 connexions) les réutilise. Chaque requête prend une connexion libre, l'exécute, la rend au pool. Évite de saturer PostgreSQL (max_connections)."
```

**Q3** (answer: 1 → B)
```
q: "Comment éviter les injections SQL avec le client 'pg' Node.js ?"
choices: [
  "Échapper manuellement les apostrophes : str.replace(/'/g, \"''\")",
  "Utiliser des requêtes paramétrées : client.query('SELECT * FROM users WHERE id = $1', [id])",
  "Utiliser UPPER() sur toutes les entrées utilisateur",
  "Valider les entrées avec une regex"
]
expl: "Les paramètres $1, $2... (ou ? en mysql) sont envoyés séparément du SQL. Le driver les sécurise. JAMAIS de template string avec des données utilisateur : 'SELECT * FROM users WHERE id = ' + id."
```

**Q4** (answer: 3 → D)
```
q: "Comment exécuter une transaction avec rollback automatique en Node.js/pg ?"
choices: [
  "pool.query('BEGIN'); try { ... pool.query('COMMIT'); } catch { }",
  "pool.transaction(async (client) => { ... })",
  "client.startTransaction(async () => { ... })",
  "Acquérir client du pool, BEGIN, try { COMMIT } catch { ROLLBACK } finally { client.release() }"
]
expl: "Pattern correct : const client = await pool.connect(); try { await client.query('BEGIN'); ... await client.query('COMMIT'); } catch(e) { await client.query('ROLLBACK'); throw e; } finally { client.release(); }"
```

**Q5** (answer: 0 → A)
```
q: "Qu'est-ce qu'une 'prepared statement' dans pg Node.js ?"
choices: [
  "Une requête SQL compilée et mise en cache côté serveur, réutilisable avec différents paramètres",
  "Une requête exécutée dans une transaction préparée",
  "Un objet JSON décrivant la structure de la requête",
  "Une requête pré-validée par class-validator"
]
expl: "{ name: 'fetch-user', text: 'SELECT * FROM users WHERE id = $1', values: [id] } — pg met en cache le plan d'exécution. Utile pour les requêtes répétées (gain de performance sur le parsing SQL)."
```

**Q6** (answer: 3 → D)
```
q: "Comment écouter des notifications PostgreSQL LISTEN/NOTIFY en Node.js ?"
choices: [
  "pool.on('notify', callback)",
  "client.subscribe('channel', callback)",
  "pg.createNotificationListener('channel')",
  "client.query('LISTEN channel') puis client.on('notification', handler)"
]
expl: "LISTEN/NOTIFY est le pub/sub natif PostgreSQL. client.query('LISTEN mon_canal') puis client.on('notification', msg => console.log(msg.payload)). Envoyer : NOTIFY mon_canal, 'payload'."
```

**Q7** (answer: 1 → B)
```
q: "Quel outil Node.js permet des migrations SQL versionnées pour PostgreSQL ?"
choices: [
  "pg-migrate-tool",
  "node-pg-migrate ou Flyway",
  "postgres-migrations",
  "pg-schema-version"
]
expl: "node-pg-migrate, Flyway, Liquibase, ou Knex.js migrations gèrent les migrations versionnées. Chaque migration a un timestamp + nom. Un tableau interne (migrations) trace ce qui a été appliqué."
```

**Q8** (answer: 2 → C)
```
q: "Comment streamer de grands volumes de données PostgreSQL sans saturer la mémoire ?"
choices: [
  "pool.query('SELECT ...').pipe(res)",
  "pg.streamQuery(query, { batchSize: 100 })",
  "client.query(new Cursor('SELECT ...')) puis cursor.read(100, callback)",
  "pool.readStream('SELECT ...').on('data', handler)"
]
expl: "pg-cursor ou pg-query-stream permettent de lire par lots. cursor.read(100, callback) retourne 100 lignes, réappeler pour la suite. Évite de charger un million de lignes en mémoire."
```

**Q9** (answer: 0 → A)
```
q: "Quelle est la valeur par défaut du pool.max dans le package 'pg' ?"
choices: [
  "10 connexions maximum",
  "5 connexions maximum",
  "100 connexions maximum",
  "Illimité (géré par PostgreSQL)"
]
expl: "pg.Pool défaut : { max: 10, idleTimeoutMillis: 30000, connectionTimeoutMillis: 2000 }. Adapter selon PostgreSQL max_connections (défaut 100) et le nombre de workers Node.js (PM2 cluster)."
```

**Q10** (answer: 3 → D)
```
q: "Comment upsert (INSERT ou UPDATE) avec pg Node.js en PostgreSQL ?"
choices: [
  "client.query('UPSERT INTO ...')",
  "client.query('MERGE INTO ...')",
  "client.query('INSERT OR UPDATE INTO ...')",
  "client.query('INSERT INTO ... ON CONFLICT (col) DO UPDATE SET ...')"
]
expl: "INSERT INTO users (email, name) VALUES ($1, $2) ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, updated_at = NOW() — syntaxe PostgreSQL pour l'upsert. EXCLUDED référence les valeurs tentées."
```

---

### BD04 — MongoDB Fondamentaux
Answers: [3, 1, 0, 2, 3, 0, 2, 1, 3, 0]

**Q1** (answer: 3 → D)
```
q: "Quelle est l'unité de base de stockage dans MongoDB ?"
choices: [
  "Une ligne (row)",
  "Un tuple",
  "Un enregistrement (record)",
  "Un document BSON"
]
expl: "MongoDB stocke des documents BSON (Binary JSON). Un document est un objet JSON avec un _id unique. Les documents sont regroupés dans des collections (équivalent des tables). Pas de schéma fixe par défaut."
```

**Q2** (answer: 1 → B)
```
q: "Quelle méthode MongoDB insère plusieurs documents à la fois ?"
choices: [
  "db.collection.insert([doc1, doc2])",
  "db.collection.insertMany([doc1, doc2])",
  "db.collection.bulkInsert([doc1, doc2])",
  "db.collection.addMany([doc1, doc2])"
]
expl: "insertMany([...]) insère un tableau de documents. insertOne({...}) pour un seul. Les deux retournent un résultat avec insertedId(s). Options : ordered: false pour continuer malgré les erreurs."
```

**Q3** (answer: 0 → A)
```
q: "Comment trouver tous les utilisateurs avec l'âge supérieur à 18 en MongoDB ?"
choices: [
  "db.users.find({ age: { $gt: 18 } })",
  "db.users.find({ age > 18 })",
  "db.users.where({ age: '> 18' })",
  "db.users.filter({ age: { greater: 18 } })"
]
expl: "MongoDB utilise des opérateurs de comparaison : $gt (>), $gte (>=), $lt (<), $lte (<=), $eq (=), $ne (!=), $in ([a,b,c]), $nin. Ex: { age: { $gte: 18, $lte: 65 } }."
```

**Q4** (answer: 2 → C)
```
q: "Qu'est-ce que l'ObjectId dans MongoDB ?"
choices: [
  "Un UUID v4 généré par l'application",
  "Un entier auto-incrémenté",
  "Un identifiant unique BSON de 12 octets encodant timestamp + machine + process + compteur",
  "Un hash SHA256 du document"
]
expl: "ObjectId (12 bytes) : 4 bytes timestamp + 5 bytes machine/process + 3 bytes compteur. Génération côté client (driver). Tri par _id ≈ tri par date d'insertion. new ObjectId().getTimestamp() retourne la date."
```

**Q5** (answer: 3 → D)
```
q: "Quel opérateur MongoDB met à jour un champ sans remplacer tout le document ?"
choices: [
  "$replace",
  "$modify",
  "$change",
  "$set"
]
expl: "$set met à jour uniquement les champs spécifiés. Sans $set, updateOne remplace tout le document. Autres opérateurs : $unset (supprimer), $inc (incrémenter), $push (ajouter à un tableau), $pull (retirer)."
```

**Q6** (answer: 0 → A)
```
q: "Comment créer un index unique sur le champ 'email' dans MongoDB ?"
choices: [
  "db.users.createIndex({ email: 1 }, { unique: true })",
  "db.users.addIndex({ email: 'unique' })",
  "db.users.ensureIndex({ email: 1, type: 'unique' })",
  "CREATE UNIQUE INDEX ON users(email)"
]
expl: "createIndex({ email: 1 }, { unique: true }) crée un index unique ascendant. { email: -1 } pour descendant. { email: 1 }, { sparse: true } pour ignorer les documents sans email. TTL index : { expireAfterSeconds: 3600 }."
```

**Q7** (answer: 2 → C)
```
q: "Qu'est-ce que le schéma flexible de MongoDB signifie concrètement ?"
choices: [
  "Tous les documents d'une collection doivent avoir exactement les mêmes champs",
  "MongoDB ne peut pas stocker des données structurées",
  "Des documents d'une même collection peuvent avoir des structures différentes (champs variables)",
  "MongoDB ignore toute tentative de validation"
]
expl: "MongoDB n'impose pas de schéma fixe : doc1 peut avoir { name, email }, doc2 { name, phone, address }. Validation optionnelle via JSON Schema ($jsonSchema). Utile pour les données hétérogènes ou évolutives."
```

**Q8** (answer: 1 → B)
```
q: "Comment supprimer tous les documents d'une collection qui correspondent à un filtre ?"
choices: [
  "db.collection.removeMany({ ... })",
  "db.collection.deleteMany({ status: 'inactive' })",
  "db.collection.drop({ status: 'inactive' })",
  "db.collection.purge({ ... })"
]
expl: "deleteMany({ filtre }) supprime tous les documents correspondants. deleteOne() supprime le premier trouvé. drop() supprime TOUTE la collection. findOneAndDelete() supprime et retourne le document."
```

**Q9** (answer: 3 → D)
```
q: "Comment paginer les résultats dans MongoDB ?"
choices: [
  "db.collection.find().page(2, 10)",
  "db.collection.find({ page: 2, limit: 10 })",
  "db.collection.find().range(10, 20)",
  "db.collection.find().skip(10).limit(10)"
]
expl: "skip(n).limit(m) implémente la pagination offset. Problème de performance pour les grandes pages (skip scan tout). Préférer la pagination par curseur : find({ _id: { $gt: lastId } }).limit(10) — constant O(1)."
```

**Q10** (answer: 0 → A)
```
q: "Quel type de relation MongoDB utilise les références vs l'embedding ?"
choices: [
  "Embedding : documents imbriqués (array/objet) dans le document parent ; Références : stocker l'_id d'un autre document",
  "Embedding : stocker l'_id ; Références : dupliquer les données",
  "MongoDB n'a pas de concepts de relations",
  "Embedding est pour les 1-N, Références uniquement pour N-N"
]
expl: "Embedding (denormalization) : { user: { name, email, address: {...} } } — une seule lecture. Références : { authorId: ObjectId } + lookup séparé. Règle : si les données sont lues ensemble → embed. Si indépendantes → référence."
```

---

### BD05 — MongoDB Avancé & Agrégations
Answers: [2, 0, 3, 1, 2, 1, 0, 3, 2, 1]

**Q1** (answer: 2 → C)
```
q: "Qu'est-ce que le pipeline d'agrégation MongoDB ?"
choices: [
  "Un système de réplication des données",
  "Une API REST pour interroger MongoDB",
  "Une séquence de stages ($match, $group, $project...) qui transforment les documents",
  "Un outil de migration de données"
]
expl: "db.col.aggregate([{ $match: {...} }, { $group: {...} }, { $sort: {...} }]) — chaque stage transforme le flux de documents. Les stages s'enchaînent, la sortie d'un stage alimente le suivant."
```

**Q2** (answer: 0 → A)
```
q: "Que fait le stage $lookup dans un pipeline d'agrégation ?"
choices: [
  "Effectue une jointure avec une autre collection (équivalent LEFT JOIN SQL)",
  "Cherche des documents par texte",
  "Vérifie l'existence d'un index",
  "Filtre les documents par valeur de champ"
]
expl: "$lookup: { from: 'orders', localField: '_id', foreignField: 'userId', as: 'orders' } joint la collection 'orders'. MongoDB 5+ : $lookup avec pipeline pour des jointures complexes."
```

**Q3** (answer: 3 → D)
```
q: "Quel stage MongoDB calcule le total des ventes par catégorie ?"
choices: [
  "{ $calculate: { _id: '$category', total: { $sum: '$price' } } }",
  "{ $aggregate: { _id: '$category', sum: '$price' } }",
  "{ $reduce: { _id: '$category', total: '$price' } }",
  "{ $group: { _id: '$category', total: { $sum: '$price' } } }"
]
expl: "$group est le stage d'agrégation. _id définit le groupement. $sum, $avg, $min, $max, $count, $push (tableau), $addToSet (ensemble). Ex: { $group: { _id: '$status', count: { $sum: 1 } } }."
```

**Q4** (answer: 1 → B)
```
q: "Comment créer un index sur un champ de tableau dans MongoDB ?"
choices: [
  "db.col.createIndex({ 'tags': 'multikey' })",
  "db.col.createIndex({ tags: 1 }) — MongoDB crée automatiquement un index multikey",
  "db.col.createMultikeyIndex({ tags: 1 })",
  "db.col.createIndex({ tags: { type: 'array' } })"
]
expl: "MongoDB crée automatiquement un index multikey quand le champ est un tableau. Un index sur tags: 1 indexe chaque élément du tableau individuellement. find({ tags: 'javascript' }) utilisera cet index."
```

**Q5** (answer: 2 → C)
```
q: "Que fait le stage $unwind dans un pipeline ?"
choices: [
  "Supprime les champs null du document",
  "Trie les éléments d'un tableau dans le document",
  "Décompose un tableau en plusieurs documents (un par élément)",
  "Fusionne plusieurs collections en une"
]
expl: "{ $unwind: '$tags' } transforme { name: 'A', tags: ['x','y'] } en deux documents : { name: 'A', tags: 'x' } et { name: 'A', tags: 'y' }. Utile avant $group sur des éléments de tableau."
```

**Q6** (answer: 1 → B)
```
q: "Comment créer un index full-text dans MongoDB ?"
choices: [
  "db.articles.createIndex({ content: 'fulltext' })",
  "db.articles.createIndex({ content: 'text', title: 'text' })",
  "db.articles.createTextIndex({ content: 1 })",
  "db.articles.createIndex({ content: { $text: true } })"
]
expl: "createIndex({ content: 'text', title: 'text' }) crée un index texte sur plusieurs champs. Recherche : { $text: { $search: 'terme' } }. Score de pertinence : { score: { $meta: 'textScore' } }."
```

**Q7** (answer: 0 → A)
```
q: "Qu'est-ce qu'une transaction multi-document dans MongoDB ?"
choices: [
  "Opérations ACID sur plusieurs documents/collections garantissant atomicité et isolation (depuis MongoDB 4.0)",
  "Un batch d'insertions optimisées",
  "Un mécanisme de réplication synchrone",
  "Un type de pipeline d'agrégation"
]
expl: "Depuis MongoDB 4.0 (replica set) et 4.2 (sharded), les transactions ACID multi-documents sont supportées. session.startTransaction() → operations → session.commitTransaction() / abortTransaction()."
```

**Q8** (answer: 3 → D)
```
q: "Comment exécuter une mise à jour conditionnelle 'si non existant, créer' dans MongoDB ?"
choices: [
  "db.col.updateOne(filter, update, { createIfNotFound: true })",
  "db.col.insertOrUpdate(filter, update)",
  "db.col.findOrCreate(filter, update)",
  "db.col.updateOne(filter, update, { upsert: true })"
]
expl: "{ upsert: true } dans updateOne/updateMany : si aucun document ne correspond, il en crée un nouveau avec le filtre + les opérateurs $set. Retourne upsertedId si création."
```

**Q9** (answer: 2 → C)
```
q: "Qu'est-ce que Change Streams dans MongoDB ?"
choices: [
  "Un outil de migration de collections",
  "Un mécanisme de compression des données",
  "Une API qui permet d'écouter les changements en temps réel sur une collection",
  "Un type de pipeline d'agrégation incrémental"
]
expl: "collection.watch() retourne un Change Stream : cursor qui émet des événements (insert, update, delete, replace) en temps réel via le oplog. Utile pour la sync temps réel, notifications, cache invalidation."
```

**Q10** (answer: 1 → B)
```
q: "Comment optimiser une requête MongoDB qui fait un COLLSCAN (scan complet) ?"
choices: [
  "Augmenter le RAM du serveur MongoDB",
  "Créer un index sur les champs utilisés dans le filtre et analyser avec explain('executionStats')",
  "Diviser la collection en plusieurs petites collections",
  "Utiliser $limit: 1000 sur toutes les requêtes"
]
expl: "db.col.find(query).explain('executionStats') révèle COLLSCAN vs IXSCAN. Solution : créer un index sur les champs du filtre. Index composites pour les requêtes multi-champs (ordre matière : égalité, tri, plage)."
```

---

### BD06 — Mongoose & Node.js
Answers: [1, 3, 2, 0, 1, 3, 0, 2, 1, 0]

**Q1** (answer: 1 → B)
```
q: "Qu'est-ce que Mongoose apporte par rapport au driver MongoDB natif ?"
choices: [
  "De meilleures performances de requête",
  "Un système de schéma, validation, middleware hooks, virtuals et population",
  "Un ORM SQL pour MongoDB",
  "Un gestionnaire de connexion automatique"
]
expl: "Mongoose ajoute : Schema (structure + types + validation), Model (API CRUD), middleware (pre/post hooks), virtuals (champs calculés), populate (join), discriminators. Le driver natif est plus bas niveau mais plus flexible."
```

**Q2** (answer: 3 → D)
```
q: "Comment définir une relation entre deux modèles Mongoose (User → Posts) ?"
choices: [
  "posts: [PostSchema] dans UserSchema",
  "posts: [{ type: Post }] dans UserSchema",
  "UserSchema.hasMany(Post)",
  "posts: [{ type: Schema.Types.ObjectId, ref: 'Post' }] dans UserSchema"
]
expl: "{ type: Schema.Types.ObjectId, ref: 'Post' } stocke la référence. User.find().populate('posts') résout automatiquement les ObjectIds en documents Post. populate({ path, select, match, options })."
```

**Q3** (answer: 2 → C)
```
q: "Comment exécuter du code avant chaque sauvegarde avec Mongoose ?"
choices: [
  "UserSchema.on('save', async function() { ... })",
  "UserSchema.hook('preSave', async function() { ... })",
  "UserSchema.pre('save', async function() { this.updatedAt = new Date(); })",
  "UserSchema.beforeSave(async function() { ... })"
]
expl: "UserSchema.pre('save', function(next) { ... next() }) ou async function(). 'this' est le document. Utilisé pour hasher les mots de passe, générer des slugs. Exists aussi : pre('validate'), post('save'), pre('remove')."
```

**Q4** (answer: 0 → A)
```
q: "Qu'est-ce qu'un 'virtual' Mongoose ?"
choices: [
  "Un champ calculé non persisté en BDD, défini sur le schéma",
  "Une collection temporaire en mémoire",
  "Un index virtuel pour accélérer les requêtes",
  "Un alias pour un champ existant"
]
expl: "UserSchema.virtual('fullName').get(function() { return this.firstName + ' ' + this.lastName }). Les virtuals ne sont pas persistés. Utile pour les champs dérivés. toJSON({ virtuals: true }) pour les inclure."
```

**Q5** (answer: 1 → B)
```
q: "Comment valider qu'un champ 'email' est unique dans un schéma Mongoose ?"
choices: [
  "{ type: String, validate: { unique: true } }",
  "{ type: String, unique: true } — crée un index unique MongoDB",
  "{ type: String, required: true, distinct: true }",
  "UserSchema.addUniqueConstraint('email')"
]
expl: "{ unique: true } dans le schéma crée un index unique MongoDB. Ce n'est PAS une validation Mongoose — c'est un index BDD. Pour avoir un message d'erreur propre, utiliser mongoose-unique-validator ou gérer l'erreur code 11000."
```

**Q6** (answer: 3 → D)
```
q: "Quel est le rôle de mongoose.connect() ?"
choices: [
  "Créer une nouvelle collection",
  "Définir le schéma de connexion",
  "Tester si MongoDB est accessible",
  "Établir la connexion à MongoDB et gérer les reconnexions automatiques"
]
expl: "mongoose.connect('mongodb://localhost:27017/mydb') établit la connexion avec gestion automatique de reconnexion. Événements : connection, error, disconnected. mongoose.connection.on('connected', () => console.log('ok'))."
```

**Q7** (answer: 0 → A)
```
q: "Comment utiliser une requête chaînable Mongoose pour filtrer et paginer ?"
choices: [
  "User.find({ active: true }).select('name email').sort('-createdAt').skip(0).limit(10).lean()",
  "User.query({ active: true }).fields('name email').paginate(1, 10)",
  "User.where({ active: true }).project('name email').page(1, 10)",
  "User.filter(u => u.active).slice(0, 10)"
]
expl: ".find() retourne un Query chaînable. .select() choisit les champs. .sort('-date') tri descendant. .skip(n).limit(m) pagination. .lean() retourne des plain objects (plus rapide, pas de méthodes Mongoose)."
```

**Q8** (answer: 2 → C)
```
q: "Qu'est-ce qu'un discriminateur Mongoose ?"
choices: [
  "Un filtre qui exclut certains documents du résultat",
  "Un validateur personnalisé pour les champs",
  "Un mécanisme pour stocker différents sous-types de documents dans une même collection avec un champ type discriminant",
  "Un index sur un champ de type enum"
]
expl: "Base.discriminator('Cat', CatSchema) permet à Cat et Dog d'avoir des schémas différents dans la collection 'animals'. Un champ __t (par défaut) distingue les types. Utile pour l'héritage de schéma."
```

**Q9** (answer: 1 → B)
```
q: "Comment gérer les erreurs de validation Mongoose ?"
choices: [
  "try { await doc.save() } catch(e) { if (e.name === 'DatabaseError') ... }",
  "try { await doc.save() } catch(e) { if (e.name === 'ValidationError') e.errors contient les détails }",
  "doc.validate().then(...).catch(...)",
  "mongoose.on('validationError', handler)"
]
expl: "ValidationError a une propriété errors : { field: { message, kind, value } }. On peut aussi appeler doc.validate() séparément. Erreur duplicate key (index unique) : error.code === 11000."
```

**Q10** (answer: 0 → A)
```
q: "Qu'est-ce que .lean() dans Mongoose et quand l'utiliser ?"
choices: [
  "Retourne des plain JS objects au lieu d'instances Mongoose — lecture seule, plus rapide",
  "Active le lazy loading des références populate",
  "Compresse les documents avant de les retourner",
  "Exclut les champs null du résultat"
]
expl: ".lean() retourne des POJO (Plain Old JavaScript Objects) sans les méthodes Mongoose (save, validate...). 2-5x plus rapide pour les opérations lecture seule. Ne pas utiliser si on doit modifier et sauvegarder."
```

---

### BD07 — Redis Fondamentaux
Answers: [0, 2, 3, 1, 0, 2, 3, 0, 1, 2]

**Q1** (answer: 0 → A)
```
q: "Qu'est-ce que Redis fondamentalement ?"
choices: [
  "Une base de données clé-valeur en mémoire, avec persistance optionnelle et structures de données avancées",
  "Une base de données relationnelle NoSQL",
  "Un message broker exclusivement (comme Kafka)",
  "Un cache HTTP uniquement"
]
expl: "Redis (Remote Dictionary Server) est une base clé-valeur in-memory. Structures : String, List, Set, Sorted Set, Hash, Stream. Persistance : RDB (snapshots) ou AOF (log). Sub-ms latency."
```

**Q2** (answer: 2 → C)
```
q: "Quelle commande Redis définit une clé avec expiration automatique ?"
choices: [
  "SET key value TTL 3600",
  "SET key value TIMEOUT 3600",
  "SET key value EX 3600",
  "SETEX key value 3600"
]
expl: "SET key value EX 3600 (expire en secondes) ou SET key value PX 3600000 (millisecondes). SETEX key 3600 value est l'ancienne syntaxe. PERSIST key supprime l'expiration. TTL key retourne le temps restant."
```

**Q3** (answer: 3 → D)
```
q: "Quelle structure Redis est idéale pour stocker un objet avec plusieurs champs (ex: profil user) ?"
choices: [
  "String avec JSON sérialisé",
  "List avec les champs en éléments",
  "Set avec les paires clé:valeur",
  "Hash — HSET user:1 name 'Alice' email 'alice@ex.com' age 30"
]
expl: "Hash stocke des champs nommés : HSET key field value. HGET key field. HGETALL key. HMSET pour plusieurs. Avantage sur JSON String : mise à jour d'un seul champ sans réécrire tout l'objet."
```

**Q4** (answer: 1 → B)
```
q: "Comment implémenter une file d'attente FIFO avec Redis ?"
choices: [
  "SADD queue item / SPOP queue",
  "LPUSH queue item / RPOP queue (ou RPUSH / LPOP)",
  "ZADD queue score item / ZPOPMIN queue",
  "SET queue:head item / GET queue:head"
]
expl: "List Redis : RPUSH ajoute à droite (tail), LPOP retire à gauche (head) = FIFO. BLPOP (blocking pop) attend qu'un item soit disponible. Utilisé par BullMQ, Resque pour les job queues."
```

**Q5** (answer: 0 → A)
```
q: "Que fait la commande Redis INCR ?"
choices: [
  "Incrémente atomiquement un compteur entier de 1",
  "Incrémente un float",
  "Ajoute un élément à une liste",
  "Augmente le TTL d'une clé"
]
expl: "INCR key (équivalent de GET + 1 + SET atomique). INCRBY key 5. DECR key. INCRBYFLOAT key 1.5. Utilisé pour : compteurs de vues, rate limiting, séquences d'ID. Atomique = thread-safe."
```

**Q6** (answer: 2 → C)
```
q: "Quel type Redis stocke des membres uniques avec un score de tri ?"
choices: [
  "Set (SET)",
  "List triée",
  "Sorted Set (ZSET) — ZADD key score member",
  "Hash ordonné"
]
expl: "Sorted Set (ZSET) : chaque membre a un score float. ZADD leaderboard 1500 'Alice'. ZRANGE leaderboard 0 -1 WITHSCORES. ZRANK pour la position. Idéal pour leaderboards, classements, rate limiting glissant."
```

**Q7** (answer: 3 → D)
```
q: "Comment Redis garantit l'atomicité de plusieurs commandes ?"
choices: [
  "Via un mutex Redis natif",
  "Avec la commande LOCK / UNLOCK",
  "Via WATCH + MULTI + EXEC (optimistic locking)",
  "Via MULTI / EXEC (transaction) ou scripts Lua (atomiques par design)"
]
expl: "MULTI → commandes → EXEC exécute en bloc atomique. DISCARD annule. WATCH key active l'optimistic locking (EXEC échoue si la clé a changé). Scripts Lua (EVAL) sont toujours atomiques."
```

**Q8** (answer: 0 → A)
```
q: "Quelle est la différence entre RDB et AOF dans Redis ?"
choices: [
  "RDB = snapshots périodiques (rapide recovery, perte possible) ; AOF = log de chaque commande (durable, plus lent)",
  "RDB est pour la production, AOF pour le dev uniquement",
  "AOF est obsolète depuis Redis 7",
  "RDB et AOF sont identiques — différents noms pour la même chose"
]
expl: "RDB (default) : snapshots BGSAVE à intervalles (ex: toutes les 5min). Rapide au restart, risque de perdre les dernières minutes. AOF : log de chaque commande, plus durable. Redis 7 : RDB + AOF hybride recommandé."
```

**Q9** (answer: 1 → B)
```
q: "Quel pattern Redis permet d'implémenter un rate limiter ?"
choices: [
  "HSET rate:ip field count",
  "INCR rate:ip:minute + EXPIRE rate:ip:minute 60 + vérifier si > limit",
  "ZADD rate:ip timestamp request + ZCOUNT dans la fenêtre",
  "SET rate:ip:lock 1 NX EX 1"
]
expl: "Rate limiter fixed window : INCR rate:{ip}:{minute} retourne le nouveau compteur. Si =1, SET expire 60s. Si > limit, rejeter. Sliding window : ZADD avec timestamp + ZREMRANGEBYSCORE + ZCARD."
```

**Q10** (answer: 2 → C)
```
q: "Comment Redis Pub/Sub fonctionne-t-il ?"
choices: [
  "PUBLISH envoie un message, SUBSCRIBE reçoit avec polling",
  "Un broker centralisé distribue les messages",
  "PUBLISH channel message → tous les SUBSCRIBE channel reçoivent immédiatement en push",
  "Les messages sont persistés dans une liste avant distribution"
]
expl: "Pub/Sub Redis est fire-and-forget : PUBLISH canal 'message' délivre immédiatement à tous les abonnés actifs. Pas de persistance. Pour persistance : Redis Streams (XADD/XREAD). PSUBSCRIBE pour les patterns."
```

---

### BD08 — Redis Avancé & Patterns
Answers: [3, 1, 0, 2, 3, 1, 2, 0, 3, 1]

**Q1** (answer: 3 → D)
```
q: "Comment implémenter le pattern Cache-Aside (Lazy Loading) avec Redis ?"
choices: [
  "Redis intercepte toutes les requêtes BDD automatiquement",
  "Cache-Through : toute écriture passe d'abord par Redis",
  "Write-Behind : écriture dans Redis puis BDD en async",
  "Vérifier le cache → si miss, lire BDD, écrire dans le cache → retourner"
]
expl: "Cache-Aside : 1) GET cache_key. 2) Si hit → retourner. 3) Si miss → requête BDD. 4) SET cache_key data EX ttl. 5) Retourner. Cache invalidation : DELETE cache_key lors des updates. Pattern le plus courant."
```

**Q2** (answer: 1 → B)
```
q: "Comment stocker les sessions Express.js dans Redis ?"
choices: [
  "session({ store: new Redis() })",
  "session({ store: new RedisStore({ client: redisClient }) }) avec connect-redis",
  "session({ redis: redisClient, type: 'redis' })",
  "RedisSession.init(app, redisClient)"
]
expl: "express-session + connect-redis : const RedisStore = connectRedis(session); app.use(session({ store: new RedisStore({ client: redisClient }), secret: '...', resave: false }))."
```

**Q3** (answer: 0 → A)
```
q: "Qu'est-ce qu'un Redis Stream (XADD/XREAD) ?"
choices: [
  "Un log append-only persisté avec consumer groups, pour des messages durables (événements, audit log)",
  "Un type de liste Redis avec déduplication",
  "Un canal Pub/Sub persisté",
  "Un Sorted Set avec timestamps comme scores"
]
expl: "Streams (Redis 5+) : XADD stream * field value ajoute un message avec ID auto (timestamp-seq). XREAD [GROUP] pour consommer. Consumer groups permettent la distribution de charge. Messages persistés contrairement à Pub/Sub."
```

**Q4** (answer: 2 → C)
```
q: "Comment implémenter un distributed lock avec Redis ?"
choices: [
  "LOCK key EX 10 NX",
  "SETNX lock:resource 1",
  "SET lock:resource uuid NX EX 10 (Redlock pattern)",
  "HSET locks resource uuid + TTL 10"
]
expl: "SET resource uuid NX EX 10 : NX (set only if Not eXists) + EX (expire en 10s). Stocker un UUID unique pour identifier le propriétaire. Pour libérer : script Lua (GET + compare + DEL atomique). Redlock pour Redis cluster."
```

**Q5** (answer: 3 → D)
```
q: "Qu'est-ce que le problème du 'cache stampede' et comment l'éviter ?"
choices: [
  "Un cache trop plein qui rejette les nouvelles entrées",
  "Des clés cache qui expirent toutes simultanément causant des requêtes BDD lentes",
  "Un bug Redis qui corrompt les données",
  "Plusieurs requêtes parallèles qui frappent la BDD lors d'un cache miss — solution : mutex ou probabilistic early expiration"
]
expl: "Thundering herd / cache stampede : expiration d'une clé populaire → N requêtes simultanées frappent la BDD. Solutions : distributed lock (1 seul recharge), jitter sur les TTL, probabilistic early recomputation."
```

**Q6** (answer: 1 → B)
```
q: "Quel package Node.js fournit un client Redis moderne avec TypeScript ?"
choices: [
  "node-redis-client",
  "ioredis ou redis (v4+)",
  "redis-node",
  "redisdb"
]
expl: "ioredis (API riche, Cluster, Sentinel, pipeline, Lua) et redis (v4, le client officiel, API Promise-based). Installation : npm install ioredis. const client = new Redis({ host, port, password })."
```

**Q7** (answer: 2 → C)
```
q: "Comment envoyer plusieurs commandes Redis en un seul round-trip réseau ?"
choices: [
  "redis.batch([['SET', 'k', 'v'], ['GET', 'k']])",
  "redis.multi(['SET k v', 'GET k'])",
  "redis.pipeline().set('k','v').get('k').exec()",
  "redis.bulk.set('k','v').get('k').send()"
]
expl: "ioredis : pipeline = envoi batch sans atomicité. multi().exec() = transaction MULTI/EXEC atomique. pipeline().set().get().exec() retourne un tableau de résultats. Réduit la latence réseau de N RTT à 1 RTT."
```

**Q8** (answer: 0 → A)
```
q: "Comment implémenter un leaderboard temps réel avec Redis Sorted Set ?"
choices: [
  "ZADD leaderboard score userId → ZREVRANGE leaderboard 0 9 WITHSCORES pour le top 10",
  "HSET leaderboard userId score → HSORT pour le top 10",
  "SADD leaderboard 'userId:score' → tri côté application",
  "SET leaderboard:{userId} score → SCAN + tri"
]
expl: "ZADD leaderboard 1500 'user:42' ajoute/met à jour. ZINCRBY leaderboard 100 'user:42' incrémente. ZREVRANGE leaderboard 0 9 WITHSCORES retourne les 10 meilleurs. ZRANK pour la position d'un utilisateur."
```

**Q9** (answer: 3 → D)
```
q: "Qu'est-ce que Redis Cluster ?"
choices: [
  "Un outil de monitoring pour Redis",
  "Un mode Redis qui réplique les données sur plusieurs serveurs",
  "Un proxy Redis pour la haute disponibilité",
  "Un mode Redis qui sharde les données sur 16384 slots répartis entre plusieurs nœuds"
]
expl: "Redis Cluster partitionne les données sur 16384 hash slots distribués entre N maîtres (avec répliques). Pas de requêtes multi-keys sur des slots différents. Client cluster-aware (ioredis.Cluster) route automatiquement."
```

**Q10** (answer: 1 → B)
```
q: "Comment exécuter un script Lua atomique dans Redis avec ioredis ?"
choices: [
  "client.lua('script', keys, args)",
  "client.eval('script Lua', numkeys, ...keys, ...args)",
  "client.exec(luaScript, keys, args)",
  "client.runLua({ script, keys, args })"
]
expl: "client.eval(script, numkeys, key1, key2, arg1, arg2) — ex: EVAL 'return redis.call(\"GET\", KEYS[1])' 1 mykey. Scripts Lua s'exécutent atomiquement (pas d'interférence). EVALSHA pour les scripts précédemment mis en cache (SCRIPT LOAD)."
```

---

### BD09 — Prisma ORM
Answers: [1, 0, 3, 2, 1, 0, 3, 2, 1, 0]

**Q1** (answer: 1 → B)
```
q: "Qu'est-ce que Prisma Schema et quel fichier le définit ?"
choices: [
  "Un fichier JSON décrivant la structure des tables",
  "prisma/schema.prisma — définit les models, relations, provider BDD et génère le client TypeScript",
  "Un fichier YAML pour les migrations",
  "Un module TypeScript décrivant les entités"
]
expl: "prisma/schema.prisma définit datasource (provider + url), generator (client), et les models. 'npx prisma generate' génère le client TypeScript typé. 'npx prisma migrate dev' synchronise la BDD."
```

**Q2** (answer: 0 → A)
```
q: "Comment déclarer une relation one-to-many entre User et Post dans Prisma ?"
choices: [
  "User: posts Post[] et Post: author User avec @relation(fields: [authorId], references: [id])",
  "User: hasMany('Post') et Post: belongsTo('User')",
  "@OneToMany sur User.posts et @ManyToOne sur Post.user",
  "User: posts: { many: Post } et Post: author: { one: User }"
]
expl: "Prisma : model User { posts Post[] } et model Post { author User @relation(fields: [authorId], references: [id]) authorId Int }. Prisma génère les méthodes include: { posts: true } automatiquement."
```

**Q3** (answer: 3 → D)
```
q: "Comment créer un enregistrement avec Prisma Client en TypeScript ?"
choices: [
  "prisma.user.insert({ name: 'Alice', email: 'a@ex.com' })",
  "prisma.user.add({ data: { name: 'Alice' } })",
  "prisma.user.save({ name: 'Alice', email: 'a@ex.com' })",
  "prisma.user.create({ data: { name: 'Alice', email: 'a@ex.com' } })"
]
expl: "prisma.user.create({ data: { ... } }) retourne l'enregistrement créé, typé. prisma.user.findMany(), findUnique({ where: { id } }), update({ where, data }), delete({ where }), upsert({ where, create, update })."
```

**Q4** (answer: 2 → C)
```
q: "Comment filtrer avec des conditions multiples en Prisma ?"
choices: [
  "prisma.user.findMany({ filter: { AND: [...] } })",
  "prisma.user.where({ age: { gt: 18 }, active: true })",
  "prisma.user.findMany({ where: { AND: [{ age: { gt: 18 } }, { active: true }] } })",
  "prisma.user.findMany({ conditions: { age: '> 18' } })"
]
expl: "Prisma where : { age: { gt: 18 }, active: true } (AND implicite). Opérateurs : gt, gte, lt, lte, equals, not, in, notIn, contains, startsWith, endsWith. Opérateurs logiques : AND, OR, NOT."
```

**Q5** (answer: 1 → B)
```
q: "Qu'est-ce que Prisma Migrate ?"
choices: [
  "Un outil de synchronisation en temps réel avec la BDD",
  "Un système de migrations SQL versionné qui génère et applique les changements de schéma",
  "Un outil pour exporter les données entre bases",
  "Un module de sauvegarde automatique"
]
expl: "'prisma migrate dev --name add-user-email' génère une migration SQL dans prisma/migrations/ et l'applique. 'prisma migrate deploy' pour la production (sans régénérer). 'prisma db push' pour le prototypage rapide (sans fichier de migration)."
```

**Q6** (answer: 0 → A)
```
q: "Comment charger les relations avec Prisma (équivalent JOIN) ?"
choices: [
  "prisma.user.findMany({ include: { posts: true } })",
  "prisma.user.findMany({ join: ['posts'] })",
  "prisma.user.findMany({ populate: 'posts' })",
  "prisma.user.findMany({ with: { posts: true } })"
]
expl: "include: { posts: true } charge les posts de chaque user. Nested include : { posts: { include: { comments: true } } }. select: { name: true, posts: { select: { title: true } } } pour des projections précises."
```

**Q7** (answer: 3 → D)
```
q: "Comment exécuter une transaction avec Prisma Client ?"
choices: [
  "prisma.transaction(async (tx) => { await tx.user.create(...) })",
  "prisma.$begin(); ... prisma.$commit()",
  "prisma.user.create({ transaction: true, data: {...} })",
  "prisma.$transaction([ prisma.user.create({...}), prisma.post.create({...}) ])"
]
expl: "prisma.$transaction([op1, op2]) pour les transactions batch (séquentielles). prisma.$transaction(async (tx) => { await tx.user.create(); await tx.post.create(); }) pour les transactions interactives avec logique métier."
```

**Q8** (answer: 2 → C)
```
q: "Qu'est-ce que Prisma Studio ?"
choices: [
  "Un éditeur de schéma Prisma dans VS Code",
  "Un outil de génération de migrations",
  "Une interface graphique web pour explorer et modifier les données de la BDD",
  "Un dashboard de monitoring des requêtes"
]
expl: "'npx prisma studio' ouvre une interface web (localhost:5555) pour naviguer dans les tables, créer/modifier/supprimer des enregistrements. Utile pour le debugging et l'inspection des données en dev."
```

**Q9** (answer: 1 → B)
```
q: "Comment utiliser une requête SQL brute avec Prisma ?"
choices: [
  "prisma.query('SELECT * FROM users WHERE id = ?', [id])",
  "prisma.$queryRaw`SELECT * FROM users WHERE id = ${id}` ou prisma.$executeRaw",
  "prisma.rawQuery({ sql: 'SELECT...', params: [id] })",
  "prisma.unsafe.query('SELECT...')"
]
expl: "prisma.$queryRaw`SQL` pour SELECT (retourne des résultats). prisma.$executeRaw`SQL` pour INSERT/UPDATE/DELETE (retourne le count). Template literals sécurisent contre l'injection SQL. prisma.$queryRawUnsafe() pour les requêtes dynamiques (attention!)."
```

**Q10** (answer: 0 → A)
```
q: "Comment gérer les soft deletes (suppression logique) avec Prisma ?"
choices: [
  "Ajouter deletedAt DateTime? dans le schéma, filtrer WHERE deletedAt IS NULL, utiliser un middleware Prisma pour l'automatiser",
  "Utiliser @softDelete sur le model dans schema.prisma",
  "prisma.user.softDelete({ where: { id } })",
  "Prisma gère nativement les soft deletes avec @deleted"
]
expl: "Prisma n'a pas de soft delete natif. Pattern : ajout de deletedAt DateTime? dans schema. Middleware Prisma : prisma.$use() pour injecter automatiquement le filtre WHERE deletedAt IS NULL sur les find. Ou extension Prisma (prisma-soft-delete-middleware)."
```

---

### BD10 — Architecture & Performance
Answers: [2, 3, 1, 0, 2, 3, 0, 1, 2, 3]

**Q1** (answer: 2 → C)
```
q: "Qu'est-ce que le pattern CQRS appliqué aux bases de données ?"
choices: [
  "Une architecture microservices avec une BDD par service",
  "Un système de cache en couche devant la BDD",
  "Séparer les modèles de lecture (Query) et d'écriture (Command) — souvent avec deux datastores différents",
  "Un ORM qui génère automatiquement les requêtes SQL"
]
expl: "CQRS : Commands (écritures) → BDD relationnelle normalisée. Queries (lectures) → BDD optimisée lecture (dénormalisée, MongoDB, Redis, ElasticSearch). Event sourcing souvent associé : stocker les événements, reconstruire l'état."
```

**Q2** (answer: 3 → D)
```
q: "Qu'est-ce que la réplication master/replica dans PostgreSQL ?"
choices: [
  "Un backup automatique quotidien",
  "Une copie chiffrée des données sur un serveur distant",
  "Un cluster actif-actif où tous les nœuds acceptent les écritures",
  "Le master accepte les écritures, les replicas sont des copies en lecture seule (streaming replication)"
]
expl: "PostgreSQL streaming replication (WAL-based) : le master envoie le Write-Ahead Log aux replicas en temps réel. Replicas = read-only. Failover : promouvoir un replica en master. Utilisé pour la scalabilité lecture et la haute disponibilité."
```

**Q3** (answer: 1 → B)
```
q: "Qu'est-ce que le connection pooling externe avec PgBouncer ?"
choices: [
  "Un proxy Redis qui bufferise les requêtes PostgreSQL",
  "Un pooler de connexions entre l'application et PostgreSQL — réduit le nombre de connexions réelles",
  "Un ORM léger pour PostgreSQL",
  "Un système de backup incrémental"
]
expl: "PgBouncer maintient un pool de connexions avec PostgreSQL. L'app ouvre N connexions avec PgBouncer, qui en ouvre seulement M avec PostgreSQL (M << N). Modes : session (1 conn/session), transaction (mutualisé), statement."
```

**Q4** (answer: 0 → A)
```
q: "Comment choisir entre PostgreSQL et MongoDB pour un nouveau projet ?"
choices: [
  "PostgreSQL pour les données structurées avec relations complexes et intégrité ; MongoDB pour les données flexibles, documents hétérogènes, scale horizontal",
  "MongoDB est toujours plus rapide que PostgreSQL",
  "PostgreSQL ne peut pas stocker du JSON",
  "MongoDB est uniquement pour les big data"
]
expl: "PostgreSQL : transactions ACID, jointures, schéma fort, SQL riche (JSONB si besoin flex). MongoDB : schéma flexible, scale horizontal natif, documents imbriqués, agrégations. Les deux supportent JSON — le choix dépend du modèle de données."
```

**Q5** (answer: 2 → C)
```
q: "Qu'est-ce que le N+1 problem dans les ORM ?"
choices: [
  "Une erreur qui survient quand N transactions échouent en même temps",
  "Un problème de performance Redis avec N clés qui expirent simultanément",
  "1 requête pour la liste + N requêtes pour charger les relations de chaque item, au lieu d'une jointure",
  "N workers qui accèdent à 1 connexion BDD en même temps"
]
expl: "Exemple : findAll() retourne 100 users, puis pour chaque user on fait findOne(user.id) pour les posts → 101 requêtes. Solution : JOIN (SQL), eager loading (include/populate), DataLoader (batching). EXPLAIN ANALYZE révèle ce pattern."
```

**Q6** (answer: 3 → D)
```
q: "Quel outil surveille les requêtes lentes en PostgreSQL ?"
choices: [
  "pg_stat_statements sans configuration",
  "SHOW SLOW_QUERIES dans psql",
  "pg_monitor extension",
  "pg_stat_statements (extension) + log_min_duration_statement dans postgresql.conf"
]
expl: "log_min_duration_statement = 1000 (ms) dans postgresql.conf log toutes les requêtes > 1s. pg_stat_statements extension collecte les statistiques globales. pg_activity ou pgBadger pour l'analyse. auto_explain pour les plans."
```

**Q7** (answer: 0 → A)
```
q: "Qu'est-ce que le sharding horizontal dans MongoDB ?"
choices: [
  "Distribuer les données sur plusieurs serveurs (shards) selon une shard key — scale horizontal",
  "Diviser une collection en plusieurs petites collections",
  "Répliquer les données pour la haute disponibilité",
  "Créer des index sur plusieurs champs"
]
expl: "MongoDB Cluster shard les collections selon une shard key. Chaque shard contient un sous-ensemble des documents. mongos (router) route les requêtes vers le bon shard. Shard key choice critique (éviter hotspot)."
```

**Q8** (answer: 1 → B)
```
q: "Quel pattern utiliser pour gérer plusieurs BDD dans une même application Node.js ?"
choices: [
  "Une seule connexion partagée entre tous les services",
  "Repository pattern + Dependency Injection — chaque repository encapsule sa BDD, injecté dans les services",
  "Accès direct depuis les controllers à chaque BDD",
  "Fichiers de config séparés par BDD"
]
expl: "Repository pattern : UserRepository (PostgreSQL), EventRepository (MongoDB), CacheRepository (Redis). Les services reçoivent les repositories par injection. Les services ne connaissent pas le type de stockage. Facilite les tests (mocks)."
```

**Q9** (answer: 2 → C)
```
q: "Comment implémenter un cache de requêtes PostgreSQL avec invalidation correcte ?"
choices: [
  "Mettre en cache toutes les requêtes 1h sans invalidation",
  "Invalider tout le cache à chaque écriture",
  "Nommer les clés cache par entité+id (user:42), invalider seulement les clés affectées lors des mutations",
  "Utiliser uniquement des TTL courts (1s) pour éviter les données stales"
]
expl: "Cache granulaire : user:42, posts:user:42. Lors d'un UPDATE user id=42 → DEL user:42 + DEL posts:user:42. Tag-based invalidation : SET cache_key + SADD user:42:tags cache_key. Évite de vider tout le cache."
```

**Q10** (answer: 3 → D)
```
q: "Qu'est-ce que l'Event Sourcing appliqué aux bases de données ?"
choices: [
  "L'utilisation de triggers PostgreSQL pour auditer les changements",
  "La synchronisation en temps réel entre PostgreSQL et MongoDB",
  "Un ORM qui génère des événements DOM lors des mutations",
  "Stocker l'historique complet des événements plutôt que l'état courant — reconstruire l'état en rejouant les événements"
]
expl: "Event Sourcing : au lieu de UPDATE user SET name='Alice', on INSERT event { type: 'USER_RENAMED', userId: 1, name: 'Alice' }. L'état courant = replay de tous les événements. Audit trail complet, time travel, CQRS naturel."
```

---

### BDFINAL — QCM Final Backend & BDD
Answers: [0, 2, 1, 3, 0, 2, 3, 1, 0, 2]

**Q1** (answer: 0 → A)
```
q: "Quel outil Node.js utiliser pour une application nécessitant transactions ACID strictes, jointures complexes et schéma fort ?"
choices: [
  "PostgreSQL avec Prisma ou pg — transactions ACID natives, SQL riche, intégrité référentielle",
  "MongoDB — plus flexible et scalable",
  "Redis — le plus rapide",
  "SQLite — portable et sans serveur"
]
expl: "PostgreSQL est le choix canonique pour les données relationnelles avec intégrité stricte. Prisma ajoute un DX TypeScript excellent. MongoDB pour les docs hétérogènes. Redis pour le cache et l'état éphémère."
```

**Q2** (answer: 2 → C)
```
q: "Comment implémenter un système de cache multi-couche (L1 mémoire + L2 Redis) ?"
choices: [
  "Utiliser uniquement Redis pour toutes les couches de cache",
  "Dupliquer toutes les données en mémoire et Redis sans coordination",
  "L1 (in-process Map/node-cache), L2 (Redis) — vérifier L1 → L2 → BDD, écrire dans les deux",
  "Cache L1 dans PostgreSQL, L2 dans MongoDB"
]
expl: "L1 (microseconds, limité) : Map ou LRU en mémoire Node.js. L2 (milliseconds, partagé) : Redis. Lecture : L1 miss → L2 miss → BDD → écrire L2 → écrire L1. Invalidation : L2 Pub/Sub pour synchroniser les L1 de chaque instance."
```

**Q3** (answer: 1 → B)
```
q: "Pourquoi éviter SELECT * dans une requête SQL en production ?"
choices: [
  "SELECT * est interdit en PostgreSQL 16",
  "Transfert de données inutiles sur le réseau, impossible d'utiliser des index couvrants, couplage fort avec le schéma",
  "SELECT * est plus lent que SELECT col1, col2 car PostgreSQL ne peut pas l'optimiser",
  "SELECT * ignore les contraintes de sécurité row-level"
]
expl: "SELECT col1, col2 : 1) Moins de données transférées. 2) Index couvrant possible (PostgreSQL utilise l'index sans toucher la table). 3) Évite les bugs si colonnes ajoutées. 4) Plus explicite sur les besoins."
```

**Q4** (answer: 3 → D)
```
q: "Quelle stratégie utiliser pour la haute disponibilité Redis en production ?"
choices: [
  "Un seul serveur Redis avec AOF activé",
  "Plusieurs clients qui se connectent au même Redis",
  "Backups manuels quotidiens",
  "Redis Sentinel (failover automatique master/replica) ou Redis Cluster (sharding + HA)"
]
expl: "Redis Sentinel : monitore le master, promeut automatiquement un replica en cas de panne. Redis Cluster : sharding + réplication intégrés, tolerance aux pannes. Managed (AWS ElastiCache, Upstash) pour éviter l'opérationnel."
```

**Q5** (answer: 0 → A)
```
q: "Comment sécuriser les connexions aux bases de données en production ?"
choices: [
  "TLS/SSL pour les connexions, credentials dans des variables d'env ou secrets manager, réseau privé (VPC), rotation des mots de passe",
  "Utiliser uniquement des connexions locales (localhost)",
  "Hasher les mots de passe dans la chaîne de connexion",
  "Désactiver l'authentification dans le réseau interne de confiance"
]
expl: "Best practices : SSL/TLS obligatoire (sslmode=require PostgreSQL, tls: true Redis). Secrets dans AWS SSM/Vault, pas dans le code. Réseau privé (VPC), pas d'exposition publique. Least privilege (1 user BDD par app)."
```

**Q6** (answer: 2 → C)
```
q: "Quel est le bon usage de MongoDB Change Streams avec Redis Pub/Sub ?"
choices: [
  "Change Streams remplace Redis Pub/Sub dans tous les cas",
  "Ils sont incompatibles et ne peuvent pas coexister",
  "Change Streams écoute les mutations BDD MongoDB → publie dans Redis Pub/Sub → les services Node.js abonnés réagissent",
  "Redis Pub/Sub remplace Change Streams pour les mutations MongoDB"
]
expl: "Pattern event bridge : collection.watch() (MongoDB Change Stream) → détecte INSERT/UPDATE → redis.publish('user:updated', data) → services Node.js qui ont fait redis.subscribe('user:updated') réagissent en temps réel."
```

**Q7** (answer: 3 → D)
```
q: "Comment Prisma gère-t-il les migrations en production de façon sécurisée ?"
choices: [
  "'prisma migrate dev' en production",
  "'prisma db push' en production pour synchroniser rapidement",
  "'prisma generate' en production pour mettre à jour le client",
  "'prisma migrate deploy' — applique uniquement les migrations non encore appliquées, sans régénération"
]
expl: "'migrate deploy' lit les migrations dans prisma/migrations/, compare avec la table _prisma_migrations en BDD, applique seulement les nouvelles. Sécurisé pour CI/CD. 'migrate dev' est pour le développement uniquement."
```

**Q8** (answer: 1 → B)
```
q: "Quelle requête MongoDB est la plus efficace pour récupérer un utilisateur par email ?"
choices: [
  "db.users.find({ email: 'alice@ex.com' }) sans index",
  "db.users.findOne({ email: 'alice@ex.com' }) avec un index unique sur email",
  "db.users.aggregate([{ $match: { email: 'alice@ex.com' } }])",
  "db.users.findOne({ email: /alice@ex.com/ }) avec regex"
]
expl: "findOne avec index unique : O(log n) via l'index IXSCAN. Sans index : COLLSCAN O(n). La regex /alice/ ne peut pas utiliser pleinement un index B-Tree. Toujours créer un index sur les champs de recherche fréquents."
```

**Q9** (answer: 0 → A)
```
q: "Quel pattern utiliser pour synchroniser PostgreSQL et un cache Redis ?"
choices: [
  "Write-through : écrire en BDD ET Redis dans la même transaction applicative, ou utiliser LISTEN/NOTIFY",
  "Laisser le cache expirer naturellement avec un TTL court",
  "Synchronisation batch toutes les heures",
  "Event polling : vérifier la BDD toutes les secondes"
]
expl: "Write-through (cohérence forte) : UPDATE BDD → SET Redis atomiquement. Ou LISTEN/NOTIFY PostgreSQL → Node.js écoute → invalide Redis. TTL seul = consistency éventuelle. Le choix dépend de la tolérance aux données stales."
```

**Q10** (answer: 2 → C)
```
q: "Comment déboguer une requête Prisma lente en production ?"
choices: [
  "Activer le mode verbose: true dans PrismaClient",
  "Utiliser prisma.$queryRaw pour écrire le SQL manuellement",
  "Activer le query logging Prisma, analyser avec EXPLAIN ANALYZE PostgreSQL, vérifier les index manquants",
  "Réduire le nombre de champs dans select"
]
expl: "new PrismaClient({ log: ['query', 'slow'] }) logue les requêtes. Copier le SQL généré dans EXPLAIN ANALYZE. Chercher les SEQSCAN → ajouter un index. Utiliser @@index dans schema.prisma. Vérifier N+1 avec les includes."
```

---

## 8. Contenu des cours par module

### Cours 01 — PostgreSQL Fondamentaux
**Sections :** `#intro` `#types` `#ddl` `#dml` `#jointures` `#contraintes` `#transactions` `#index-bases`

**Concepts clés :**
- Types de données : INTEGER, SERIAL, BIGSERIAL, NUMERIC, TEXT, VARCHAR, BOOLEAN, DATE, TIMESTAMP, UUID, INET, JSONB
- GENERATED ALWAYS AS IDENTITY (préféré à SERIAL)
- DDL : CREATE TABLE, ALTER TABLE, DROP TABLE, contraintes (PRIMARY KEY, UNIQUE, NOT NULL, CHECK, FOREIGN KEY)
- DML : SELECT, INSERT, UPDATE, DELETE, RETURNING
- Jointures : INNER, LEFT, RIGHT, FULL OUTER, CROSS, self-join
- GROUP BY, HAVING, ORDER BY, LIMIT, OFFSET
- Transactions : BEGIN, COMMIT, ROLLBACK, SAVEPOINT
- Index B-Tree basiques : CREATE INDEX, partial index, unique index
- psql : commandes \dt, \d table, \l, \c database

### Cours 02 — PostgreSQL Avancé
**Sections :** `#intro` `#jsonb` `#full-text` `#cte` `#window-functions` `#vues` `#triggers` `#partitionnement` `#explain`

**Concepts clés :**
- JSONB : opérateurs ->, ->>, @>, ?, jsonb_set(), jsonb_agg()
- Full-text search : to_tsvector(), to_tsquery(), ts_rank(), index GIN
- CTE avec WITH, WITH RECURSIVE pour les hiérarchies
- Window functions : ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD(), SUM() OVER()
- Vues simples et matérialisées (REFRESH MATERIALIZED VIEW)
- Triggers et fonctions PL/pgSQL
- Partitionnement : RANGE, LIST, HASH (CREATE TABLE ... PARTITION BY)
- EXPLAIN et EXPLAIN ANALYZE : lecture du plan d'exécution, Seq Scan vs Index Scan
- Types avancés : tableau INTEGER[], ENUM, RANGE (tstzrange), composite type

### Cours 03 — PostgreSQL & Node.js
**Sections :** `#intro` `#pkg-pg` `#pool` `#requetes-parametrees` `#transactions-nodejs` `#prepared-statements` `#listen-notify` `#streaming` `#migrations`

**Concepts clés :**
- pg (node-postgres) : Client et Pool
- Pool configuration : max, idleTimeoutMillis, connectionTimeoutMillis
- Requêtes paramétrées : $1, $2 — prévention injection SQL
- Transactions avec pool.connect() + BEGIN/COMMIT/ROLLBACK + release()
- Prepared statements : { name, text, values }
- LISTEN/NOTIFY pour les notifications temps réel
- pg-cursor et pg-query-stream pour le streaming
- node-pg-migrate pour les migrations versionnées
- Upsert : ON CONFLICT DO UPDATE avec EXCLUDED

### Cours 04 — MongoDB Fondamentaux
**Sections :** `#intro` `#documents-bson` `#crud` `#filtres` `#operateurs` `#index` `#schema-design` `#objectid`

**Concepts clés :**
- Documents BSON, collections, bases de données
- ObjectId : structure, génération, getTimestamp()
- CRUD : insertOne/insertMany, findOne/find, updateOne/updateMany, deleteOne/deleteMany
- Opérateurs de filtrage : $gt, $gte, $lt, $lte, $eq, $ne, $in, $nin, $and, $or, $not
- Opérateurs de mise à jour : $set, $unset, $inc, $push, $pull, $addToSet, $rename
- Index : createIndex, types (B-Tree, text, 2dsphere, TTL), unique, sparse
- Embedding vs References : quand choisir
- Pagination : skip/limit vs cursor-based ($gt lastId)
- findOneAndUpdate, findOneAndDelete avec options (returnDocument: 'after')

### Cours 05 — MongoDB Avancé & Agrégations
**Sections :** `#intro` `#pipeline` `#stages` `#lookup` `#group` `#text-search` `#transactions` `#change-streams` `#performance`

**Concepts clés :**
- Pipeline d'agrégation : db.col.aggregate([stages])
- Stages : $match, $group, $project, $sort, $limit, $skip, $unwind, $lookup, $addFields, $count, $facet
- $group avec $sum, $avg, $min, $max, $push, $addToSet, $first, $last
- $lookup avec pipeline (MongoDB 5+)
- $unwind pour les tableaux imbriqués
- Index texte et $text search avec $meta textScore
- Transactions multi-documents (replica set requis) : session.startTransaction()
- Change Streams : collection.watch(), pipeline de filtrage
- explain('executionStats') : COLLSCAN vs IXSCAN, winning plan
- Indexes composites, multikey, sparse, TTL index

### Cours 06 — Mongoose & Node.js
**Sections :** `#intro` `#schema` `#model` `#validation` `#hooks` `#virtuals` `#populate` `#discriminators` `#lean`

**Concepts clés :**
- mongoose.connect(), mongoose.connection events
- Schema : types (String, Number, Date, Boolean, ObjectId, Mixed, Map), options (required, unique, default, enum, min, max, match)
- Model : find, findById, findOne, save, create, updateOne, deleteOne
- Validation built-in + validators personnalisés
- Middleware (hooks) : pre/post save, validate, remove, updateOne
- Virtuals : get/set, toJSON({ virtuals: true })
- populate({ path, select, match, options, populate (nested) })
- Schema statics et methods
- Discriminators pour l'héritage de schéma
- .lean() : plain objects vs Mongoose documents
- Indexes : schema.index(), { unique, sparse, expires }

### Cours 07 — Redis Fondamentaux
**Sections :** `#intro` `#types-donnees` `#strings` `#lists` `#sets` `#hashes` `#sorted-sets` `#expiration` `#persistence` `#commandes`

**Concepts clés :**
- Architecture Redis : single-thread, in-memory, event loop
- String : SET, GET, MSET, MGET, INCR, INCRBY, APPEND, STRLEN
- List : LPUSH, RPUSH, LPOP, RPOP, LRANGE, LLEN, BLPOP (blocking)
- Set : SADD, SMEMBERS, SISMEMBER, SUNION, SINTER, SDIFF
- Hash : HSET, HGET, HGETALL, HMSET, HINCRBY, HDEL, HKEYS
- Sorted Set : ZADD, ZRANGE, ZREVRANGE, ZRANK, ZSCORE, ZINCRBY, ZRANGEBYSCORE
- Expiration : SET EX/PX, EXPIRE, TTL, PERSIST, EXPIREAT
- Persistance : RDB (BGSAVE, BGREWRITEAOF), AOF, modes hybrides
- Redis CLI : redis-cli, redis-cli --scan, DEBUG OBJECT key

### Cours 08 — Redis Avancé & Patterns
**Sections :** `#intro` `#cache-patterns` `#sessions` `#pub-sub` `#streams` `#lock-distribue` `#rate-limiting` `#scripts-lua` `#cluster`

**Concepts clés :**
- Cache-Aside, Write-Through, Write-Behind patterns
- Cache stampede : mutex lock, probabilistic early expiration
- Gestion des sessions : connect-redis + express-session
- Pub/Sub : PUBLISH, SUBSCRIBE, PSUBSCRIBE (patterns)
- Streams : XADD, XREAD, XREADGROUP, consumer groups, XACK
- Distributed lock : SET NX EX + Redlock algorithm
- Rate limiting : fixed window (INCR), sliding window (ZADD + ZREMRANGEBYSCORE)
- Lua scripts : EVAL, EVALSHA, SCRIPT LOAD — atomicité garantie
- Pipeline et MULTI/EXEC avec ioredis
- Redis Sentinel vs Redis Cluster : architecture, failover, routing

### Cours 09 — Prisma ORM
**Sections :** `#intro` `#schema` `#models` `#relations` `#migrations` `#client` `#requetes` `#transactions` `#raw` `#studio`

**Concepts clés :**
- Installation : npm install prisma @prisma/client, npx prisma init
- schema.prisma : datasource (postgresql, mongodb), generator, models
- Types Prisma : String, Int, Float, Boolean, DateTime, Json, Bytes, Decimal, BigInt
- Attributs : @id, @default, @unique, @relation, @@unique, @@index, @map, @@map
- Relations : 1-1, 1-N, N-N (explicit join table)
- Migrations : migrate dev, migrate deploy, migrate reset, db push
- Client : create, findUnique, findMany, update, upsert, delete, count, aggregate
- Filtres : where, orderBy, select, include, skip, take
- Transactions : $transaction([]), $transaction(async (tx) => {})
- Requêtes brutes : $queryRaw, $executeRaw, $queryRawUnsafe
- Middleware Prisma : $use() pour logging, soft delete
- Prisma Studio

### Cours 10 — Architecture & Performance
**Sections :** `#intro` `#cqrs` `#patterns-multi-bdd` `#replication` `#pooling` `#optimisation-queries` `#monitoring` `#event-sourcing` `#sharding`

**Concepts clés :**
- CQRS : séparation lecture/écriture, projections, readmodels
- Event Sourcing : event store, projection, replay
- Multi-BDD : PostgreSQL (transactionnel) + MongoDB (documents) + Redis (cache/sessions)
- Repository pattern avec DI pour l'isolation
- PostgreSQL : réplication streaming (master/replica), PgBouncer
- MongoDB : replica set, sharding avec mongos, shard key selection
- Redis : Sentinel, Cluster, ElastiCache
- Connection pooling : pg Pool, Mongoose poolSize, ioredis connectionPooling
- Query optimization : EXPLAIN ANALYZE, index manquants, N+1, index couvrant
- Monitoring : pg_stat_statements, MongoDB Atlas Profiler, Redis INFO, Prometheus + Grafana
- Data partitioning : hot/warm/cold storage, archivage

---

## 9. Exercices par module (exercices.html — 5 exercices + solutions)

### Exercices BD01 — PostgreSQL Fondamentaux
1. Créer une table `products` avec id SERIAL, name TEXT NOT NULL, price NUMERIC(10,2), created_at TIMESTAMP DEFAULT NOW()
2. Écrire une requête qui liste les catégories avec plus de 5 produits (GROUP BY + HAVING)
3. Requête avec LEFT JOIN entre `orders` et `users` pour inclure les utilisateurs sans commande
4. Écrire une transaction qui décrément le stock d'un produit et insère une commande de façon atomique
5. Créer un index partiel sur `orders(user_id)` WHERE status = 'pending' et vérifier avec EXPLAIN

### Exercices BD02 — PostgreSQL Avancé
1. Requête JSONB : extraire tous les users dont metadata->'preferences'->>'theme' = 'dark'
2. Créer une recherche full-text française sur title et content avec index GIN
3. CTE récursive pour afficher l'arborescence d'une table `categories(id, name, parent_id)`
4. Window function : classement des ventes par vendeur avec ROW_NUMBER() OVER (PARTITION BY vendor_id ORDER BY amount DESC)
5. Créer une vue matérialisée des statistiques mensuelles de ventes avec index et REFRESH

### Exercices BD03 — PostgreSQL & Node.js
1. Créer une classe `Database` avec pool pg et méthode `query(sql, params)` qui gère les erreurs
2. Route Express GET /products avec pagination utilisant requête paramétrée ($1, $2)
3. Implémenter une transaction Node.js pour le transfert de fonds entre deux comptes
4. Endpoint qui reçoit un webhook et utilise NOTIFY pour informer d'autres processus
5. Implémenter un système d'upsert pour les préférences utilisateur avec ON CONFLICT DO UPDATE

### Exercices BD04 — MongoDB Fondamentaux
1. Créer une collection `posts` avec validation $jsonSchema (title string required, tags array)
2. Requête qui trouve tous les posts publiés après une date, triés par likesCount DESC, limités à 10
3. Mise à jour atomique : INCR views + PUSH comment dans un seul updateOne
4. Implémenter une pagination cursor-based (après lastId) plus performante que skip/limit
5. Concevoir le schéma (embedded vs reference) pour un système de blog avec users, posts et comments

### Exercices BD05 — MongoDB Avancé
1. Pipeline qui calcule le chiffre d'affaires total par catégorie de produit
2. $lookup pour joindre les commandes avec les produits et calculer le total de chaque commande
3. $unwind + $group pour compter la fréquence de chaque tag dans la collection posts
4. Implémenter une recherche full-text avec score de pertinence sur title et content
5. Change Stream qui écoute les nouvelles commandes et envoie une notification en temps réel

### Exercices BD06 — Mongoose & Node.js
1. Définir un schéma User avec validation email unique, password hashé en pre('save')
2. Créer un virtual `fullName` et un static `findByEmail` sur le modèle User
3. Schéma Post avec populate automatique de l'auteur (User) sur find
4. Middleware post('save') qui envoie un email de bienvenue via BullMQ
5. Implémenter le soft delete avec deletedAt + query helper pour filtrer les docs supprimés

### Exercices BD07 — Redis Fondamentaux
1. Implémenter une session de panier avec Hash Redis (HSET panier:userId item count)
2. File de tâches FIFO avec List Redis + worker avec BLPOP (blocking)
3. Set des utilisateurs en ligne avec SADD online:users + TTL 5min
4. Leaderboard de score avec Sorted Set (ZADD, ZREVRANGE, ZRANK)
5. Rate limiter basique avec INCR + EXPIRE (100 req/min par IP)

### Exercices BD08 — Redis Avancé
1. Implémenter le pattern Cache-Aside pour les profils utilisateur (get → miss → BDD → set)
2. Configurer les sessions Express.js dans Redis avec connect-redis
3. Système de notifications Pub/Sub : publisher REST API → subscribers WebSocket
4. Distributed lock pour empêcher les doubles paiements (SET NX EX + vérification UUID)
5. Rate limiter sliding window avec Sorted Set (ZADD timestamp + ZREMRANGEBYSCORE + ZCARD)

### Exercices BD09 — Prisma ORM
1. Définir un schéma Prisma complet pour un blog (User, Post, Comment, Tag avec relations N-N)
2. Migration qui ajoute une colonne `publishedAt` et un index sur `Post.authorId`
3. Query qui récupère les 5 posts les plus likés avec l'auteur et le nombre de commentaires
4. Transaction Prisma : créer un post + incrémenter postsCount sur User atomiquement
5. Middleware Prisma soft delete (filtrer deletedAt IS NULL sur tous les find)

### Exercices BD10 — Architecture & Performance
1. EXPLAIN ANALYZE une requête lente et identifier l'index manquant, puis le créer et vérifier
2. Implémenter le Repository pattern pour UserRepository (PostgreSQL) + EventRepository (MongoDB)
3. Cache multi-couche : L1 (Map Node.js 30s) + L2 (Redis 5min) + BDD pour les profils
4. Implémenter un système CQRS simple : CommandHandler (PostgreSQL write) + QueryHandler (Redis read)
5. Script de migration zero-downtime : ajout colonne nullable + backfill par batch + contrainte NOT NULL

---

## 10. Mini-projets par module

| Module | Mini-projet | Techno principale |
|--------|-------------|-------------------|
| BD01 | 📦 Inventaire — Gestion de stock avec relations, contraintes, triggers | PostgreSQL |
| BD02 | 🔍 Moteur de recherche — Full-text français + JSONB metadata + statistiques | PostgreSQL Avancé |
| BD03 | 🔌 API REST — Express.js + pg Pool + transactions + LISTEN/NOTIFY | pg + Node.js |
| BD04 | 📝 Blog NoSQL — CRUD + pagination cursor + validation $jsonSchema | MongoDB |
| BD05 | 📊 Dashboard Analytics — Pipeline agrégation + Change Streams + lookup | MongoDB Avancé |
| BD06 | 👥 Réseau Social Mongoose — Users + Posts + populate + soft delete | Mongoose |
| BD07 | 🛒 Panier e-commerce — Sessions Hash + File de jobs List + Rate limit | Redis |
| BD08 | 🔴 Cache & Temps Réel — Cache-aside + Pub/Sub + Leaderboard + Sessions | Redis Avancé |
| BD09 | 🔷 API Prisma — Schema complet + migrations + transactions + Studio | Prisma |
| BD10 | 🏗️ Backend Multi-BDD — PostgreSQL + MongoDB + Redis + CQRS + Monitoring | Architecture |

---

## 11. Projet Final — Analytics Dashboard API

### Nom : Analytics Dashboard — Backend Multi-BDD

### Description
Un backend d'analytics qui combine les trois bases de données pour leurs forces respectives :
- **PostgreSQL** : données métier structurées (users, products, orders), transactions ACID
- **MongoDB** : événements d'analytics (page views, clicks, sessions), schéma flexible, agrégations
- **Redis** : cache des dashboards calculés, sessions, compteurs temps réel, pub/sub

### Stack
- Node.js 20 + TypeScript 5 (strict)
- PostgreSQL 16 avec Prisma 5 (users, products, orders)
- MongoDB 7 avec Mongoose 8 (événements analytics, logs)
- Redis 7 avec ioredis (cache, sessions, pub/sub, compteurs)
- Express.js 5 (API REST)
- Jest (unit + integration) avec coverage > 80%
- Docker Compose (pg + mongo + redis + api)
- GitHub Actions CI/CD

### Domaines métier

1. **Auth & Users** (PostgreSQL + Redis)
   - JWT auth, sessions Redis, rate limiting Redis
   - Users, roles, permissions (Prisma)

2. **Catalogue Produits** (PostgreSQL)
   - Produits, catégories, variantes (Prisma)
   - Cache Redis des produits populaires (TTL 5min)
   - Full-text search PostgreSQL

3. **Commandes** (PostgreSQL + Redis)
   - Transactions ACID Prisma (stock - commande)
   - Distributed lock Redis pour le stock
   - Statut temps réel via Redis Pub/Sub

4. **Analytics & Événements** (MongoDB + Redis)
   - Tracking événements : page_view, click, purchase (MongoDB insertOne)
   - Agrégations pipeline : sessions par jour, funnel, top pages
   - Change Streams MongoDB → Redis Pub/Sub → WebSocket
   - Compteurs temps réel (INCR Redis) : visites, conversions

5. **Dashboards** (Redis cache + PostgreSQL + MongoDB)
   - Cache-Aside des données agrégées (Redis TTL 1min)
   - Métriques PostgreSQL (revenus, commandes) + MongoDB (comportement)
   - Invalidation sélective du cache lors des mutations

### Structure
```
src/
├── auth/           (JWT, sessions Redis, rate limiting)
├── users/          (Prisma — users, roles)
├── products/       (Prisma — catalogue + cache Redis)
├── orders/         (Prisma — transactions + Redis lock)
├── analytics/      (Mongoose — événements + agrégations)
├── dashboards/     (Cache-Aside Redis + multi-BDD)
├── realtime/       (Change Streams + Redis Pub/Sub + WebSocket)
├── common/
│   ├── database/   (pg pool, mongoose conn, redis client)
│   ├── cache/      (CacheService multi-couche L1+L2)
│   └── repositories/
└── health/         (PG + MongoDB + Redis health checks)
```

### Critères de validation
- [ ] Auth JWT avec sessions Redis + rate limiting Redis
- [ ] CRUD produits avec cache Redis invalidé correctement
- [ ] Commande atomique Prisma + distributed lock Redis
- [ ] Tracking événements MongoDB + pagination cursor
- [ ] Pipeline d'agrégation MongoDB (funnel, sessions/jour)
- [ ] Change Stream MongoDB → Pub/Sub Redis → WebSocket
- [ ] Dashboard avec cache multi-couche L1+L2
- [ ] EXPLAIN ANALYZE : 0 Seq Scan sur tables > 10k lignes
- [ ] Coverage Jest ≥ 80% (unit + integration)
- [ ] Docker Compose avec les 4 services + healthchecks

---

## 12. Sections QCM hub (quiz/index.html)

```js
var SECTIONS = {
  'grid-postgresql':  ['BD01', 'BD02', 'BD03'],
  'grid-mongodb':     ['BD04', 'BD05', 'BD06'],
  'grid-redis-archi': ['BD07', 'BD08', 'BD09', 'BD10']
};
// Séparé : BDFINAL
```

Titres des sections :
```
grid-postgresql  → "🐘 PostgreSQL"
grid-mongodb     → "🍃 MongoDB"
grid-redis-archi → "🔴 Redis & Architecture"
```

---

## 13. shared.css — éléments spécifiques

En plus des variables CSS section 2, ajouter :
- `.progress-bar-inner { background: linear-gradient(90deg, var(--pg), var(--mongo), var(--redis)); }`
- `.nav-link.active { background: rgba(51,103,145,0.10); color: var(--pg); border-left-color: var(--pg); }`
- `::selection { background: rgba(51,103,145,0.20); }`
- `.hero-title` gradient pg → mongo → redis
- Callout boxes : `.info-box` (bleu pg), `.tip-box` (vert mongo), `.warn-box` (jaune), `.danger-box` (rouge redis)
- `.badge-sql { background: rgba(51,103,145,0.10); color: var(--pg); }`
- `.badge-nosql { background: rgba(71,162,72,0.10); color: var(--mongo); }`
- Code block : background légèrement teinté selon la technologie (.code-pg, .code-mongo, .code-redis)

---

## 14. Notes importantes pour la génération

1. **JAMAIS** toutes les réponses à la même position — utiliser exactement les distributions de la section 6
2. `window.htmlEscape` doit être défini **inline** dans quiz.html ET dans shared.js
3. Variable globale : `QUIZ_DATA_BDD` (pas autre variante)
4. Chaque cours doit avoir **highlight.js** (github-dark) pour la coloration syntaxique SQL/JS
5. Les liens inter-modules doivent être relatifs (pas absolus)
6. Le `shared.js` gère dynamiquement le bouton home (calcul de profondeur)
7. Le code SQL dans les cours utilise `language-sql`, le JS/TS `language-typescript`, YAML `language-yaml`
8. Le `index.html` root (à la racine JS/) doit être mis à jour : carte PostgreSQL & NoSQL → `status: 'available'`
9. Chaque `exercices.html` : 5 exercices avec `<details><summary>Solution</summary>` collapsible
10. Les mini-projets incluent une structure de fichiers attendue ET du code de démarrage
11. Les cours incluent des **comparaisons** entre les technologies (quand utiliser PostgreSQL vs MongoDB vs Redis)
12. Les exemples de code sont **complets et exécutables** — pas de pseudo-code
13. Chaque cours a une section **"Cheatsheet rapide"** avec les commandes/méthodes clés en tableau

---

## 15. Design spécifique par technologie

### Sections PostgreSQL (BD01-03)
- Accent couleur : `--pg` (#336791)
- Icône : 🐘
- Badge hero : "PostgreSQL 16"
- Code blocks : fond légèrement bleuté

### Sections MongoDB (BD04-06)
- Accent couleur : `--mongo` (#47A248)
- Icône : 🍃
- Badge hero : "MongoDB 7"
- Code blocks : fond légèrement verdâtre

### Sections Redis (BD07-08)
- Accent couleur : `--redis` (#DC382D)
- Icône : 🔴
- Badge hero : "Redis 7"
- Code blocks : fond légèrement rougeâtre

### Section Prisma (BD09)
- Accent couleur : `--prisma` (#5A67D8)
- Icône : 🔷
- Badge hero : "Prisma 5"

### Section Architecture (BD10)
- Accent couleur : `--pg` → `--mongo` → `--redis` (gradient)
- Icône : 🏗️
- Multi-badge : "PostgreSQL + MongoDB + Redis"

---

*Fin du PROMPT — Version 1.0 — Formation Backend & BDD (PostgreSQL · MongoDB · Redis)*
