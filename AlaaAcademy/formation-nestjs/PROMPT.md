# PROMPT — Formation NestJS Backend TypeScript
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
| Nom | 🚀 Formation NestJS Backend TypeScript |
| Dossier racine | `formation-nestjs/` |
| Section portail | Backend & BDD |
| Stack | NestJS 10+, TypeScript 5, TypeORM 0.3, class-validator, Passport.js, JWT, Swagger/OpenAPI, Docker |
| Niveau | Intermédiaire → Avancé |
| Durée estimée | ~20h |
| Modules | **10 modules** + projet final |
| QCM | **100 questions** (10 par module) |
| Mini-projets | 10 (un par module) |
| Exercices | 10 fichiers `exercices.md` (1 par module) |

---

## 2. Couleurs & variables CSS

```css
/* variables à ajouter dans shared.css */
--nestjs:        #E0234E;   /* rouge NestJS officiel */
--nestjs-light:  #ff6b8a;
--nestjs-dark:   #b01a3c;
--nestjs-bg:     rgba(224,35,78,0.08);
--glow-nestjs:   0 0 24px rgba(224,35,78,0.28);

--typescript:    #3178c6;   /* bleu TypeScript officiel */
--ts-light:      #5ba0e0;
--glow-ts:       0 0 24px rgba(49,120,198,0.22);

--typeorm:       #e8271a;   /* TypeORM rouge */
--passport:      #34d058;   /* vert Passport */
--swagger:       #49cc90;   /* vert Swagger */
--graphql:       #e10098;   /* rose GraphQL */
--redis-color:   #dc382d;   /* rouge Redis */
--ws-color:      #7c3aed;   /* violet WebSockets */
```

### Hero gradient
```css
background: linear-gradient(135deg, #E0234E 0%, #ff6b8a 45%, #3178c6 100%);
```

### Bouton principal
```css
.btn-nestjs { color: var(--nestjs); background: rgba(224,35,78,0.08); border-color: rgba(224,35,78,0.28); }
.btn-nestjs:hover { background: rgba(224,35,78,0.16); border-color: var(--nestjs); }
```

### Badges
```css
.badge-nestjs    { background: rgba(224,35,78,0.12);  color: var(--nestjs); }
.badge-typescript{ background: rgba(49,120,198,0.12); color: var(--typescript); }
.badge-typeorm   { background: rgba(232,39,26,0.10);  color: var(--typeorm); }
.badge-swagger   { background: rgba(73,204,144,0.10); color: var(--swagger); }
```

---

## 3. Structure des fichiers à générer (ordre strict)

```
formation-nestjs/
├── PROMPT.md                          ← déjà créé
├── shared.css                         ← step 1
├── shared.js                          ← step 2
├── index.html                         ← step 3
│
├── quiz/
│   ├── data.js                        ← step 4
│   ├── index.html                     ← step 5
│   └── quiz.html                      ← step 6
│
├── 01-typescript-nestjs-bootstrap/
│   ├── cours.html                     ← step 7
│   ├── exercices.md                   ← step 8
│   └── mini-projet/index.html         ← step 9
│
├── 02-controllers-routes-providers/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
├── 03-modules-dependency-injection/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
├── 04-typeorm-database/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
├── 05-validation-pipes-dto/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
├── 06-auth-guards-jwt/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
├── 07-interceptors-filters-middleware/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
├── 08-websockets-events-queues/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
├── 09-testing-unit-e2e/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
├── 10-deploiement-docker-cicd/
│   ├── cours.html
│   ├── exercices.md
│   └── mini-projet/index.html
│
└── projet-final/
    └── index.html
```

---

## 4. index.html — page d'accueil formation

### Header
```html
<span class="header-title">🚀 Formation NestJS Backend</span>
```

### Hero
```html
<h1 class="hero-title">🚀 Formation NestJS Backend TypeScript</h1>
<p class="hero-sub">Architecture modulaire, TypeORM, Guards, Intercepteurs, WebSockets et déploiement professionnel.</p>
```

### Statistiques
| Stat | Valeur |
|------|--------|
| Modules | 10 |
| Mini-projets | 10 |
| Questions QCM | 100 |
| Durée | ~20h |

### LocalStorage key
```js
var STORAGE_KEY = 'formation-nestjs-progress';
```

### Sections de modules

**Fondamentaux (modules 01–03)**
```
01 — 🏗️ TypeScript & Bootstrap    → 01-typescript-nestjs-bootstrap/cours.html
02 — 🛣️ Controllers & Providers   → 02-controllers-routes-providers/cours.html
03 — 📦 Modules & DI               → 03-modules-dependency-injection/cours.html
```

**Intermédiaire (modules 04–06)**
```
04 — 🗄️ TypeORM & Database        → 04-typeorm-database/cours.html
05 — ✅ Validation & Pipes & DTOs  → 05-validation-pipes-dto/cours.html
06 — 🔐 Auth, Guards & JWT         → 06-auth-guards-jwt/cours.html
```

**Avancé (modules 07–10)**
```
07 — 🔁 Interceptors, Filters & Middleware  → 07-interceptors-filters-middleware/cours.html
08 — ⚡ WebSockets, Events & Queues         → 08-websockets-events-queues/cours.html
09 — 🧪 Testing Unit & E2E                  → 09-testing-unit-e2e/cours.html
10 — 🐳 Déploiement Docker & CI/CD          → 10-deploiement-docker-cicd/cours.html
```

---

## 5. Quiz — IDs et données

### Variable globale
```js
var QUIZ_DATA_NS = { ... };
```

### STORAGE_PREFIX
```js
var STORAGE_PREFIX = 'nestjs-quiz-result-';
```

### MODULES_VALIDES
```js
var MODULES_VALIDES = new Set(['NS01','NS02','NS03','NS04','NS05','NS06','NS07','NS08','NS09','NS10','NSFINAL']);
```

### CONFETTI_COLORS
```js
var CONFETTI_COLORS = ['#E0234E','#ff6b8a','#3178c6','#5ba0e0','#34d058','#49cc90'];
```

### IDs et emojis des modules
| ID | Emoji | Titre |
|----|-------|-------|
| NS01 | 🏗️ | TypeScript & NestJS Bootstrap |
| NS02 | 🛣️ | Controllers, Routes & Providers |
| NS03 | 📦 | Modules & Dependency Injection |
| NS04 | 🗄️ | TypeORM & Base de données |
| NS05 | ✅ | Validation, Pipes & DTOs |
| NS06 | 🔐 | Authentication, Guards & JWT |
| NS07 | 🔁 | Interceptors, Filters & Middleware |
| NS08 | ⚡ | WebSockets, Events & Queues |
| NS09 | 🧪 | Testing Unit & E2E |
| NS10 | 🐳 | Déploiement Docker & CI/CD |
| NSFINAL | 🏆 | QCM Final NestJS |

### Couleurs des modules dans data.js
```js
NS01: '#3178c6'    (TypeScript bleu)
NS02: '#E0234E'    (NestJS rouge)
NS03: '#7c3aed'    (violet — DI)
NS04: '#e8271a'    (TypeORM rouge)
NS05: '#34d058'    (vert — validation)
NS06: '#f59e0b'    (ambre — sécurité)
NS07: '#14b8a6'    (teal — interceptors)
NS08: '#7c3aed'    (violet — WebSockets)
NS09: '#3fb950'    (vert — tests)
NS10: '#0db7ed'    (bleu Docker)
NSFINAL: '#f78166' (rouge-orange)
```

---

## 6. Distribution des réponses QCM — RÈGLE CRITIQUE

**JAMAIS toutes les réponses à la même position.**
Chaque tableau `answer` doit utiliser les valeurs 0, 1, 2, 3 de façon distribuée.
`answer` = index 0-based de la bonne réponse dans `choices[]`.

### Distribution par module (10 questions chacun)
```
NS01: [2, 0, 3, 1, 2, 0, 3, 1, 0, 2]
NS02: [1, 3, 0, 2, 1, 3, 2, 0, 1, 3]
NS03: [0, 2, 1, 3, 0, 3, 1, 2, 0, 3]
NS04: [3, 1, 0, 2, 3, 0, 2, 1, 3, 0]
NS05: [2, 0, 3, 1, 2, 1, 0, 3, 2, 1]
NS06: [1, 3, 2, 0, 1, 3, 0, 2, 1, 0]
NS07: [0, 2, 3, 1, 0, 2, 3, 0, 1, 2]
NS08: [3, 1, 0, 2, 3, 1, 2, 0, 3, 1]
NS09: [1, 0, 3, 2, 1, 0, 3, 2, 1, 0]
NS10: [2, 3, 1, 0, 2, 3, 0, 1, 2, 3]
NSFINAL: [0, 2, 1, 3, 0, 2, 3, 1, 0, 2]
```

---

## 7. Questions QCM complètes

### NS01 — TypeScript & NestJS Bootstrap
Answers: [2, 0, 3, 1, 2, 0, 3, 1, 0, 2]

**Q1** (answer: 2 → C)
```
q: "Quelle commande installe NestJS CLI globalement ?"
choices: [
  "npm install nestjs",
  "npm install @nestjs/cli",
  "npm install -g @nestjs/cli",
  "npx create-nest-app"
]
expl: "La CLI NestJS s'installe globalement avec npm install -g @nestjs/cli, puis on crée un projet avec 'nest new mon-projet'."
```

**Q2** (answer: 0 → A)
```
q: "En TypeScript, que signifie l'opérateur '??' ?"
choices: [
  "Nullish coalescing : retourne la valeur de droite si gauche est null/undefined",
  "Optional chaining : accès sécurisé à une propriété",
  "Type assertion : force un type",
  "Non-null assertion : indique que la valeur n'est pas null"
]
expl: "?? est le nullish coalescing operator. Il retourne le membre droit si le gauche est null ou undefined (contrairement à || qui réagit aussi aux falsy values)."
```

**Q3** (answer: 3 → D)
```
q: "Quel décorateur NestJS marque une classe comme contrôleur ?"
choices: [
  "@Injectable()",
  "@Module()",
  "@Component()",
  "@Controller()"
]
expl: "@Controller() marque une classe comme contrôleur HTTP NestJS. @Injectable() est pour les providers, @Module() pour les modules."
```

**Q4** (answer: 1 → B)
```
q: "Qu'est-ce qu'une interface TypeScript ?"
choices: [
  "Une classe abstraite avec implémentation partielle",
  "Un contrat de structure — définit la forme d'un objet sans implémentation",
  "Un enum de valeurs constantes",
  "Un type primitif étendu"
]
expl: "Une interface TypeScript définit un contrat de forme (shape) pour les objets. Elle n'existe qu'à la compilation et disparaît au runtime JS."
```

**Q5** (answer: 2 → C)
```
q: "Dans NestJS, quel fichier est le point d'entrée de l'application ?"
choices: [
  "app.module.ts",
  "app.controller.ts",
  "main.ts",
  "nest-cli.json"
]
expl: "main.ts est le bootstrap file. Il crée l'application via NestFactory.create(AppModule) et lance le serveur avec app.listen()."
```

**Q6** (answer: 0 → A)
```
q: "Quelle est la différence entre 'type' et 'interface' en TypeScript ?"
choices: [
  "'interface' peut être étendue via declaration merging, 'type' non",
  "'type' est plus performant que 'interface' à l'exécution",
  "'interface' ne peut pas représenter les unions de types",
  "Il n'y a aucune différence pratique"
]
expl: "La principale différence : les interfaces supportent le declaration merging (on peut redéclarer la même interface pour l'étendre). Les types alias peuvent aussi représenter des unions, intersections, primitives."
```

**Q7** (answer: 3 → D)
```
q: "Que fait le décorateur @Injectable() dans NestJS ?"
choices: [
  "Marque la classe comme un module",
  "Injecte automatiquement les dépendances dans le constructeur",
  "Rend la classe disponible dans les templates",
  "Marque la classe comme un provider géré par le conteneur DI"
]
expl: "@Injectable() signale au conteneur DI de NestJS que la classe peut être instanciée et injectée. Sans ce décorateur, la classe ne peut pas être utilisée comme provider."
```

**Q8** (answer: 1 → B)
```
q: "Qu'est-ce que le 'strict mode' TypeScript active principalement ?"
choices: [
  "Seulement la vérification des types de retour",
  "Un ensemble de flags incluant strictNullChecks, noImplicitAny, etc.",
  "La compilation vers ES5 uniquement",
  "Les imports ES Modules obligatoires"
]
expl: "strict: true active un ensemble de flags de vérification : strictNullChecks, noImplicitAny, strictFunctionTypes, strictPropertyInitialization, etc."
```

**Q9** (answer: 0 → A)
```
q: "Comment créer un nouveau module avec la CLI NestJS ?"
choices: [
  "nest generate module users",
  "nest create module users",
  "nest make:module users",
  "nest add module users"
]
expl: "'nest generate module users' (ou 'nest g mo users') crée users.module.ts avec la structure correcte et l'ajoute automatiquement dans AppModule."
```

**Q10** (answer: 2 → C)
```
q: "Que sont les 'generics' TypeScript ?"
choices: [
  "Des interfaces pour les types primitifs uniquement",
  "Des décorateurs appliqués aux classes génériques",
  "Des paramètres de type qui rendent le code réutilisable pour différents types",
  "Des fonctions qui acceptent n'importe quel argument"
]
expl: "Les generics permettent de créer des composants (fonctions, classes, interfaces) qui fonctionnent avec différents types. Ex: Array<T>, Promise<T>, Repository<Entity>."
```

---

### NS02 — Controllers, Routes & Providers
Answers: [1, 3, 0, 2, 1, 3, 2, 0, 1, 3]

**Q1** (answer: 1 → B)
```
q: "Quel décorateur NestJS gère les requêtes HTTP GET ?"
choices: [
  "@HttpGet()",
  "@Get()",
  "@Route('GET')",
  "@GetRequest()"
]
expl: "@Get() est le décorateur NestJS pour les méthodes HTTP GET. Il existe aussi @Post(), @Put(), @Patch(), @Delete(), @Options(), @Head()."
```

**Q2** (answer: 3 → D)
```
q: "Comment extraire un paramètre de route ':id' dans un controller NestJS ?"
choices: [
  "@RouteParam('id') id: string",
  "@Param id: string",
  "request.params.id",
  "@Param('id') id: string"
]
expl: "@Param('id') est le décorateur NestJS pour extraire un paramètre de route. L'équivalent Express serait req.params.id."
```

**Q3** (answer: 0 → A)
```
q: "Dans NestJS, qu'est-ce qu'un 'Provider' ?"
choices: [
  "Toute classe annotée @Injectable() que NestJS peut instancier et injecter",
  "Un composant React réutilisable",
  "Un middleware HTTP",
  "Un module de configuration"
]
expl: "Un Provider est une classe @Injectable() gérée par le conteneur DI. Services, repositories, factories, helpers — tous sont des providers injectables."
```

**Q4** (answer: 2 → C)
```
q: "Comment récupérer le body d'une requête POST dans NestJS ?"
choices: [
  "@Body request: Request",
  "@PostBody() data: CreateDto",
  "@Body() createDto: CreateDto",
  "@RequestBody() dto: CreateDto"
]
expl: "@Body() permet d'extraire le corps de la requête. On peut aussi extraire une propriété spécifique : @Body('email') email: string."
```

**Q5** (answer: 1 → B)
```
q: "Quel code HTTP retourne par défaut @Post() dans NestJS ?"
choices: [
  "200 OK",
  "201 Created",
  "204 No Content",
  "202 Accepted"
]
expl: "NestJS retourne 201 Created par défaut pour les méthodes @Post(). Pour toutes les autres méthodes (GET, PUT, PATCH, DELETE), le défaut est 200 OK."
```

**Q6** (answer: 3 → D)
```
q: "Comment changer le code de statut HTTP d'une réponse dans NestJS ?"
choices: [
  "@Status(204)",
  "@Response(204)",
  "@Http(204)",
  "@HttpCode(204)"
]
expl: "@HttpCode(204) change le code de statut. On peut aussi utiliser @Res() pour accéder à la réponse Express/Fastify directement, mais cela couple le code au framework HTTP."
```

**Q7** (answer: 2 → C)
```
q: "Comment injecter un service dans un contrôleur NestJS ?"
choices: [
  "Via @Inject() sur la propriété publique",
  "En important directement la classe",
  "Via le constructeur avec le service comme paramètre typé",
  "Via @Autowire() sur le constructeur"
]
expl: "NestJS injecte les dépendances via le constructeur (constructor injection). Il suffit de typer le paramètre avec la classe du service — NestJS résout automatiquement l'instance."
```

**Q8** (answer: 0 → A)
```
q: "À quoi sert @Query() dans un contrôleur NestJS ?"
choices: [
  "Extraire les query string params (?key=value) de la requête",
  "Effectuer une requête SQL directement",
  "Injecter le QueryBus CQRS",
  "Accéder aux paramètres de route"
]
expl: "@Query() extrait les query string parameters. Ex: GET /articles?page=2&limit=10 → @Query('page') page: number. @Param() est pour les paramètres de route /:id."
```

**Q9** (answer: 1 → B)
```
q: "Que représente le scope 'REQUEST' dans NestJS ?"
choices: [
  "Le provider est singleton partagé par toute l'application",
  "Une nouvelle instance est créée pour chaque requête HTTP",
  "Le provider est recréé à chaque injection",
  "Le provider n'est disponible que dans le module où il est déclaré"
]
expl: "Scope.REQUEST crée une nouvelle instance du provider pour chaque requête. Scope.DEFAULT (singleton) est recommandé par défaut — Scope.REQUEST a un impact sur les performances."
```

**Q10** (answer: 3 → D)
```
q: "Comment retourner un objet JSON avec un status 404 depuis un controller NestJS ?"
choices: [
  "return { status: 404, message: 'Not Found' }",
  "res.status(404).json({ message: 'Not Found' })",
  "return new JsonResponse(404, { message: 'Not Found' })",
  "throw new NotFoundException('Not Found')"
]
expl: "NestJS recommande de lancer des exceptions HTTP via throw new NotFoundException(). NestJS les convertit automatiquement en réponses JSON avec le bon code HTTP."
```

---

### NS03 — Modules & Dependency Injection
Answers: [0, 2, 1, 3, 0, 3, 1, 2, 0, 3]

**Q1** (answer: 0 → A)
```
q: "Que contient obligatoirement un @Module() NestJS ?"
choices: [
  "Un objet de métadonnées avec controllers, providers, imports, exports",
  "Une classe avec des méthodes HTTP",
  "Un fichier de configuration YAML",
  "Une connexion à la base de données"
]
expl: "Un @Module() NestJS prend un objet avec 4 propriétés optionnelles : imports (modules externes), controllers, providers (services), exports (providers accessibles aux autres modules)."
```

**Q2** (answer: 2 → C)
```
q: "À quoi sert la propriété 'exports' d'un @Module() ?"
choices: [
  "Exporter les fichiers TypeScript compilés",
  "Publier le module sur npm",
  "Rendre des providers disponibles pour les modules qui importent ce module",
  "Exposer les routes du module publiquement"
]
expl: "exports liste les providers que les autres modules peuvent utiliser en important ce module. Sans export, un provider reste privé au module où il est déclaré."
```

**Q3** (answer: 1 → B)
```
q: "Qu'est-ce qu'un 'Dynamic Module' NestJS ?"
choices: [
  "Un module qui se charge paresseusement (lazy loading)",
  "Un module qui retourne sa configuration via une méthode statique (forRoot, forFeature, register)",
  "Un module généré automatiquement par la CLI",
  "Un module qui change de comportement selon l'environnement"
]
expl: "Les Dynamic Modules exposent des méthodes statiques (forRoot(), forFeature(), register()) qui retournent le module avec sa configuration. Exemple : TypeOrmModule.forFeature([User])."
```

**Q4** (answer: 3 → D)
```
q: "Qu'est-ce que le conteneur DI 'résout' lors du démarrage de l'application ?"
choices: [
  "Les imports npm manquants",
  "Les conflits de versions de packages",
  "Les fichiers de configuration .env",
  "Le graphe de dépendances entre tous les providers et modules"
]
expl: "Au démarrage, le conteneur DI de NestJS construit le graphe complet des dépendances, instancie les providers dans le bon ordre et gère les singletons. Les dépendances circulaires sont détectées à ce stade."
```

**Q5** (answer: 0 → A)
```
q: "À quoi sert '@Global()' sur un module NestJS ?"
choices: [
  "Rendre les providers du module accessibles partout sans import explicite",
  "Rendre le module disponible sur npm",
  "Désactiver l'encapsulation du module",
  "Créer un module partagé entre microservices"
]
expl: "@Global() rend les exports du module accessibles dans toute l'application sans avoir besoin de l'importer dans chaque module. À utiliser avec parcimonie (DatabaseModule, ConfigModule)."
```

**Q6** (answer: 3 → D)
```
q: "Comment injecter un token de valeur (string, number, objet) dans NestJS ?"
choices: [
  "@InjectValue('MY_TOKEN') value: string",
  "@Value('MY_TOKEN') value: string",
  "Via le constructeur avec le type string directement",
  "@Inject('MY_TOKEN') value: string"
]
expl: "@Inject('MY_TOKEN') permet d'injecter des providers non-classe (valeurs, factories). Le token doit être déclaré dans les providers du module : { provide: 'MY_TOKEN', useValue: 42 }."
```

**Q7** (answer: 1 → B)
```
q: "Quelle est la différence entre 'useClass', 'useValue' et 'useFactory' dans un provider ?"
choices: [
  "Ce sont trois syntaxes identiques pour injecter des classes",
  "useClass instancie une classe, useValue injecte une valeur statique, useFactory appelle une fonction pour créer le provider",
  "useFactory est déprécié depuis NestJS 9",
  "useValue et useFactory sont identiques"
]
expl: "Les 3 formes de provider : useClass (instancie la classe), useValue (valeur statique — config, constante), useFactory (fonction qui crée la valeur, peut être async et avoir des inject[])."
```

**Q8** (answer: 2 → C)
```
q: "Qu'est-ce que 'forwardRef()' résout dans NestJS ?"
choices: [
  "Les imports de modules distants via HTTP",
  "Les dépendances optionnelles",
  "Les dépendances circulaires entre deux providers ou modules",
  "Le lazy loading des modules"
]
expl: "forwardRef() résout les dépendances circulaires (A dépend de B, B dépend de A). C'est une béquille — si possible, revoir l'architecture pour éliminer les cycles."
```

**Q9** (answer: 0 → A)
```
q: "À quoi sert 'ConfigModule.forRoot()' dans NestJS ?"
choices: [
  "Charger les variables d'environnement du fichier .env et les rendre injectables via ConfigService",
  "Configurer les routes de l'application",
  "Initialiser la connexion à la base de données",
  "Générer le fichier de configuration TypeScript"
]
expl: "ConfigModule.forRoot() (du package @nestjs/config) charge .env, valide les variables et expose ConfigService pour les injecter n'importe où : constructor(private config: ConfigService) {}."
```

**Q10** (answer: 3 → D)
```
q: "Comment créer un 'alias' pour un provider existant dans NestJS ?"
choices: [
  "{ provide: 'ALIAS', useClass: MyService }",
  "{ provide: 'ALIAS', useValue: MyService }",
  "{ provide: 'ALIAS', extend: MyService }",
  "{ provide: 'ALIAS', useExisting: MyService }"
]
expl: "useExisting crée un alias — l'injection de 'ALIAS' et MyService pointent vers la même instance singleton. Utile pour les migrations d'interface ou les abstractions."
```

---

### NS04 — TypeORM & Base de données
Answers: [3, 1, 0, 2, 3, 0, 2, 1, 3, 0]

**Q1** (answer: 3 → D)
```
q: "Comment déclarer une entité TypeORM dans NestJS ?"
choices: [
  "@Table('users') class User {}",
  "@DatabaseEntity class User {}",
  "@Model() class User {}",
  "@Entity() class User {}"
]
expl: "@Entity() de TypeORM marque une classe comme entité (table). On peut préciser le nom de table : @Entity('users'). Chaque propriété est une colonne annotée @Column()."
```

**Q2** (answer: 1 → B)
```
q: "Quel décorateur TypeORM crée une clé primaire auto-incrémentée ?"
choices: [
  "@Id() @AutoIncrement()",
  "@PrimaryGeneratedColumn()",
  "@PrimaryKey('auto')",
  "@Column({ primary: true, generated: true })"
]
expl: "@PrimaryGeneratedColumn() crée une colonne ID entière auto-incrémentée. Pour un UUID : @PrimaryGeneratedColumn('uuid'). @PrimaryColumn() pour une PK manuelle."
```

**Q3** (answer: 0 → A)
```
q: "Comment injecter un Repository TypeORM dans un service NestJS ?"
choices: [
  "@InjectRepository(User) private userRepo: Repository<User>",
  "@Inject(UserRepository) private userRepo: UserRepository",
  "@Repository(User) private userRepo: Repository<User>",
  "private userRepo = getRepository(User)"
]
expl: "@InjectRepository(User) injecte le repository générique de TypeORM pour l'entité User. TypeOrmModule.forFeature([User]) doit être importé dans le module."
```

**Q4** (answer: 2 → C)
```
q: "Quelle relation TypeORM relie une colonne à une autre table avec une FK ?"
choices: [
  "@HasMany()",
  "@BelongsTo()",
  "@ManyToOne()",
  "@ForeignKey()"
]
expl: "@ManyToOne() + @OneToMany() gèrent la relation 1-N. La FK est dans l'entité @ManyToOne. @OneToOne() pour 1-1, @ManyToMany() pour N-N."
```

**Q5** (answer: 3 → D)
```
q: "Comment exécuter une migration TypeORM ?"
choices: [
  "npx typeorm db:migrate",
  "npm run migrate:up",
  "nest migration:run",
  "npx typeorm-ts-node-commonjs migration:run -d src/data-source.ts"
]
expl: "La commande pour TypeORM 0.3+ avec ts-node est 'npx typeorm-ts-node-commonjs migration:run -d src/data-source.ts'. Le fichier data-source.ts expose la DataSource de configuration."
```

**Q6** (answer: 0 → A)
```
q: "Qu'est-ce qu'une 'DataSource' dans TypeORM 0.3+ ?"
choices: [
  "L'objet de configuration de la connexion BDD, remplace Connection",
  "Un service NestJS pour les requêtes SQL brutes",
  "Un repository générique pour toutes les entités",
  "Un décorateur pour les méthodes asynchrones"
]
expl: "DataSource remplace Connection depuis TypeORM 0.3. Elle encapsule la configuration (type, host, port, entities, migrations) et s'initialise avec dataSource.initialize()."
```

**Q7** (answer: 2 → C)
```
q: "Comment faire une jointure avec TypeORM QueryBuilder ?"
choices: [
  "repo.find({ join: { alias: 'user', leftJoin: { posts: 'user.posts' } } })",
  "repo.query('SELECT * FROM users LEFT JOIN posts ON ...')",
  "repo.createQueryBuilder('user').leftJoinAndSelect('user.posts', 'post')",
  "repo.findWith({ include: ['posts'] })"
]
expl: "QueryBuilder : createQueryBuilder('user').leftJoinAndSelect('user.posts', 'post') charge les posts en même temps. leftJoin() sans Select ne charge pas les données."
```

**Q8** (answer: 1 → B)
```
q: "À quoi sert le décorateur @BeforeInsert() dans TypeORM ?"
choices: [
  "Valider l'entité avant insertion",
  "Exécuter une méthode sur l'entité juste avant qu'elle soit sauvegardée pour la première fois",
  "Définir une valeur par défaut pour une colonne",
  "Créer un index sur la colonne"
]
expl: "@BeforeInsert() est un lifecycle hook TypeORM exécuté avant chaque INSERT. Utile pour hasher un mot de passe, générer un slug, etc. Existe aussi @BeforeUpdate, @AfterLoad, @AfterInsert."
```

**Q9** (answer: 3 → D)
```
q: "Quelle option TypeORM charge automatiquement les relations d'une entité ?"
choices: [
  "{ autoLoad: true } sur le @Column",
  "{ fetch: 'EAGER' } sur la relation",
  "{ lazy: false } sur la DataSource",
  "{ eager: true } dans les options de la relation"
]
expl: "{ eager: true } dans @OneToMany, @ManyToOne, etc. charge automatiquement la relation dans chaque find(). Attention aux performances — préférer les jointures explicites en production."
```

**Q10** (answer: 0 → A)
```
q: "Comment créer une migration automatiquement depuis les changements d'entités ?"
choices: [
  "npx typeorm-ts-node-commonjs migration:generate src/migrations/NomMigration -d src/data-source.ts",
  "nest generate migration NomMigration",
  "npx typeorm migration:create NomMigration",
  "npm run typeorm:diff"
]
expl: "migration:generate compare le schéma actuel de la BDD avec les entités et génère le fichier de migration SQL correspondant. migration:create crée un fichier vide."
```

---

### NS05 — Validation, Pipes & DTOs
Answers: [2, 0, 3, 1, 2, 1, 0, 3, 2, 1]

**Q1** (answer: 2 → C)
```
q: "Quel package NestJS active la validation automatique des DTOs ?"
choices: [
  "@nestjs/forms",
  "@nestjs/dto-validator",
  "class-validator + class-transformer",
  "joi + @nestjs/joi"
]
expl: "class-validator fournit les décorateurs (@IsEmail, @IsNotEmpty...) et class-transformer transforme le plain object en instance de classe. NestJS les intègre via ValidationPipe."
```

**Q2** (answer: 0 → A)
```
q: "Comment activer la validation globale dans NestJS ?"
choices: [
  "app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))",
  "app.enableValidation()",
  "@UseValidation() sur AppModule",
  "app.setGlobalValidation(new ValidationPipe())"
]
expl: "app.useGlobalPipes(new ValidationPipe()) active la validation sur tous les endpoints. L'option whitelist: true supprime les propriétés non décorées. transform: true convertit les types automatiquement."
```

**Q3** (answer: 3 → D)
```
q: "Qu'est-ce qu'un DTO (Data Transfer Object) dans NestJS ?"
choices: [
  "Un objet de configuration de la base de données",
  "Un décorateur pour les méthodes de controller",
  "Une entité TypeORM allégée",
  "Une classe qui définit la forme et la validation des données d'entrée"
]
expl: "Un DTO définit la structure attendue des données (body, query). Il sépare la couche HTTP de la couche domaine. create-dto.ts pour la création, update-dto.ts (PartialType) pour la mise à jour."
```

**Q4** (answer: 1 → B)
```
q: "Quel décorateur class-validator vérifie qu'une chaîne est un email valide ?"
choices: [
  "@Email()",
  "@IsEmail()",
  "@ValidEmail()",
  "@EmailValidator()"
]
expl: "@IsEmail() de class-validator valide le format email. Autres décorateurs courants : @IsNotEmpty(), @IsString(), @IsInt(), @MinLength(8), @IsOptional(), @IsEnum(MyEnum)."
```

**Q5** (answer: 2 → C)
```
q: "Comment créer un DTO de mise à jour avec tous les champs optionnels depuis CreateDto ?"
choices: [
  "class UpdateDto extends CreateDto { @Optional() }"
  ,
  "Déclarer chaque champ avec ? dans UpdateDto",
  "class UpdateDto extends PartialType(CreateDto) {}",
  "class UpdateDto implements Partial<CreateDto> {}"
]
expl: "PartialType(CreateDto) de @nestjs/mapped-types génère automatiquement un DTO avec tous les champs de CreateDto rendus optionnels. Il préserve aussi les contraintes de validation."
```

**Q6** (answer: 1 → B)
```
q: "Qu'est-ce qu'un 'Pipe' NestJS ?"
choices: [
  "Un middleware qui transforme les requêtes HTTP",
  "Un opérateur qui transforme ou valide les données avant qu'elles atteignent le handler",
  "Un service qui gère les streams de données",
  "Un décorateur pour les méthodes asynchrones"
]
expl: "Les Pipes transforment (ex: string → number) ou valident les données. Ils s'exécutent avant les route handlers. Pipes built-in : ValidationPipe, ParseIntPipe, ParseUUIDPipe, DefaultValuePipe."
```

**Q7** (answer: 0 → A)
```
q: "Comment valider qu'un paramètre de route est un entier positif ?"
choices: [
  "@Param('id', ParseIntPipe) id: number",
  "@Param('id') @IsInt() id: number",
  "@IntParam('id') id: number",
  "@Param('id', { type: 'int' }) id: number"
]
expl: "ParseIntPipe transforme le string du paramètre de route en number et lance une BadRequestException si la conversion échoue. Équivalent pour UUID : ParseUUIDPipe."
```

**Q8** (answer: 3 → D)
```
q: "Que fait l'option 'whitelist: true' de ValidationPipe ?"
choices: [
  "N'autorise que les requêtes HTTPS",
  "Valide uniquement les champs obligatoires",
  "Ajoute tous les champs dans une whitelist de logs",
  "Supprime les propriétés du body qui n'ont pas de décorateur de validation dans le DTO"
]
expl: "whitelist: true supprime silencieusement les propriétés non décorées. forbidNonWhitelisted: true en plus lance une erreur si des champs inconnus sont envoyés (protection contre la sur-publication)."
```

**Q9** (answer: 2 → C)
```
q: "Comment créer un Pipe personnalisé dans NestJS ?"
choices: [
  "Étendre AbstractPipe et implémenter execute()",
  "Créer un @Injectable() avec une méthode handle()",
  "Créer une classe @Injectable() qui implémente PipeTransform avec la méthode transform()",
  "Utiliser @Pipe() et implémenter validate()"
]
expl: "Un Pipe personnalisé implémente PipeTransform<T, R> avec la méthode transform(value: T, metadata: ArgumentMetadata): R. Il peut lancer BadRequestException en cas d'erreur."
```

**Q10** (answer: 1 → B)
```
q: "Dans class-validator, que fait @IsOptional() ?"
choices: [
  "Rend le champ optionnel dans TypeScript",
  "Ignore les autres validateurs si la valeur est null ou undefined",
  "Crée une valeur par défaut automatique",
  "Saute la validation si le champ est vide"
]
expl: "@IsOptional() indique que si la valeur est null/undefined, les autres décorateurs de validation sont ignorés. La propriété peut donc être absente sans erreur."
```

---

### NS06 — Authentication, Guards & JWT
Answers: [1, 3, 2, 0, 1, 3, 0, 2, 1, 0]

**Q1** (answer: 1 → B)
```
q: "Quel package NestJS gère l'authentification via stratégies (JWT, Local, OAuth) ?"
choices: [
  "@nestjs/security",
  "@nestjs/passport",
  "@nestjs/auth",
  "@nestjs/identity"
]
expl: "@nestjs/passport intègre Passport.js dans NestJS. On implémente des stratégies (passport-local, passport-jwt) et NestJS les enregistre via PassportStrategy."
```

**Q2** (answer: 3 → D)
```
q: "Qu'est-ce qu'un Guard NestJS ?"
choices: [
  "Un middleware qui log les requêtes",
  "Un décorateur qui protège les propriétés d'une classe",
  "Un intercepteur qui filtre les réponses",
  "Un opérateur qui détermine si une requête peut atteindre le route handler"
]
expl: "Un Guard implémente CanActivate et retourne true/false (ou Promise/Observable). Il s'exécute après les middlewares mais avant les intercepteurs. Utilisé pour l'authentification et l'autorisation."
```

**Q3** (answer: 2 → C)
```
q: "Comment appliquer un Guard à toute une application NestJS ?"
choices: [
  "@UseGuards(AuthGuard) sur AppModule",
  "app.use(new AuthGuard())",
  "app.useGlobalGuards(new JwtAuthGuard())",
  "@GlobalGuard(JwtAuthGuard) dans main.ts"
]
expl: "app.useGlobalGuards(new JwtAuthGuard()) applique le guard à tous les endpoints. Pour l'appliquer à un seul controller/method : @UseGuards(JwtAuthGuard)."
```

**Q4** (answer: 0 → A)
```
q: "Dans un JWT, que contient le 'payload' ?"
choices: [
  "Les claims : informations sur l'utilisateur (sub, email, roles) et métadonnées (exp, iat)",
  "La clé secrète de signature",
  "Le header HTTP Authorization",
  "Le hash bcrypt du mot de passe"
]
expl: "Le payload JWT contient les claims : sub (subject = userId), email, roles, iat (issued at), exp (expiration). Il est encodé en Base64 mais PAS chiffré — ne jamais y mettre de données sensibles."
```

**Q5** (answer: 1 → B)
```
q: "Quel décorateur NestJS permet d'accéder à l'utilisateur courant dans un contrôleur ?"
choices: [
  "@CurrentUser()",
  "@Req() req: Request — puis req.user",
  "@AuthUser()",
  "@InjectUser()"
]
expl: "Après authentification Passport, l'utilisateur est disponible via @Req() req: Request — req.user. On peut aussi créer un décorateur custom @CurrentUser() qui encapsule @Req()."
```

**Q6** (answer: 3 → D)
```
q: "Comment rendre un endpoint public quand un guard global est appliqué ?"
choices: [
  "@NoAuth() sur la méthode",
  "@Public() natif NestJS",
  "@Guard(null) sur la méthode",
  "Créer un décorateur @Public() avec SetMetadata et vérifier dans le guard via Reflector"
]
expl: "Pattern classique : @Public() = SetMetadata('isPublic', true). Dans le guard, on vérifie : if (this.reflector.get('isPublic', context.getHandler())) return true."
```

**Q7** (answer: 0 → A)
```
q: "Quelle est la durée d'expiration recommandée pour un access JWT ?"
choices: [
  "15 minutes à 1 heure",
  "7 jours",
  "30 jours",
  "1 an"
]
expl: "Les access tokens JWT doivent avoir une courte durée (15min–1h) car ils ne peuvent pas être révoqués sans liste noire. Le refresh token (7-30 jours) permet de renouveler l'access token."
```

**Q8** (answer: 2 → C)
```
q: "Dans NestJS, que retourne canActivate() d'un Guard pour bloquer une requête ?"
choices: [
  "null",
  "new ForbiddenException()",
  "false",
  "throw new UnauthorizedException()"
]
expl: "canActivate() retourne false pour bloquer (NestJS génère une 403 Forbidden par défaut) ou throw new UnauthorizedException() / ForbiddenException() pour un message d'erreur personnalisé."
```

**Q9** (answer: 1 → B)
```
q: "Quel algorithme est recommandé pour hasher les mots de passe dans NestJS ?"
choices: [
  "sha256",
  "bcrypt (via bcryptjs ou argon2)",
  "md5",
  "aes-256"
]
expl: "bcrypt (ou argon2) sont les algorithmes recommandés car ils sont intentionnellement lents et incluent un salt automatique. Jamais MD5 ou SHA pour les mots de passe."
```

**Q10** (answer: 0 → A)
```
q: "Comment sécuriser un endpoint pour n'autoriser que les admins avec les rôles NestJS ?"
choices: [
  "Créer un RolesGuard qui vérifie les métadonnées @Roles('admin') via Reflector",
  "@AdminOnly() sur la méthode",
  "@UseGuards(AdminGuard) avec AdminGuard natif",
  "if (user.role !== 'admin') throw new ForbiddenException() dans le handler"
]
expl: "Pattern : @Roles('admin') avec SetMetadata + RolesGuard qui vérifie via Reflector. Le guard lit les métadonnées et compare avec les rôles de l'utilisateur courant."
```

---

### NS07 — Interceptors, Filters & Middleware
Answers: [0, 2, 3, 1, 0, 2, 3, 0, 1, 2]

**Q1** (answer: 0 → A)
```
q: "Quel est l'ordre d'exécution dans le pipeline NestJS ?"
choices: [
  "Middleware → Guards → Interceptors (avant) → Pipes → Handler → Interceptors (après) → Exception Filters",
  "Guards → Middleware → Pipes → Handler → Interceptors",
  "Interceptors → Guards → Middleware → Pipes → Handler",
  "Pipes → Guards → Middleware → Handler → Interceptors"
]
expl: "L'ordre NestJS : Middleware → Guards → Interceptors (avant handler) → Pipes → Route Handler → Interceptors (après handler) → Exception Filters (en cas d'erreur)."
```

**Q2** (answer: 2 → C)
```
q: "Quelle interface un Interceptor NestJS doit-il implémenter ?"
choices: [
  "InterceptorInterface",
  "HttpInterceptor",
  "NestInterceptor",
  "RequestInterceptor"
]
expl: "NestInterceptor avec la méthode intercept(context: ExecutionContext, next: CallHandler): Observable<any>. On utilise next.handle() et les opérateurs RxJS (map, tap, catchError, timeout)."
```

**Q3** (answer: 3 → D)
```
q: "Qu'est-ce qu'un Exception Filter dans NestJS ?"
choices: [
  "Un middleware qui filtre les requêtes invalides",
  "Un pipe qui intercepte les erreurs de validation",
  "Un guard qui bloque les exceptions HTTP",
  "Un mécanisme pour capturer et formater les exceptions non gérées"
]
expl: "Les Exception Filters @Catch() interceptent les exceptions et formatent la réponse d'erreur. @Catch(HttpException) pour toutes les erreurs HTTP, @Catch() pour tout attraper."
```

**Q4** (answer: 1 → B)
```
q: "Quelle est la différence entre un Middleware et un Guard NestJS ?"
choices: [
  "Les middlewares sont plus performants que les guards",
  "Le Middleware n'a pas accès au contexte d'exécution (ExecutionContext) ni aux métadonnées du handler",
  "Les guards ne peuvent pas rejeter une requête",
  "Les middlewares s'appliquent uniquement aux routes GET"
]
expl: "Le Middleware Express-style (req, res, next) n'a pas connaissance du handler NestJS ni de ses décorateurs. Les Guards ont accès à ExecutionContext (handler, classe, type de contexte) et aux métadonnées via Reflector."
```

**Q5** (answer: 0 → A)
```
q: "Comment transformer toutes les réponses avec un intercepteur (ex: { data: ... }) ?"
choices: [
  "return next.handle().pipe(map(data => ({ data, success: true })))",
  "return next.handle().transform(data => ({ data }))",
  "return { data: next.handle() }",
  "next.intercept(data => ({ data }))"
]
expl: "On utilise RxJS map() sur l'Observable retourné par next.handle(). C'est le pattern Response Interceptor standard pour envelopper toutes les réponses dans un format uniforme."
```

**Q6** (answer: 2 → C)
```
q: "Que fait un intercepteur avec tap() dans NestJS ?"
choices: [
  "Il transforme les données de la réponse",
  "Il interrompt la chaîne de traitement",
  "Il exécute une action sur les données sans les modifier (logging, métriques)",
  "Il crée un nouveau flux Observable"
]
expl: "tap() effectue un side-effect (log, tracking) sans modifier les données. map() transforme. catchError() gère les erreurs. timeout() annule si trop lent."
```

**Q7** (answer: 3 → D)
```
q: "Comment enregistrer un middleware pour une route spécifique dans NestJS ?"
choices: [
  "@UseMiddleware(LogMiddleware) sur la méthode",
  "app.use('/route', LogMiddleware)",
  "Dans configure() de AppModule avec apply().forRoutes('*')",
  "Dans configure() de NestModule avec apply(LogMiddleware).forRoutes('users')"
]
expl: "Les middlewares fonctionnels ou classiques s'enregistrent dans configure(consumer: MiddlewareConsumer) de @Module() via consumer.apply(Log).forRoutes('users') ou .forRoutes({ path: 'users', method: RequestMethod.GET })."
```

**Q8** (answer: 0 → A)
```
q: "Quel intercepteur NestJS intégré permet d'implémenter du caching simple ?"
choices: [
  "CacheInterceptor de @nestjs/cache-manager",
  "HttpCacheInterceptor",
  "CachingInterceptor de @nestjs/common",
  "NestCache de @nestjs/redis"
]
expl: "CacheInterceptor de @nestjs/cache-manager (couplé à cache-manager et optionnellement redis) met en cache les réponses GET automatiquement. @CacheTTL(300) surcharge la durée."
```

**Q9** (answer: 1 → B)
```
q: "Comment accéder au type de contexte (HTTP, WebSocket, microservice) dans un Guard ?"
choices: [
  "context.getType() retourne un enum ContextType",
  "context.getType<'http' | 'ws' | 'rpc'>() retourne le type sous forme de string",
  "context.isHttp(), context.isWebSocket()",
  "context.protocol"
]
expl: "context.getType<'http' | 'ws' | 'rpc'>() retourne le type de contexte. On peut ensuite basculer entre context.switchToHttp(), context.switchToWs(), context.switchToRpc()."
```

**Q10** (answer: 2 → C)
```
q: "Quel décorateur NestJS applique un Exception Filter à un contrôleur entier ?"
choices: [
  "@Catch(HttpException) sur la classe du controller",
  "@Filter(ErrorFilter) sur la classe du controller",
  "@UseFilters(AllExceptionsFilter) sur la classe du controller",
  "@ExceptionHandler(AllExceptionsFilter) sur la classe"
]
expl: "@UseFilters(new AllExceptionsFilter()) s'applique à un handler ou controller. Pour global : app.useGlobalFilters(new AllExceptionsFilter()). Même pattern que Guards et Interceptors."
```

---

### NS08 — WebSockets, Events & Queues
Answers: [3, 1, 0, 2, 3, 1, 2, 0, 3, 1]

**Q1** (answer: 3 → D)
```
q: "Quel décorateur NestJS crée un gateway WebSocket ?"
choices: [
  "@WebSocket()",
  "@Socket()",
  "@SocketGateway()",
  "@WebSocketGateway()"
]
expl: "@WebSocketGateway() (du package @nestjs/websockets) crée un gateway Socket.io ou ws. On peut préciser le port : @WebSocketGateway(3001) ou le namespace : @WebSocketGateway({ namespace: '/chat' })."
```

**Q2** (answer: 1 → B)
```
q: "Quel décorateur écoute un événement WebSocket entrant dans un Gateway ?"
choices: [
  "@OnMessage('event')",
  "@SubscribeMessage('event')",
  "@Listen('event')",
  "@OnEvent('event')"
]
expl: "@SubscribeMessage('message') décore une méthode du gateway pour écouter l'événement 'message'. Pour écouter les événements internes NestJS (EventEmitter2) : @OnEvent('order.created')."
```

**Q3** (answer: 0 → A)
```
q: "Comment émettre un événement à tous les clients connectés depuis un Gateway ?"
choices: [
  "this.server.emit('event', data)",
  "this.socket.broadcast('event', data)",
  "this.gateway.emit('event', data)",
  "Socket.broadcast(this.server, 'event', data)"
]
expl: "this.server (injecté via @WebSocketServer()) donne accès au serveur Socket.io. server.emit() broadcast à tous. server.to('room').emit() pour une room. socket.emit() pour un client."
```

**Q4** (answer: 2 → C)
```
q: "Quel package NestJS gère les queues de messages (BullMQ) ?"
choices: [
  "@nestjs/messenger",
  "@nestjs/queue",
  "@nestjs/bullmq",
  "@nestjs/worker"
]
expl: "@nestjs/bullmq (ou @nestjs/bull pour l'ancienne version) intègre BullMQ dans NestJS. Il gère les jobs asynchrones avec Redis comme backend. Decorator @Processor() pour les workers."
```

**Q5** (answer: 3 → D)
```
q: "Comment créer un worker de queue avec NestJS BullMQ ?"
choices: [
  "@Worker('queue-name') class MyWorker implements QueueWorker",
  "@Consumer('queue-name') class MyWorker",
  "@JobHandler('queue-name') class MyWorker",
  "@Processor('queue-name') class MyWorker { @Process() async handle(job: Job) {} }"
]
expl: "@Processor('emails') marque la classe comme worker. @Process() (ou @Process('job-name') pour un type spécifique) décore la méthode qui traite les jobs. Accès aux données via job.data."
```

**Q6** (answer: 1 → B)
```
q: "À quoi sert le module EventEmitter2 dans NestJS ?"
choices: [
  "Gérer les événements WebSocket",
  "Émettre et écouter des événements internes à l'application (pattern pub/sub local)",
  "Remplacer RxJS Observables",
  "Gérer les événements DOM"
]
expl: "EventEmitter2 (@nestjs/event-emitter) permet la communication interne découplée : this.eventEmitter.emit('user.created', user). Les listeners : @OnEvent('user.created')."
```

**Q7** (answer: 2 → C)
```
q: "Qu'est-ce que le pattern CQRS dans NestJS ?"
choices: [
  "Command Queue Remote Service — file de messages distants",
  "Continuous Query Response System — polling BDD",
  "Command Query Responsibility Segregation — séparer les lectures des écritures via Commands et Queries",
  "Cache Query Result System — mise en cache automatique"
]
expl: "CQRS (@nestjs/cqrs) sépare Commands (mutations) et Queries (lectures). CommandBus.execute(new CreateUserCommand()) → CommandHandler. QueryBus.execute(new GetUserQuery()) → QueryHandler."
```

**Q8** (answer: 0 → A)
```
q: "Comment rejoindre une room Socket.io depuis un Gateway NestJS ?"
choices: [
  "client.join('room-name') dans @SubscribeMessage",
  "this.server.createRoom('room-name')",
  "@JoinRoom('room-name') sur la méthode",
  "socket.room = 'room-name'"
]
expl: "Dans @SubscribeMessage('join-room'), on accède au client Socket via @ConnectedSocket() client: Socket et on appelle client.join(roomName). Pour quitter : client.leave()."
```

**Q9** (answer: 3 → D)
```
q: "Comment gérer la reconnexion d'un client WebSocket dans NestJS ?"
choices: [
  "@OnReconnect() dans le Gateway",
  "Via le middleware Socket.io reconnection: true",
  "@WebSocketGateway({ autoReconnect: true })",
  "Via @OnGatewayDisconnect et handleDisconnect(client: Socket)"
]
expl: "NestJS expose OnGatewayConnection et OnGatewayDisconnect. handleConnection(client) à la connexion, handleDisconnect(client) à la déconnexion. Utile pour nettoyer les rooms et sessions."
```

**Q10** (answer: 1 → B)
```
q: "Qu'est-ce qu'un 'Job' dans le contexte BullMQ/NestJS ?"
choices: [
  "Une tâche cron planifiée",
  "Un message sérialisé dans Redis avec des données et des options (priority, delay, attempts)",
  "Une connexion WebSocket longue durée",
  "Un microservice NestJS indépendant"
]
expl: "Un Job BullMQ est un objet JSON persisté dans Redis avec ses données (job.data), son statut (waiting, active, completed, failed) et ses options (delay, priority, attempts, backoff)."
```

---

### NS09 — Testing Unit & E2E
Answers: [1, 0, 3, 2, 1, 0, 3, 2, 1, 0]

**Q1** (answer: 1 → B)
```
q: "Quel framework de test est utilisé par défaut dans NestJS ?"
choices: [
  "Mocha + Chai",
  "Jest",
  "Jasmine",
  "Vitest"
]
expl: "NestJS utilise Jest par défaut avec TypeScript. La CLI configure automatiquement jest.config.js, ts-jest et les scripts npm test et test:e2e."
```

**Q2** (answer: 0 → A)
```
q: "Comment créer un module de test NestJS pour les tests unitaires ?"
choices: [
  "Test.createTestingModule({ providers: [UserService, { provide: UserRepository, useValue: mockRepo }] }).compile()",
  "new TestingModule([UserService])",
  "NestTest.boot([UserService])",
  "createMock(UserService)"
]
expl: "Test.createTestingModule() de @nestjs/testing crée un module de test. On y liste les providers avec des mocks pour les dépendances externes (BDD, services tiers)."
```

**Q3** (answer: 3 → D)
```
q: "Comment mocker un service dans un test NestJS avec Jest ?"
choices: [
  "{ provide: UserService, spy: jest.fn() }",
  "new MockUserService()",
  "@Mock(UserService) dans le test",
  "{ provide: UserService, useValue: { findAll: jest.fn() } }"
]
expl: "{ provide: UserService, useValue: { findAll: jest.fn().mockResolvedValue([]) } } injecte un mock. On peut aussi utiliser jest.createMockFromModule() ou @golevelup/ts-jest createMock<T>()."
```

**Q4** (answer: 2 → C)
```
q: "Pour un test E2E NestJS, quelle méthode démarre l'application de test ?"
choices: [
  "app.start()",
  "app.init() sans listen()",
  "await app.init()",
  "NestFactory.create() puis app.listen(3001)"
]
expl: "Dans les tests E2E NestJS, on appelle await app.init() sans app.listen(). Supertest peut ensuite faire des requêtes HTTP via request(app.getHttpServer()).get('/users')."
```

**Q5** (answer: 1 → B)
```
q: "Quelle bibliothèque fait les requêtes HTTP dans les tests E2E NestJS ?"
choices: [
  "axios",
  "supertest",
  "node-fetch",
  "got"
]
expl: "supertest (@types/supertest) permet de faire des requêtes HTTP directement sur le serveur NestJS sans démarrer réellement le port réseau. Intégré par défaut dans les projets NestJS."
```

**Q6** (answer: 0 → A)
```
q: "Comment tester qu'une exception est lancée dans Jest ?"
choices: [
  "await expect(service.method()).rejects.toThrow(NotFoundException)",
  "expect(() => service.method()).throws(NotFoundException)",
  "assert.throws(() => service.method())",
  "expect(service.method()).toThrowError(NotFoundException)"
]
expl: "Pour les fonctions async : await expect(promise).rejects.toThrow(NotFoundException). Pour sync : expect(() => fn()).toThrow(). toThrowError() est déprécié."
```

**Q7** (answer: 3 → D)
```
q: "Qu'est-ce que jest.spyOn() permet de faire ?"
choices: [
  "Créer un mock complet d'une classe",
  "Enregistrer les appels de toutes les méthodes",
  "Remplacer le module entier par un mock",
  "Observer et optionnellement remplacer l'implémentation d'une méthode existante"
]
expl: "jest.spyOn(object, 'method') crée un spy sur une méthode existante. On peut vérifier si elle a été appelée (.toHaveBeenCalled()) et/ou remplacer son implémentation (.mockReturnValue())."
```

**Q8** (answer: 2 → C)
```
q: "Comment vérifier qu'un mock Jest a été appelé avec des arguments spécifiques ?"
choices: [
  "mockFn.wasCalledWith(arg1, arg2)",
  "expect(mockFn).toBeCalledWith(arg1, arg2)",
  "expect(mockFn).toHaveBeenCalledWith(arg1, arg2)",
  "mockFn.assertCalledWith(arg1, arg2)"
]
expl: "expect(mockFn).toHaveBeenCalledWith(arg1, arg2) vérifie les arguments du dernier appel. .toHaveBeenNthCalledWith(1, arg) pour un appel spécifique. .toHaveBeenCalledTimes(n) pour le nombre d'appels."
```

**Q9** (answer: 1 → B)
```
q: "À quoi servent beforeEach et afterEach dans Jest ?"
choices: [
  "Configurer les mocks une seule fois pour tout le fichier de test",
  "Exécuter une fonction avant/après chaque test pour configurer/nettoyer l'état",
  "Définir les données de test partagées",
  "Compiler TypeScript avant les tests"
]
expl: "beforeEach exécute du code avant chaque it(). Utile pour réinitialiser les mocks (jest.clearAllMocks()) ou recréer des instances. afterEach pour le nettoyage (fermer connexions)."
```

**Q10** (answer: 0 → A)
```
q: "Comment activer la couverture de code Jest dans NestJS ?"
choices: [
  "jest --coverage dans package.json scripts ou jest.config : { collectCoverage: true }",
  "npm test --with-coverage",
  "jest.enableCoverage() dans jest.config.js",
  "nest test:coverage"
]
expl: "jest --coverage ou l'option collectCoverage: true dans jest.config.js génère le rapport. coverageDirectory définit le dossier. coverageThreshold force un minimum (ex: branches: 80)."
```

---

### NS10 — Déploiement Docker & CI/CD
Answers: [2, 3, 1, 0, 2, 3, 0, 1, 2, 3]

**Q1** (answer: 2 → C)
```
q: "Qu'est-ce qu'un build Docker multi-stage pour NestJS ?"
choices: [
  "Un Dockerfile avec plusieurs FROM pour différents environnements",
  "Un pipeline CI qui construit plusieurs images en parallèle",
  "Un Dockerfile qui utilise plusieurs étapes FROM pour compiler dans une image et copier le résultat dans une image finale légère",
  "Une configuration Docker Compose avec plusieurs services"
]
expl: "Multi-stage : FROM node:20 AS builder (npm ci + build), puis FROM node:20-alpine AS runner (copie uniquement dist/ et node_modules prod). Image finale ~100MB au lieu de ~500MB."
```

**Q2** (answer: 3 → D)
```
q: "Quel fichier Docker Compose orchestre NestJS + PostgreSQL + Redis ?"
choices: [
  "nest-compose.yml",
  "docker-compose.override.yml uniquement",
  "compose.docker.yml",
  "docker-compose.yml avec services: api, db, redis"
]
expl: "docker-compose.yml définit les services, volumes, réseaux et variables d'environnement. Pour NestJS+PG+Redis : services api (build: .), db (image: postgres:16), redis (image: redis:7-alpine)."
```

**Q3** (answer: 1 → B)
```
q: "Quelle variable d'environnement NestJS contrôle le mode de l'application ?"
choices: [
  "NEST_MODE=production",
  "NODE_ENV=production",
  "APP_ENV=prod",
  "NESTJS_ENV=prod"
]
expl: "NODE_ENV=production est la convention Node.js standard. NestJS l'utilise via ConfigService. En production : désactiver le mode debug, activer OPcache Node, utiliser les logs structurés."
```

**Q4** (answer: 0 → A)
```
q: "Comment gérer les secrets (mots de passe, clés API) dans un déploiement Docker ?"
choices: [
  "Via des variables d'environnement injectées par Docker Compose, Kubernetes Secrets ou un vault (AWS SSM, HashiCorp Vault)",
  "En les hardcodant dans le Dockerfile",
  "Dans un fichier .env commité dans le dépôt git",
  "Via des labels Docker"
]
expl: "Les secrets ne doivent JAMAIS être dans le Dockerfile ou le dépôt git. Docker Compose : env_file: .env.production (ignoré par git). Production : Kubernetes Secrets, AWS SSM Parameter Store, ou HashiCorp Vault."
```

**Q5** (answer: 2 → C)
```
q: "Quelle commande NestJS compile TypeScript pour la production ?"
choices: [
  "npm run ts-build",
  "tsc --prod",
  "npm run build",
  "nest compile --production"
]
expl: "'npm run build' (alias de 'nest build') compile TypeScript avec les optimisations de production dans dist/. Ensuite 'node dist/main.js' démarre l'application sans ts-node."
```

**Q6** (answer: 3 → D)
```
q: "Qu'est-ce que la 'health check' dans le contexte d'un déploiement NestJS ?"
choices: [
  "Un test de charge pour vérifier les performances",
  "Un scan de sécurité automatique",
  "Un audit des dépendances npm",
  "Un endpoint /health qui retourne le statut de l'application et ses dépendances (BDD, Redis)"
]
expl: "@nestjs/terminus fournit HealthCheckModule. GET /health retourne { status: 'ok', info: { database: { status: 'up' } } }. Utilisé par les load balancers et orchestrateurs (Kubernetes liveness/readiness)."
```

**Q7** (answer: 0 → A)
```
q: "Comment configurer NestJS pour utiliser un cluster Node.js multi-core ?"
choices: [
  "Via le module cluster Node.js natif ou @nestjs/microservices avec le transport REDIS",
  "NODE_CLUSTER=true dans les variables d'environnement",
  "nest start --cluster dans la CLI",
  "TypeScript compile automatiquement en multi-thread"
]
expl: "Node.js est single-thread. Pour utiliser tous les cores CPU, on utilise le module cluster natif (fork() un worker par CPU) ou PM2 (ecosystem.config.js : instances: 'max')."
```

**Q8** (answer: 1 → B)
```
q: "Quelle est la commande GitHub Actions pour builder et pusher une image Docker ?"
choices: [
  "actions/docker-build-push@v1",
  "docker/build-push-action@v5 avec docker/login-action@v3",
  "github-actions/docker@latest",
  "actions/container-registry@v2"
]
expl: "Le workflow GitHub Actions standard : docker/login-action (connexion registry) → docker/metadata-action (tags) → docker/build-push-action (build + push). Compatible Docker Hub, GHCR, ECR."
```

**Q9** (answer: 2 → C)
```
q: "Comment exécuter les migrations TypeORM automatiquement au démarrage NestJS ?"
choices: [
  "migrationsRun: true dans TypeOrmModule.forRoot() en production",
  "Appel manuel via CLI dans le Dockerfile CMD",
  "migrationsRun: true dans TypeOrmModule.forRoot() — attention en prod, préférer CLI explicite",
  "TypeORM migre automatiquement sans configuration"
]
expl: "migrationsRun: true exécute les migrations au démarrage. En production, préférer une étape CI/CD séparée ('npx typeorm migration:run') pour contrôler le moment d'exécution."
```

**Q10** (answer: 3 → D)
```
q: "Qu'est-ce que PM2 dans le contexte d'un déploiement NestJS ?"
choices: [
  "Un gestionnaire de packages npm alternatif",
  "Un proxy inverse pour NestJS",
  "Un ORM léger pour Node.js",
  "Un process manager Node.js : restart auto, logs, monitoring, cluster mode"
]
expl: "PM2 gère les processus Node.js en production : restart en cas de crash, clustering multi-core, gestion des logs, monitoring CPU/RAM. Alternatives modernes : Docker + orchestrateur (Kubernetes, ECS)."
```

---

### NSFINAL — QCM Final NestJS (10 questions synthèse)
Answers: [0, 2, 1, 3, 0, 2, 3, 1, 0, 2]

**Q1** (answer: 0 → A)
```
q: "Dans NestJS, dans quel ordre s'exécutent les éléments du pipeline ?"
choices: [
  "Middleware → Guards → Interceptors → Pipes → Handler → Interceptors → Exception Filters",
  "Guards → Middleware → Interceptors → Pipes → Handler",
  "Pipes → Guards → Middleware → Handler → Interceptors",
  "Middleware → Pipes → Guards → Handler → Interceptors"
]
expl: "L'ordre complet NestJS : Middleware (Express) → Guards (CanActivate) → Interceptors (avant) → Pipes → Route Handler → Interceptors (après, RxJS) → Exception Filters (si erreur)."
```

**Q2** (answer: 2 → C)
```
q: "Quelle combinaison de packages NestJS gère l'API REST documentée avec auth JWT ?"
choices: [
  "@nestjs/common + @nestjs/swagger uniquement",
  "@nestjs/passport + @nestjs/jwt + @nestjs/swagger + class-validator",
  "@nestjs/passport + @nestjs/jwt + @nestjs/swagger + class-validator + class-transformer",
  "@nestjs/auth + @nestjs/docs + @nestjs/validate"
]
expl: "Stack complète REST+JWT+Docs+Validation : @nestjs/passport (stratégies auth), @nestjs/jwt (tokens), @nestjs/swagger (OpenAPI), class-validator + class-transformer (DTOs)."
```

**Q3** (answer: 1 → B)
```
q: "Quelle stratégie NestJS/Passport valide les tokens JWT sur chaque requête ?"
choices: [
  "LocalStrategy (username/password)",
  "JwtStrategy avec PassportStrategy(Strategy) qui vérifie le Bearer token",
  "ApiKeyStrategy avec vérification en BDD",
  "SessionStrategy avec cookies"
]
expl: "JwtStrategy étend PassportStrategy(Strategy from passport-jwt). Elle extrait le token Authorization: Bearer, le valide avec la clé secrète et retourne le payload. Activée par @UseGuards(JwtAuthGuard)."
```

**Q4** (answer: 3 → D)
```
q: "Comment NestJS gère-t-il les dépendances circulaires ?"
choices: [
  "Il les résout automatiquement via lazy loading",
  "Il interdit les dépendances circulaires par design",
  "Il utilise un graphe de résolution topologique",
  "Via forwardRef(() => ServiceB) dans l'injection des deux côtés"
]
expl: "forwardRef(() => ServiceB) dans @Inject(forwardRef(() => ServiceB)) + forwardRef(() => ModuleB) dans les imports du module. C'est une solution de contournement — mieux vaut revoir l'architecture."
```

**Q5** (answer: 0 → A)
```
q: "Quel pattern NestJS permet de mapper les exceptions non-NestJS en HttpException ?"
choices: [
  "Un Exception Filter global @Catch() qui attrape tout et retourne une JsonResponse standardisée",
  "ErrorInterceptor qui entoure le handler dans un try/catch",
  "Un middleware de gestion d'erreurs Express",
  "@HttpExceptionMapper() sur le module"
]
expl: "Un @Catch() (sans argument) attrape toutes les exceptions non gérées. Dans catch(exception), on vérifie instanceof HttpException, sinon on retourne 500. C'est le pattern AllExceptionsFilter."
```

**Q6** (answer: 2 → C)
```
q: "Dans TypeORM 0.3, quelle est la bonne façon de démarrer une transaction ?"
choices: [
  "this.dataSource.startTransaction() puis commit()/rollback()",
  "this.entityManager.begin() puis save() puis end()",
  "this.dataSource.transaction(async (manager) => { await manager.save(...) })",
  "@Transaction() sur la méthode du service"
]
expl: "dataSource.transaction(async (manager) => { ... }) exécute le callback dans une transaction. Si une exception est lancée, rollback automatique. Sinon, commit. @Transaction() est déprécié en TypeORM 0.3."
```

**Q7** (answer: 3 → D)
```
q: "Comment déployer une application NestJS en production avec Docker ?"
choices: [
  "npm start dans le conteneur directement",
  "ts-node src/main.ts dans le conteneur",
  "nest start --prod dans le conteneur",
  "npm run build puis node dist/main.js dans un conteneur multi-stage"
]
expl: "Build : npm run build (TypeScript → JavaScript dans dist/). Image finale : node:20-alpine, copie dist/ + node_modules (prod only). CMD: ['node', 'dist/main.js']. Pas de ts-node en production."
```

**Q8** (answer: 1 → B)
```
q: "Quelle est la différence entre @Module imports et providers dans NestJS ?"
choices: [
  "imports liste les services, providers liste les modules",
  "imports intègre d'autres modules (et leurs exports), providers déclare les classes injectables locales",
  "providers est l'ancien nom d'imports",
  "imports et providers sont interchangeables"
]
expl: "imports: [TypeOrmModule, AuthModule] intègre d'autres modules NestJS. providers: [UserService, UserRepository] déclare les providers locaux. controllers: [UserController] pour les contrôleurs."
```

**Q9** (answer: 0 → A)
```
q: "Comment tester un Guard NestJS isolément avec Jest ?"
choices: [
  "Créer un TestingModule avec le Guard, mocker ExecutionContext et Reflector, puis appeler guard.canActivate(mockContext)",
  "Utiliser supertest et vérifier que la route retourne 401",
  "Appeler directement guard.canActivate() sans mock",
  "Les Guards ne peuvent pas être testés unitairement"
]
expl: "Test unitaire d'un Guard : Test.createTestingModule({ providers: [MyGuard, { provide: Reflector, useValue: mockReflector }] }). Créer un mock ExecutionContext avec switchToHttp().getRequest()."
```

**Q10** (answer: 2 → C)
```
q: "Quelle architecture NestJS convient à une application monolithique évolutive vers les microservices ?"
choices: [
  "Une architecture plate avec tous les services dans AppModule",
  "Une architecture basée uniquement sur des classes standalone",
  "Une architecture modulaire Domain-Driven avec un module par domaine métier (UsersModule, OrdersModule...)",
  "Une architecture MVC stricte avec controllers uniquement"
]
expl: "L'architecture modulaire DDD est recommandée : un module par domaine (UsersModule, OrdersModule, ProductsModule). Chaque module est autonome et peut être extrait en microservice si besoin."
```

---

## 8. Contenu des cours par module

### Cours 01 — TypeScript & NestJS Bootstrap
**Sections (#id) :** `#intro` `#typescript-bases` `#decorateurs` `#generics` `#install` `#structure` `#premier-endpoint` `#config`

**Concepts clés à couvrir :**
- TypeScript strict mode, types, interfaces, unions, intersections
- Classes TypeScript : constructor promotion, readonly, access modifiers
- Génériques `<T>` — Array<T>, Promise<T>, Repository<T>
- Décorateurs TypeScript : class, method, property, parameter
- Installation : `npm install -g @nestjs/cli`, `nest new project`
- Structure du projet : main.ts, app.module.ts, app.controller.ts, app.service.ts
- Premier endpoint : GET / retournant "Hello World"
- Configuration .env avec @nestjs/config, ConfigService

### Cours 02 — Controllers, Routes & Providers
**Sections :** `#intro` `#controllers` `#routes` `#decorateurs-http` `#params` `#providers` `#injection` `#scope`

**Concepts clés :**
- @Controller(), @Get(), @Post(), @Put(), @Patch(), @Delete()
- @Param(), @Query(), @Body(), @Headers(), @Req(), @Res()
- @HttpCode(), @Header(), @Redirect()
- Providers et injection via constructeur
- Scopes : DEFAULT (singleton), REQUEST, TRANSIENT
- Custom providers : useValue, useClass, useFactory
- Génération via CLI : `nest g controller`, `nest g service`

### Cours 03 — Modules & Dependency Injection
**Sections :** `#intro` `#modules` `#imports-exports` `#dynamic-modules` `#di-container` `#providers-avances` `#global` `#circular`

**Concepts clés :**
- Anatomie d'un @Module() : imports, exports, providers, controllers
- Feature modules vs shared modules
- Dynamic modules : forRoot(), forFeature(), register()
- Conteneur DI : résolution du graphe, singletons
- useValue, useClass, useFactory, useExisting
- @Global() modules
- forwardRef() pour dépendances circulaires
- @Inject() pour tokens non-classe

### Cours 04 — TypeORM & Base de données
**Sections :** `#intro` `#entities` `#columns` `#relations` `#repository` `#querybuilder` `#migrations` `#transactions`

**Concepts clés :**
- @Entity(), @Column(), @PrimaryGeneratedColumn()
- Types de colonnes TypeORM : varchar, int, boolean, json, timestamp, decimal
- Relations : @OneToOne, @OneToMany, @ManyToOne, @ManyToMany
- cascade, eager, lazy loading
- Repository pattern : find, findOne, save, update, delete
- QueryBuilder : createQueryBuilder, leftJoinAndSelect, where, orderBy
- DataSource, migrations generate/run/revert
- Transactions : dataSource.transaction()

### Cours 05 — Validation, Pipes & DTOs
**Sections :** `#intro` `#dto` `#class-validator` `#pipes` `#validation-pipe` `#custom-pipes` `#mapped-types` `#serialization`

**Concepts clés :**
- DTOs : CreateUserDto, UpdateUserDto
- class-validator : @IsEmail, @IsNotEmpty, @IsString, @IsInt, @Min, @Max, @IsOptional, @IsEnum, @IsArray, @ValidateNested
- class-transformer : @Exclude(), @Expose(), @Transform()
- ValidationPipe : whitelist, forbidNonWhitelisted, transform
- ParseIntPipe, ParseUUIDPipe, DefaultValuePipe
- Custom Pipe : PipeTransform<T, R>
- PartialType, PickType, OmitType, IntersectionType
- Serialization avec ClassSerializerInterceptor

### Cours 06 — Authentication, Guards & JWT
**Sections :** `#intro` `#passport` `#local-strategy` `#jwt-strategy` `#guards` `#roles` `#decorateurs-auth` `#refresh-tokens`

**Concepts clés :**
- Passport.js : stratégies, guards, sessions
- LocalStrategy : validation email/password
- JwtStrategy : validation Bearer token
- @UseGuards(), Guards globaux
- Payload JWT : sub, email, roles, exp
- RolesGuard + @Roles() custom decorator
- @Public() decorator avec SetMetadata + Reflector
- Refresh tokens : rotation, blacklist Redis
- Password hashing : bcrypt, argon2

### Cours 07 — Interceptors, Filters & Middleware
**Sections :** `#intro` `#pipeline` `#interceptors` `#rxjs` `#filters` `#middleware` `#logging` `#caching`

**Concepts clés :**
- Pipeline complet NestJS : ordre d'exécution
- NestInterceptor : intercept(), next.handle(), RxJS operators
- map() (transform), tap() (side-effects), catchError(), timeout()
- Response Interceptor (wrap all responses)
- Logging Interceptor avec performance timing
- Exception Filters : @Catch(), ArgumentsHost, HttpException
- Middlewares : NestMiddleware, functional middleware
- CacheInterceptor avec @nestjs/cache-manager

### Cours 08 — WebSockets, Events & Queues
**Sections :** `#intro` `#websockets` `#gateway` `#rooms` `#eventemitter` `#queues-bull` `#cqrs` `#microservices`

**Concepts clés :**
- @WebSocketGateway(), @WebSocketServer(), @SubscribeMessage()
- Socket.io rooms, namespaces, broadcast
- @ConnectedSocket(), @MessageBody()
- OnGatewayConnection, OnGatewayDisconnect
- EventEmitter2 : emit(), @OnEvent()
- BullMQ (@nestjs/bullmq) : queues, jobs, workers, @Processor()
- CQRS (@nestjs/cqrs) : CommandBus, QueryBus, EventBus
- Intro microservices NestJS : TCP, Redis transport

### Cours 09 — Testing Unit & E2E
**Sections :** `#intro` `#jest-bases` `#unit-services` `#unit-controllers` `#mocks` `#e2e` `#coverage` `#best-practices`

**Concepts clés :**
- Jest : describe, it, expect, beforeEach, afterAll
- Test.createTestingModule() pour les tests unitaires
- Mocking : jest.fn(), jest.spyOn(), jest.mock()
- Test des services avec mocks de Repository
- Test des controllers avec mocks de services
- Tests E2E : INestApplication, app.init(), supertest
- @nestjs/testing : TestingModule, compile()
- Code coverage : jest --coverage, thresholds
- Fixtures et factories de données de test

### Cours 10 — Déploiement Docker & CI/CD
**Sections :** `#intro` `#docker` `#multi-stage` `#compose` `#env` `#health` `#github-actions` `#monitoring`

**Concepts clés :**
- Dockerfile multi-stage : builder (node:20) → runner (node:20-alpine)
- .dockerignore : node_modules, dist, .git, .env
- docker-compose.yml : NestJS + PostgreSQL + Redis
- Variables d'environnement : .env, Docker secrets
- Health checks : @nestjs/terminus, TerminusModule
- GitHub Actions : lint → test → build → push → deploy
- PM2 ecosystem.config.js pour multi-core
- Monitoring : logs structurés (pino/winston), métriques (Prometheus)

---

## 9. Exercices par module (exercices.md)

Chaque `exercices.md` doit contenir :
- **5 exercices progressifs** (débutant → avancé)
- Chaque exercice : titre, description, indice, solution en code TypeScript/NestJS
- Exercice 5 toujours un **défi avancé** liant plusieurs concepts

### Exercices NS01
1. Typer une fonction `calculerTVA(prix: number, taux: number): number` avec generics
2. Créer une interface `UserInterface` et une classe `User` qui l'implémente
3. Décorateur de méthode `@Log()` qui affiche le nom de la méthode et ses arguments
4. Créer un projet NestJS et afficher "Formation NestJS" dans GET /
5. Configurer ConfigModule avec validation de schéma Joi pour DATABASE_URL, PORT, JWT_SECRET

### Exercices NS02
1. Controller `CatsController` avec GET /cats et GET /cats/:id
2. Ajouter POST /cats qui log le body en console
3. CatsService injecté dans CatsController via DI
4. Endpoint GET /cats/search?name=xxx qui filtre les cats par nom
5. Controller avec @UseInterceptors, @UseGuards et @UsePipes sur une méthode

### Exercices NS03
1. Créer CatsModule avec CatsController et CatsService
2. Créer SharedModule exportant un LoggerService utilisé dans deux modules
3. Dynamic module DatabaseModule.forRoot({ type: 'postgres' })
4. Provider avec useFactory qui crée un service asynchrone
5. Résoudre une dépendance circulaire entre UserService et AuthService avec forwardRef

### Exercices NS04
1. Entité `Post` avec id, title, content, createdAt
2. Relation ManyToOne entre Post et User (avec FK author_id)
3. PostRepository.findByAuthor(userId) avec QueryBuilder
4. Migration pour ajouter une colonne `published` à Post
5. Transaction pour créer un Post et incrémenter un compteur User atomiquement

### Exercices NS05
1. CreatePostDto avec @IsNotEmpty, @IsString, @MinLength(5)
2. UpdatePostDto avec PartialType(CreatePostDto)
3. ValidationPipe global avec whitelist: true, transform: true
4. ParseUUIDPipe sur @Param('id') dans PostController
5. Pipe personnalisé ParseSlugPipe qui transforme un titre en slug

### Exercices NS06
1. AuthModule avec LocalStrategy et login endpoint
2. JwtStrategy qui valide les tokens dans les requêtes
3. JwtAuthGuard appliqué globalement sauf @Public() routes
4. RolesGuard avec @Roles('admin', 'moderator') sur un endpoint
5. Refresh token : endpoint /auth/refresh qui rotate les tokens avec blacklist Redis

### Exercices NS07
1. LoggingInterceptor qui log le temps d'exécution de chaque requête
2. TransformInterceptor qui enveloppe toutes les réponses dans { data, timestamp }
3. AllExceptionsFilter qui formate toutes les erreurs en { statusCode, message, path }
4. HttpLogger Middleware qui log METHOD + URL + statusCode
5. Caching d'un endpoint GET /products avec TTL 60s via CacheInterceptor

### Exercices NS08
1. ChatGateway avec join-room et leave-room + message broadcast dans la room
2. UserCreatedEvent dispatché depuis UserService et écouté par EmailService
3. Queue 'emails' avec BullMQ : job d'envoi d'email avec retry x3
4. Query CQRS : GetPostQuery + GetPostHandler
5. Microservice NestJS TCP qui expose un pattern { cmd: 'get_user' }

### Exercices NS09
1. Test unitaire UserService.findAll() avec mock UserRepository
2. Test unitaire AuthService.login() — cas succès et cas email introuvable
3. Test E2E GET /users retournant 200 avec liste
4. Test E2E POST /auth/login retournant un JWT valide
5. Test E2E complet : créer user → login → get profile → update → delete

### Exercices NS10
1. Dockerfile multi-stage pour l'application NestJS
2. docker-compose.yml avec api + postgres + redis
3. Script entrypoint.sh qui run les migrations puis démarre l'app
4. GitHub Actions : lint + test + build sur pull request
5. HealthController avec DatabaseHealthIndicator et RedisHealthIndicator

---

## 10. Mini-projets par module

Chaque mini-projet doit avoir un objectif clair, une liste de fonctionnalités à implémenter, une structure de fichiers attendue et des critères de réussite vérifiables.

| Module | Mini-projet |
|--------|-------------|
| NS01 | CLI de gestion de tâches TypeScript (sans framework) |
| NS02 | API CRUD Livres — controllers + providers manuels |
| NS03 | Plateforme multi-tenant avec modules dynamiques |
| NS04 | Blog BDD — entités, relations, migrations, seeds |
| NS05 | API e-commerce avec DTOs validés et transformation |
| NS06 | Auth service complet JWT + refresh tokens |
| NS07 | API avec logging centralisé + gestion d'erreurs uniforme |
| NS08 | Chat temps réel WebSocket + notifications async (BullMQ) |
| NS09 | Test suite complète (unit + E2E) pour le blog |
| NS10 | Blog production-ready Dockerisé + CI/CD GitHub Actions |

---

## 11. Projet Final — Social API

### Nom : Social API — NestJS Full-Stack Backend

### Description
Une API sociale complète production-ready : utilisateurs, posts, follows, likes, notifications temps réel, recherche et déploiement Docker.

### Stack
- NestJS 10 + TypeScript 5 (strict)
- TypeORM 0.3 + PostgreSQL 16
- Passport.js + JWT (access + refresh)
- WebSockets (Socket.io) pour notifications temps réel
- BullMQ + Redis pour emails async et traitement d'images
- @nestjs/swagger pour documentation OpenAPI
- Jest (unit + E2E) avec coverage > 80%
- Docker multi-stage + GitHub Actions CI/CD

### Domaines métier
1. **Auth** — register, login, logout, refresh, profile
2. **Users** — CRUD, follow/unfollow, search
3. **Posts** — CRUD, pagination, tags, images (upload async)
4. **Likes** — toggle like, counts
5. **Notifications** — temps réel WebSocket + persistées en BDD
6. **Search** — full-text sur users et posts (TypeORM ILIKE)

### Structure
```
src/
├── auth/           (module, controller, service, strategies, guards)
├── users/          (module, controller, service, entity, dto, subscriber)
├── posts/          (module, controller, service, entity, dto)
├── likes/          (module, controller, service, entity)
├── notifications/  (module, gateway, service, entity)
├── search/         (module, controller, service)
├── common/
│   ├── decorators/ (@CurrentUser, @Roles, @Public)
│   ├── filters/    (AllExceptionsFilter)
│   ├── interceptors/ (LoggingInterceptor, TransformInterceptor)
│   ├── guards/     (JwtAuthGuard, RolesGuard)
│   └── pipes/      (ParsePositiveIntPipe)
└── config/         (database.config.ts, jwt.config.ts)
```

---

## 12. Sections QCM hub (quiz/index.html)

```js
var SECTIONS = {
  'grid-fondamentaux':  ['NS01', 'NS02', 'NS03'],
  'grid-intermediaire': ['NS04', 'NS05', 'NS06'],
  'grid-avance':        ['NS07', 'NS08', 'NS09', 'NS10']
};
// Séparé : NSFINAL
```

---

## 13. shared.css — éléments spécifiques à ajouter

En plus des variables CSS section 2, ajouter :
- `.progress-bar-inner { background: linear-gradient(90deg, var(--nestjs), var(--typescript)); }`
- `.nav-link.active { background: rgba(224,35,78,0.10); color: var(--nestjs); border-left-color: var(--nestjs); }`
- `::selection { background: rgba(224,35,78,0.20); }`
- `.hero-title` avec gradient nestjs→typescript
- Callout boxes: `.info-box` (bleu), `.tip-box` (vert), `.warn-box` (jaune), `.danger-box` (rouge)

---

## 14. Notes importantes pour la génération

1. **JAMAIS** toutes les réponses à la même position — utiliser exactement les distributions de la section 6
2. `window.htmlEscape` doit être défini **inline** dans quiz.html ET dans shared.js
3. `QUIZ_DATA_NS` (pas QUIZ_DATA_NEST ni autre variante)
4. Chaque cours doit avoir **highlight.js** pour la coloration syntaxique TypeScript
5. Les liens inter-modules doivent être relatifs (pas absolus)
6. Le shared.js gère dynamiquement le bouton home (calcul de profondeur)
7. Toutes les variables `--nestjs` et `--typescript` dans shared.css AVANT utilisation
8. Le `index.html` root doit être mis à jour : carte NestJS de `status: 'soon'` → `status: 'available'`
9. Chaque exercices.md doit être **lisible directement dans le navigateur** (pas besoin de Markdown renderer)
   - Option : générer exercices.html à la place de .md pour cohérence avec les autres fichiers
10. Les mini-projets doivent être **plus détaillés** que ceux de formation-symfony — inclure code de départ

---

*Fin du PROMPT — Version 1.0 — Formation NestJS Backend TypeScript*
