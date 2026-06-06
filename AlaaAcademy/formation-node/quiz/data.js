// ============================================================
// Formation Node.js — Données QCM complètes
// Modules N01–N11 + NFINAL (10 questions chacun, 20 pour NFINAL)
// ============================================================

const QUIZ_DATA = {

  // ══════════════════════════════════════════════════════════
  // N01 — Introduction à Node.js
  // ══════════════════════════════════════════════════════════
  N01: {
    emoji: '🟢',
    title: 'Introduction à Node.js',
    questions: [
      {
        q: "Qu'est-ce que Node.js ?",
        options: [
          'Un framework front-end JavaScript comme React',
          'Un environnement d\'exécution JavaScript côté serveur basé sur le moteur V8',
          'Un langage de programmation dérivé de Java',
          'Un serveur web comme Apache ou Nginx'
        ],
        correct: 1,
        explication: 'Node.js est un runtime JavaScript côté serveur qui utilise le moteur V8 de Google Chrome pour exécuter du JS hors du navigateur.'
      },
      {
        q: "Quel moteur JavaScript utilise Node.js pour exécuter le code ?",
        options: ['SpiderMonkey', 'JavaScriptCore', 'V8', 'Chakra'],
        correct: 2,
        explication: 'Node.js utilise le moteur V8 de Google, le même qui est dans Chrome. V8 compile le JavaScript en code machine natif pour une exécution rapide.'
      },
      {
        q: "Quelle est la caractéristique principale du modèle d'I/O de Node.js ?",
        options: [
          'Bloquant et synchrone — chaque opération attend la fin de la précédente',
          'Multi-thread — un thread par requête',
          'Non-bloquant et asynchrone — utilise des callbacks/Promises',
          'Basé sur des processus UNIX fork()'
        ],
        correct: 2,
        explication: 'Node.js utilise un I/O non-bloquant asynchrone. Les opérations lentes (fichiers, réseau) sont déléguées au système OS et une callback est appelée à la fin, permettant au thread principal de continuer à traiter d\'autres requêtes.'
      },
      {
        q: "Comment s'appelle le mécanisme qui permet à Node.js de gérer des opérations asynchrones sur un seul thread ?",
        options: ['Thread pool', 'Event Loop', 'Promise chain', 'Worker pool'],
        correct: 1,
        explication: "L'Event Loop (boucle d'événements) est le cœur de Node.js. Elle surveille en permanence la file d'événements et exécute les callbacks quand les opérations asynchrones sont terminées."
      },
      {
        q: "Quel système de modules utilise Node.js par défaut (fichiers .js sans configuration ESM) ?",
        options: ['ESM (import/export)', 'AMD (define/require)', 'CommonJS (require/module.exports)', 'UMD'],
        correct: 2,
        explication: 'Par défaut, Node.js utilise CommonJS avec require() et module.exports. ESM (import/export) est supporté mais nécessite .mjs ou "type":"module" dans package.json.'
      },
      {
        q: "Quelle syntaxe CommonJS utilise-t-on pour importer un module dans Node.js ?",
        options: [
          'import fs from "fs"',
          'const fs = require("fs")',
          'include("fs")',
          'using fs = load("fs")'
        ],
        correct: 1,
        explication: 'En CommonJS (Node.js par défaut), on importe un module avec require(). La valeur retournée est l\'export du module. Pour les modules built-in comme fs, on écrit require("fs").'
      },
      {
        q: "Quel objet global permet de lire les arguments passés en ligne de commande dans Node.js ?",
        options: ['process.args', 'process.argv', 'global.args', 'node.args'],
        correct: 1,
        explication: 'process.argv est un tableau contenant les arguments CLI. process.argv[0] est "node", process.argv[1] est le chemin du script, et process.argv[2+] sont les arguments utilisateur.'
      },
      {
        q: "Quelle commande initialise un nouveau projet Node.js et crée un fichier package.json ?",
        options: ['node init', 'npm start', 'npm init', 'npm create'],
        correct: 2,
        explication: 'npm init crée un package.json interactif. npm init -y crée un package.json avec les valeurs par défaut sans poser de questions.'
      },
      {
        q: "Dans Node.js, si on écrit require('./utils'), quelle extension de fichier Node cherche-t-il en premier ?",
        options: ['.node', '.json', '.ts', '.js'],
        correct: 3,
        explication: "Node.js essaie d'abord .js, puis .json, puis .node. L'extension n'est pas obligatoire pour les fichiers .js : require('./utils') trouve automatiquement utils.js."
      },
      {
        q: "Quel objet global dans Node.js est l'équivalent de window dans le navigateur ?",
        options: ['window', 'document', 'global', 'process'],
        correct: 2,
        explication: "global est l'objet global dans Node.js (équivalent de window côté navigateur). Les variables déclarées globalement s'y attachent. Depuis Node 16+, globalThis fonctionne aussi dans les deux environnements."
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N02 — Modules & npm
  // ══════════════════════════════════════════════════════════
  N02: {
    emoji: '📦',
    title: 'Modules & npm',
    questions: [
      {
        q: "Quelle est la différence entre require() (CommonJS) et import (ESM) dans Node.js ?",
        options: [
          'Il n\'y a aucune différence fonctionnelle',
          'require() est synchrone et chargé à l\'exécution ; import est statique et analysé à la compilation',
          'import est plus lent que require()',
          'require() ne fonctionne qu\'avec les modules built-in'
        ],
        correct: 1,
        explication: 'require() est synchrone et dynamique : les modules sont chargés au moment où require() est exécuté. import/export (ESM) est statique : les dépendances sont analysées avant l\'exécution, permettant le tree-shaking et les imports top-level await.'
      },
      {
        q: "Comment exporte-t-on plusieurs fonctions depuis un module CommonJS ?",
        options: [
          'export function foo() {} — export function bar() {}',
          'module.exports = { foo, bar }',
          'exports.default = { foo, bar }',
          'global.foo = foo — global.bar = bar'
        ],
        correct: 1,
        explication: 'En CommonJS, on exporte en assignant à module.exports. On peut exporter un objet, une fonction, une classe ou une valeur primitive. Les raccourcis exports.foo = foo fonctionnent aussi mais ne peuvent pas remplacer module.exports entièrement.'
      },
      {
        q: "Quel module Node.js natif permet de travailler avec les chemins de fichiers ?",
        options: ['fs', 'path', 'url', 'os'],
        correct: 1,
        explication: "Le module path fournit path.join(), path.resolve(), path.basename(), path.dirname(), path.extname() etc. Il gère les différences entre séparateurs Windows (\\) et Unix (/)."
      },
      {
        q: "Que fait npm install --save-dev (ou npm i -D) ?",
        options: [
          'Installe un paquet globalement sur le système',
          'Installe un paquet dans devDependencies (outils de dev non inclus en prod)',
          'Installe un paquet dans dependencies (production)',
          'Installe uniquement les dépendances déjà listées dans package.json'
        ],
        correct: 1,
        explication: 'Les devDependencies sont des paquets utilisés uniquement en développement (jest, nodemon, eslint). En production (npm install --production), seules les dependencies sont installées.'
      },
      {
        q: "Que signifie le préfixe ^ dans une version comme \"^1.2.3\" dans package.json ?",
        options: [
          'Version exacte 1.2.3 uniquement',
          'Version >= 1.2.3 et < 2.0.0 (compatible mineur)',
          'Toute version de npm disponible',
          'Version >= 1.0.0 (compatible majeur uniquement)'
        ],
        correct: 1,
        explication: 'Le ^ (caret) signifie "compatible semver" : accepte les mises à jour mineures et patches mais pas les majeures. ^1.2.3 accepte 1.2.4, 1.3.0 mais pas 2.0.0. Le ~ (tilde) n\'accepte que les patches.'
      },
      {
        q: "Que contient le dossier node_modules ?",
        options: [
          'Le code source de Node.js',
          'Tous les paquets npm installés du projet (dépendances et leurs dépendances)',
          'Les fichiers de configuration globale de npm',
          'Les modules built-in de Node.js (fs, path, http...)'
        ],
        correct: 1,
        explication: 'node_modules contient toutes les dépendances installées via npm install. Ce dossier peut être très volumineux et ne doit pas être commité dans Git (ajoutez-le dans .gitignore).'
      },
      {
        q: "Quelle est la propriété main dans package.json ?",
        options: [
          'Le nom du mainteneur du paquet',
          'Le point d\'entrée du module quand quelqu\'un fait require(\'votre-paquet\')',
          'Le script npm principal à exécuter',
          'La branche git principale du projet'
        ],
        correct: 1,
        explication: 'La propriété main indique quel fichier est chargé quand require(\'votre-paquet\') est appelé. Par défaut c\'est index.js. Pour un paquet publié, elle pointe vers le fichier principal du module.'
      },
      {
        q: "Quel module natif Node.js fournit des informations sur le système d'exploitation (plateforme, mémoire, CPUs) ?",
        options: ['sys', 'system', 'os', 'platform'],
        correct: 2,
        explication: 'Le module os donne accès à os.platform() (win32, linux, darwin), os.cpus(), os.freemem(), os.totalmem(), os.homedir(), os.hostname()...'
      },
      {
        q: "Comment crée-t-on un script npm personnalisé dans package.json ?",
        options: [
          'En ajoutant une entrée dans l\'objet "scripts" et en l\'exécutant avec npm run <nom>',
          'En créant un fichier .npmscript dans le dossier du projet',
          'En modifiant le fichier de configuration global de npm',
          'En ajoutant la commande dans l\'objet "commands" de package.json'
        ],
        correct: 0,
        explication: 'Les scripts npm se définissent dans l\'objet "scripts" de package.json. start et test peuvent être lancés avec npm start / npm test. Les autres avec npm run <nom>. Exemple : "dev": "nodemon app.js" → npm run dev.'
      },
      {
        q: "Que fait require('crypto') dans Node.js ?",
        options: [
          'Importe une bibliothèque externe de cryptomonnaies',
          'Importe le module natif crypto pour le hachage, le chiffrement et la génération de tokens',
          'Importe la bibliothèque bcrypt',
          'Importe le module https pour les connexions sécurisées'
        ],
        correct: 1,
        explication: 'crypto est un module natif Node.js offrant des fonctions cryptographiques : crypto.randomBytes(), crypto.createHash(\'sha256\'), crypto.createHmac(), crypto.randomUUID()... Pas besoin d\'installation npm.'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N03 — Système de fichiers (fs)
  // ══════════════════════════════════════════════════════════
  N03: {
    emoji: '📁',
    title: 'Système de fichiers',
    questions: [
      {
        q: "Quelle est la différence entre fs.readFile() et fs.readFileSync() ?",
        options: [
          'readFile lit les gros fichiers, readFileSync les petits',
          'readFile est asynchrone (non-bloquant, callback), readFileSync est synchrone (bloquant)',
          'readFileSync renvoie une Promise, readFile appelle une callback',
          'Il n\'y a aucune différence de comportement'
        ],
        correct: 1,
        explication: 'fs.readFile() est asynchrone : il prend une callback (err, data) et ne bloque pas l\'Event Loop. fs.readFileSync() est synchrone : il bloque jusqu\'à la fin de la lecture. En production, préférez toujours la version async ou fs.promises.'
      },
      {
        q: "Comment utilise-t-on fs.promises.readFile() avec async/await ?",
        options: [
          'const data = fs.promises.readFile(path)',
          'const data = await fs.promises.readFile(path, \'utf-8\')',
          'fs.promises.readFile(path).done(data => ...)',
          'const data = fs.readFileAsync(path)'
        ],
        correct: 1,
        explication: 'fs.promises.readFile() retourne une Promise. On peut l\'utiliser avec await dans une fonction async. Le second argument précise l\'encodage : sans \'utf-8\', on obtient un Buffer brut.'
      },
      {
        q: "Quelle erreur est levée quand on essaie de lire un fichier qui n'existe pas ?",
        options: ['EACCES', 'ENOENT', 'EISDIR', 'EMFILE'],
        correct: 1,
        explication: 'ENOENT (Error NO ENTry) est le code d\'erreur système quand un fichier ou dossier est introuvable. On peut le détecter avec : if (err.code === \'ENOENT\') { /* fichier absent */ }.'
      },
      {
        q: "Comment lire la liste des fichiers dans un dossier avec fs.promises ?",
        options: [
          'await fs.promises.listDir(path)',
          'await fs.promises.readdir(path)',
          'await fs.promises.scanDir(path)',
          'await fs.promises.getFiles(path)'
        ],
        correct: 1,
        explication: 'fs.promises.readdir(path) retourne un tableau de noms de fichiers/dossiers. Avec l\'option { withFileTypes: true }, on obtient des objets Dirent avec .isFile() et .isDirectory().'
      },
      {
        q: "Quelle est la différence entre path.join() et path.resolve() ?",
        options: [
          'path.join() est pour Windows, path.resolve() pour Linux',
          'path.join() concatène les segments avec le séparateur OS ; path.resolve() construit un chemin absolu depuis le répertoire courant',
          'path.resolve() est déprécié, utiliser path.join() uniquement',
          'Il n\'y a aucune différence'
        ],
        correct: 1,
        explication: 'path.join(\'/foo\', \'bar\') → \'/foo/bar\' (concatène). path.resolve(\'foo\', \'bar\') → \'/cwd/foo/bar\' (absolu depuis process.cwd()). path.join(__dirname, \'data.json\') est la façon idiomatique de référencer un fichier relatif au script courant.'
      },
      {
        q: "À quoi sert la variable __dirname dans Node.js ?",
        options: [
          'Le répertoire courant de travail (comme process.cwd())',
          'Le nom du fichier courant',
          'Le répertoire absolu du fichier JS en cours d\'exécution',
          'Le dossier d\'installation de Node.js'
        ],
        correct: 2,
        explication: '__dirname est le chemin absolu du répertoire contenant le fichier JS courant. Il reste constant même si le script est lancé depuis un autre dossier. process.cwd() lui donne le répertoire de travail courant (là où on a lancé node).'
      },
      {
        q: "Comment créer un stream de lecture pour un fichier volumineux ?",
        options: [
          'fs.readFile(path, { stream: true })',
          'fs.createReadStream(path)',
          'new fs.Stream(path)',
          'fs.openStream(path)'
        ],
        correct: 1,
        explication: 'fs.createReadStream(path) crée un Readable stream qui lit le fichier par morceaux (chunks). Idéal pour les gros fichiers : évite de tout charger en mémoire. On l\'utilise avec stream.pipe() ou les événements \'data\', \'end\', \'error\'.'
      },
      {
        q: "Que fait fs.watch() ?",
        options: [
          'Affiche des statistiques sur un fichier',
          'Surveille les changements d\'un fichier ou dossier et appelle une callback',
          'Attache une minuterie à un fichier',
          'Crée un snapshot du fichier'
        ],
        correct: 1,
        explication: 'fs.watch(path, callback) surveille un fichier ou dossier. La callback reçoit (eventType, filename) où eventType est \'rename\' ou \'change\'. Utile pour les outils de développement (comme nodemon) qui rechargent automatiquement.'
      },
      {
        q: "Quelle méthode fs donne des informations sur un fichier (taille, date de modification, est-ce un répertoire) ?",
        options: ['fs.info()', 'fs.stat()', 'fs.meta()', 'fs.describe()'],
        correct: 1,
        explication: 'fs.stat() (ou fs.promises.stat()) retourne un objet Stats avec .size, .mtime, .birthtime, .isFile(), .isDirectory(), .isSymbolicLink()...'
      },
      {
        q: "Quel est le meilleur moyen d'écrire du JSON dans un fichier avec Node.js ?",
        options: [
          'fs.writeFile(path, data) directement',
          'fs.writeFile(path, JSON.stringify(data, null, 2), \'utf-8\', callback)',
          'fs.appendFile(path, JSON.stringify(data))',
          'fs.createWriteStream(path).write(data)'
        ],
        correct: 1,
        explication: 'JSON.stringify(data, null, 2) formate le JSON avec indentation pour une meilleure lisibilité. On passe l\'encodage \'utf-8\' pour écrire du texte. fs.writeFile remplace le fichier entier à chaque écriture (vs fs.appendFile qui ajoute à la fin).'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N04 — HTTP Natif
  // ══════════════════════════════════════════════════════════
  N04: {
    emoji: '🌐',
    title: 'HTTP Natif',
    questions: [
      {
        q: "Comment crée-t-on un serveur HTTP basique avec Node.js sans framework ?",
        options: [
          'new http.Server((req, res) => {})',
          'http.createServer((req, res) => { ... }).listen(3000)',
          'http.listen(3000, (req, res) => {})',
          'server.create(3000, callback)'
        ],
        correct: 1,
        explication: 'http.createServer() retourne une instance de http.Server. La callback (req, res) est appelée pour chaque requête. .listen(port) démarre l\'écoute. req est un IncomingMessage, res est un ServerResponse.'
      },
      {
        q: "Comment lit-on l'URL de la requête dans un serveur HTTP natif Node.js ?",
        options: ['req.path', 'req.url', 'req.address', 'req.route'],
        correct: 1,
        explication: 'req.url contient le chemin + query string de la requête (ex: \'/users?page=2\'). Pour les analyser séparément, on peut utiliser le module url : const { pathname, searchParams } = new URL(req.url, \'http://localhost\').'
      },
      {
        q: "Comment définit-on le code de statut HTTP et les headers avant d'envoyer la réponse ?",
        options: [
          'res.status(200) puis res.header(\'Content-Type\', \'application/json\')',
          'res.writeHead(200, { \'Content-Type\': \'application/json\' })',
          'res.code = 200 puis res.headers[\'Content-Type\'] = \'application/json\'',
          'res.setCode(200).setHeader(\'Content-Type\', \'application/json\')'
        ],
        correct: 1,
        explication: 'res.writeHead(statusCode, headersObject) définit à la fois le code HTTP et les headers en une seule ligne. On peut aussi utiliser res.statusCode = 200 et res.setHeader() séparément. writeHead doit être appelé AVANT res.end() ou res.write().'
      },
      {
        q: "Quelle méthode termine la réponse HTTP et envoie les données au client ?",
        options: ['res.send()', 'res.close()', 'res.end()', 'res.finish()'],
        correct: 2,
        explication: 'res.end([data]) termine la réponse et envoie optionnellement des données. En HTTP natif, res.end(JSON.stringify(data)) envoie du JSON. Sans appeler end(), la connexion reste ouverte et le client attend indéfiniment.'
      },
      {
        q: "Comment lit-on le body d'une requête POST en HTTP natif (sans framework) ?",
        options: [
          'const body = req.body',
          'const body = await req.json()',
          'En écoutant les événements req.on(\'data\', ...) et req.on(\'end\', ...)',
          'En appelant req.read()'
        ],
        correct: 2,
        explication: 'En HTTP natif, le body est un stream. On accumule les chunks avec req.on(\'data\', chunk => ...) et on parse quand tout est reçu avec req.on(\'end\', () => JSON.parse(body)). Express simplifie cela avec express.json().'
      },
      {
        q: "Comment implémente-t-on un routing basique en HTTP natif (sans framework) ?",
        options: [
          'En utilisant switch(req.route)',
          'En définissant des routes avec req.addRoute()',
          'Avec des if/else sur req.url et req.method',
          'Avec des middleware comme en Express'
        ],
        correct: 2,
        explication: 'Sans framework, le routing est manuel : if (req.url === \'/users\' && req.method === \'GET\') { ... } else if (req.url === \'/users\' && req.method === \'POST\') { ... } else { res.writeHead(404); res.end(); }. C\'est verbeux — c\'est pour ça qu\'Express existe !'
      },
      {
        q: "Que retourne req.method dans un serveur HTTP natif ?",
        options: [
          'Un objet avec la méthode HTTP et ses paramètres',
          'Une string comme \'GET\', \'POST\', \'PUT\', \'DELETE\'',
          'Un entier correspondant au code HTTP',
          'La méthode est toujours \'GET\' par défaut'
        ],
        correct: 1,
        explication: 'req.method est une string en majuscules : \'GET\', \'POST\', \'PUT\', \'DELETE\', \'PATCH\', \'OPTIONS\', etc. On l\'utilise pour le routing : if (req.method === \'POST\') { ... }.'
      },
      {
        q: "Comment gère-t-on un handler 404 en HTTP natif ?",
        options: [
          'En appelant req.notFound()',
          'En définissant un event handler \'notfound\' sur le serveur',
          'En retournant res.writeHead(404) et res.end() dans le bloc else du routing',
          'Node.js gère automatiquement les 404'
        ],
        correct: 2,
        explication: 'En HTTP natif, le 404 s\'implémente dans le bloc else de la logique de routing : if route matches { ... } else { res.writeHead(404, {\'Content-Type\': \'application/json\'}); res.end(JSON.stringify({error: \'Not found\'})); }.'
      },
      {
        q: "Quel module natif Node.js est nécessaire pour créer un serveur HTTP ?",
        options: ['net', 'http', 'server', 'socket'],
        correct: 1,
        explication: "Le module http est natif Node.js (pas d'installation nécessaire). On l'importe avec const http = require('http'). Pour HTTPS, c'est require('https') avec un certificat SSL."
      },
      {
        q: "Comment définit-on manuellement un header de réponse sans utiliser writeHead() ?",
        options: [
          'res.headers[\'Content-Type\'] = \'application/json\'',
          'res.setHeader(\'Content-Type\', \'application/json\')',
          'res.addHeader(\'Content-Type\', \'application/json\')',
          'headers.set(res, \'Content-Type\', \'application/json\')'
        ],
        correct: 1,
        explication: 'res.setHeader(name, value) permet de définir un header individuellement avant d\'appeler res.end(). Pratique pour définir plusieurs headers séparément. writeHead() les écrit tous d\'un coup. Une fois writeHead ou end appelé, les headers ne peuvent plus être modifiés.'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N05 — Express — Les Bases
  // ══════════════════════════════════════════════════════════
  N05: {
    emoji: '⚡',
    title: 'Express — Les Bases',
    questions: [
      {
        q: "Comment instancie-t-on une application Express ?",
        options: [
          'const app = new Express()',
          'const app = Express.create()',
          'const app = express()',
          'const app = require(\'express\').Server()'
        ],
        correct: 2,
        explication: 'express() (fonction appelée) retourne une instance d\'application Express. C\'est le point de départ de tout serveur Express. On enchaîne ensuite app.use(), app.get(), app.listen()...'
      },
      {
        q: "Quelle méthode Express définit une route GET ?",
        options: ['app.route(\'GET\', \'/path\')', 'app.get(\'/path\', handler)', 'app.use(\'GET\', \'/path\', handler)', 'app.on(\'GET\', \'/path\', handler)'],
        correct: 1,
        explication: 'app.get(path, handler) définit une route GET. De même : app.post(), app.put(), app.delete(), app.patch(). Le handler reçoit (req, res) et peut envoyer une réponse avec res.json(), res.send(), etc.'
      },
      {
        q: "Comment définit-on un paramètre dynamique dans une route Express (ex: ID d'un utilisateur) ?",
        options: [
          'app.get(\'/users/{id}\', handler)',
          'app.get(\'/users/:id\', handler)',
          'app.get(\'/users[id]\', handler)',
          'app.get(\'/users/<id>\', handler)'
        ],
        correct: 1,
        explication: 'Express utilise :nom pour les paramètres de route. Dans /users/:id, l\'ID est accessible via req.params.id. On peut avoir plusieurs paramètres : /users/:userId/posts/:postId.'
      },
      {
        q: "Comment lit-on les paramètres de requête (query string) ?nom=Alice&age=30 dans Express ?",
        options: [
          'req.params.nom et req.params.age',
          'req.body.nom et req.body.age',
          'req.query.nom et req.query.age',
          'req.search.nom et req.search.age'
        ],
        correct: 2,
        explication: 'req.query contient les paramètres de la query string parsés automatiquement par Express. Pour /users?nom=Alice&age=30, req.query.nom === \'Alice\' et req.query.age === \'30\' (toujours des strings).'
      },
      {
        q: "Quel middleware Express faut-il activer AVANT une route POST pour pouvoir lire req.body en JSON ?",
        options: [
          'app.use(express.body())',
          'app.use(bodyParser())',
          'app.use(express.json())',
          'app.use(express.parseBody())'
        ],
        correct: 2,
        explication: 'express.json() est un middleware intégré (depuis Express 4.16+) qui parse automatiquement les requêtes avec Content-Type: application/json. Sans lui, req.body est undefined. Pour les formulaires HTML : express.urlencoded({ extended: false }).'
      },
      {
        q: "Quelle méthode Express envoie une réponse JSON avec le bon Content-Type automatiquement ?",
        options: [
          'res.send(JSON.stringify(data))',
          'res.json(data)',
          'res.write(data)',
          'res.end(JSON.stringify(data))'
        ],
        correct: 1,
        explication: 'res.json(data) sérialise l\'objet en JSON et définit automatiquement Content-Type: application/json. res.send() avec un objet fait pareil mais res.json() est plus explicite. res.send() avec une string envoie text/html.'
      },
      {
        q: "Comment retourne-t-on une réponse 404 avec un corps JSON en Express ?",
        options: [
          'res.notFound({ error: \'Non trouvé\' })',
          'res.status(404).json({ error: \'Non trouvé\' })',
          'res.json(404, { error: \'Non trouvé\' })',
          'res.error(404, \'Non trouvé\')'
        ],
        correct: 1,
        explication: 'res.status() définit le code HTTP et retourne res pour le chaînage. res.status(404).json({ error: \'Non trouvé\' }) envoie un 404 avec un corps JSON. On peut aussi faire res.status(201).json(createdObject) pour une création.'
      },
      {
        q: "Que fait app.listen(3000, callback) ?",
        options: [
          'Définit un event listener sur le port 3000',
          'Démarre le serveur Express et attend les connexions entrantes sur le port 3000',
          'Configure le port maximal à 3000',
          'Établit une connexion sortante vers le port 3000'
        ],
        correct: 1,
        explication: 'app.listen(port, [hostname], [backlog], [callback]) démarre le serveur HTTP. La callback optionnelle est appelée quand le serveur est prêt. On peut stocker la référence : const server = app.listen(3000) pour l\'arrêter avec server.close().'
      },
      {
        q: "Comment sert-on des fichiers statiques (HTML, CSS, images) avec Express ?",
        options: [
          'app.static(\'/public\')',
          'app.use(express.static(\'public\'))',
          'app.use(express.files(\'public\'))',
          'app.serve(\'public\')'
        ],
        correct: 1,
        explication: 'express.static(dossier) est un middleware built-in qui sert les fichiers statiques. app.use(express.static(\'public\')) rend accessible tout ce qui est dans le dossier public/ à la racine de l\'URL. app.use(\'/static\', express.static(\'public\')) ajoute un préfixe d\'URL.'
      },
      {
        q: "Quelle est la méthode pour chaîner plusieurs handlers HTTP sur le même chemin ?",
        options: [
          'app.all(\'/items\', [getHandler, postHandler])',
          'app.route(\'/items\').get(getHandler).post(postHandler)',
          'app.chain(\'/items\').get(getHandler).post(postHandler)',
          'app.path(\'/items\', { get: getHandler, post: postHandler })'
        ],
        correct: 1,
        explication: 'app.route(path) retourne une instance Route qui permet de chaîner les méthodes HTTP. app.route(\'/items\').get(...).post(...).put(...) évite la répétition du chemin et rend le code plus lisible.'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N06 — Middleware Express
  // ══════════════════════════════════════════════════════════
  N06: {
    emoji: '🔧',
    title: 'Middleware Express',
    questions: [
      {
        q: "Quelle est la signature correcte d'un middleware Express standard ?",
        options: [
          '(req, res) => {}',
          '(req, res, next) => {}',
          '(request, response, callback) => {}',
          '(context, next) => {}'
        ],
        correct: 1,
        explication: 'Un middleware Express standard prend 3 paramètres : req (la requête), res (la réponse) et next (fonction pour passer au middleware suivant). Sans appeler next(), la chaîne s\'arrête et le client attend indéfiniment.'
      },
      {
        q: "Que se passe-t-il si un middleware n'appelle pas next() ?",
        options: [
          'Express passe automatiquement au middleware suivant',
          'Une erreur 500 est levée automatiquement',
          'La requête reste bloquée — le client attend indéfiniment sans réponse',
          'Express ferme la connexion avec un 200'
        ],
        correct: 2,
        explication: 'Si next() n\'est pas appelé et qu\'aucune réponse n\'est envoyée, la requête reste suspendue. Le client attend jusqu\'au timeout. Il faut TOUJOURS soit appeler next(), soit envoyer une réponse (res.json(), res.send(), etc.).'
      },
      {
        q: "Comment app.use() diffère-t-il de app.get() ?",
        options: [
          'app.use() ne peut monter que des sous-applications',
          'app.use() répond à TOUTES les méthodes HTTP, app.get() uniquement aux requêtes GET',
          'app.use() est plus lent car il vérifie chaque requête',
          'Ils sont strictement identiques'
        ],
        correct: 1,
        explication: 'app.use() monte un middleware sur un chemin pour toutes les méthodes HTTP (GET, POST, PUT...). app.get() ne correspond qu\'aux requêtes GET. app.use() est typiquement utilisé pour les middlewares globaux (logging, auth, parsing).'
      },
      {
        q: "Dans quel ordre Express exécute-t-il les middlewares ?",
        options: [
          'De manière aléatoire à chaque requête',
          'Dans l\'ordre inverse de leur définition',
          'Dans l\'ordre de leur définition dans le code (de haut en bas)',
          'Les middlewares app.use() avant les routes, peu importe l\'ordre'
        ],
        correct: 2,
        explication: 'Express exécute les middlewares dans l\'ordre où ils sont définis avec app.use() ou les méthodes de route. C\'est pourquoi express.json() doit être défini AVANT les routes POST qui lisent req.body.'
      },
      {
        q: "Quelle est la signature d'un middleware de gestion d'erreurs dans Express ?",
        options: [
          '(err, req, res) => {}',
          '(req, res, next, err) => {}',
          '(err, req, res, next) => {}',
          '(error) => {}'
        ],
        correct: 2,
        explication: 'Un middleware d\'erreur Express doit avoir exactement 4 paramètres : (err, req, res, next). Express le reconnaît comme error handler à cause du 4ème paramètre. Il est appelé quand next(err) est invoqué depuis une route ou un middleware.'
      },
      {
        q: "Comment passe-t-on une erreur au middleware de gestion d'erreurs ?",
        options: [
          'throw new Error(\'message\')',
          'res.error(\'message\')',
          'next(new Error(\'message\'))',
          'return 500'
        ],
        correct: 2,
        explication: 'next(err) propage une erreur vers le prochain middleware d\'erreur. Dans les handlers async, il faut utiliser try/catch et appeler next(err) dans le catch, ou utiliser un wrapper asyncHandler qui le fait automatiquement.'
      },
      {
        q: "À quoi sert morgan dans une application Express ?",
        options: [
          'À gérer l\'authentification JWT',
          'À logger les requêtes HTTP (méthode, URL, status, temps de réponse)',
          'À parser le body des requêtes JSON',
          'À compresser les réponses HTTP'
        ],
        correct: 1,
        explication: 'morgan est un middleware de logging HTTP. Il affiche des informations sur chaque requête : GET /api/users 200 12ms. Les formats disponibles sont \'dev\' (coloré, développement), \'combined\' (Apache format, production), \'tiny\' (minimal).'
      },
      {
        q: "Comment cors() protège-t-il une API REST ?",
        options: [
          'Il chiffre les données entre le client et le serveur',
          'Il bloque les requêtes d\'origines non autorisées en ajoutant des headers Access-Control-*',
          'Il compresse les réponses pour économiser la bande passante',
          'Il valide automatiquement les tokens JWT'
        ],
        correct: 1,
        explication: 'cors (Cross-Origin Resource Sharing) ajoute des headers HTTP (Access-Control-Allow-Origin, etc.) qui indiquent au navigateur quelles origines peuvent appeler l\'API. Sans ces headers, les navigateurs bloquent les requêtes cross-origin.'
      },
      {
        q: "Quelle est la différence entre un middleware applicatif (app.use) et un middleware de routeur (router.use) ?",
        options: [
          'Il n\'y a aucune différence',
          'router.use() s\'applique uniquement aux routes définies dans ce routeur, app.use() à toute l\'application',
          'app.use() ne peut pas utiliser de chemin, router.use() oui',
          'router.use() est déprécié en Express 5'
        ],
        correct: 1,
        explication: 'app.use() monte un middleware sur toute l\'application. router.use() le monte uniquement sur les routes du routeur concerné. Cela permet d\'appliquer de l\'auth ou du logging seulement à certains groupes de routes.'
      },
      {
        q: "Que fait express.json() et quand faut-il l'activer ?",
        options: [
          'Il convertit toutes les réponses en JSON automatiquement',
          'Il parse le body des requêtes avec Content-Type: application/json et peuple req.body — à activer avant les routes qui lisent req.body',
          'Il valide que le JSON reçu est syntaxiquement correct et renvoie 400 sinon',
          'Il compresse les réponses JSON avec gzip'
        ],
        correct: 1,
        explication: 'express.json() est un middleware built-in qui parse le body JSON des requêtes entrantes et le met dans req.body. Sans lui, req.body est undefined. Il doit être déclaré AVANT toutes les routes qui accèdent à req.body.'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N07 — Routing & Architecture
  // ══════════════════════════════════════════════════════════
  N07: {
    emoji: '🗺️',
    title: 'Routing & Architecture',
    questions: [
      {
        q: "Comment crée-t-on un routeur modulaire avec Express ?",
        options: [
          'const router = express.createRouter()',
          'const router = new express.Router()',
          'const router = express.Router()',
          'const router = express.route()'
        ],
        correct: 2,
        explication: 'express.Router() crée une instance de mini-application Express qui peut avoir ses propres routes et middlewares. On l\'exporte avec module.exports = router et on le monte dans server.js avec app.use(\'/prefix\', router).'
      },
      {
        q: "Comment monte-t-on un routeur avec un préfixe d'URL ?",
        options: [
          'router.prefix(\'/api/articles\')',
          'app.use(\'/api/articles\', articlesRouter)',
          'app.mount(\'/api/articles\', articlesRouter)',
          'app.route(\'/api/articles\', articlesRouter)'
        ],
        correct: 1,
        explication: 'app.use(\'/prefix\', router) monte le routeur sous le préfixe donné. Toutes les routes définies dans router seront préfixées. Ex: router.get(\'/\') correspond à GET /api/articles et router.get(\'/:id\') à GET /api/articles/:id.'
      },
      {
        q: "Que fait router.route('/').get(handler).post(handler) ?",
        options: [
          'Crée deux serveurs Express différents',
          'Chaîne les handlers GET et POST sur la même URL \'/\' du routeur',
          'Redirige GET vers POST automatiquement',
          'Définit un middleware qui gère toutes les méthodes HTTP'
        ],
        correct: 1,
        explication: 'router.route(path) retourne une instance Route. On peut y chaîner .get(), .post(), .put(), .delete(), .patch(). Cela évite la répétition du chemin et regroupe logiquement tous les handlers d\'une même ressource.'
      },
      {
        q: "À quoi sert router.param('id', callback) ?",
        options: [
          'À définir une valeur par défaut pour le paramètre :id',
          'À renommer le paramètre :id en un autre nom',
          'À exécuter un middleware à chaque fois que le paramètre :id est présent dans l\'URL',
          'À valider que :id est un UUID'
        ],
        correct: 2,
        explication: 'router.param(\'id\', callback) est un middleware de paramètre. La callback (req, res, next, id) est appelée automatiquement chaque fois que :id est dans la route. Idéal pour valider l\'ID ou récupérer la ressource avant le handler principal.'
      },
      {
        q: "Dans une architecture MVC avec Express, que contient un fichier controller ?",
        options: [
          'Les définitions des routes (app.get, app.post...)',
          'La logique métier — fonctions handler exportées séparément du routeur',
          'Le schéma de la base de données',
          'La configuration du serveur (port, middleware)'
        ],
        correct: 1,
        explication: 'Dans le pattern MVC, les controllers contiennent la logique métier (fonctions comme getAll, create, update). Les routes déclarent les chemins et appellent ces fonctions. Cela sépare le routage de la logique et facilite les tests.'
      },
      {
        q: "Comment importe-t-on un routeur depuis un fichier séparé ?",
        options: [
          'import router from \'./routes/articles\'',
          'app.require(\'./routes/articles\')',
          'const articlesRouter = require(\'./routes/articles\')',
          'const articlesRouter = include(\'./routes/articles\')'
        ],
        correct: 2,
        explication: 'On exporte le routeur avec module.exports = router dans le fichier de routes, puis on l\'importe avec require() dans server.js. Ensuite app.use(\'/articles\', require(\'./routes/articles\')) pour le monter.'
      },
      {
        q: "Quelle est la différence entre app.use('/api', router) et app.use(router) ?",
        options: [
          'app.use(router) sans préfixe donne accès aux routes du routeur à la racine de l\'URL',
          'app.use(\'/api\', router) crée un sous-serveur indépendant',
          'app.use(router) ne fonctionne pas sans préfixe',
          'Aucune différence — le préfixe est ignoré'
        ],
        correct: 0,
        explication: 'app.use(\'/api\', router) préfixe toutes les routes du routeur avec /api. app.use(router) monte le routeur à la racine — les routes du routeur sont accessibles directement sans préfixe. Utile pour des architectures sans préfixe unifié.'
      },
      {
        q: "Pourquoi séparer les routes en fichiers dans un projet Express ?",
        options: [
          'Parce qu\'Express l\'exige pour fonctionner',
          'Pour réduire la taille du bundle JavaScript',
          'Pour organiser le code par domaine métier, faciliter la maintenance et les tests',
          'Pour améliorer les performances du serveur'
        ],
        correct: 2,
        explication: 'Séparer les routes en fichiers (routes/users.js, routes/articles.js...) organise le code par fonctionnalité. Chaque fichier est un module indépendant. Cela facilite la maintenance, les revues de code et les tests unitaires.'
      },
      {
        q: "Qu'est-ce qu'un sous-routeur imbriqué ?",
        options: [
          'Un routeur qui appelle un autre routeur avec router.use(subRouter)',
          'Un routeur utilisé uniquement pour les erreurs',
          'Une route avec plusieurs paramètres comme /users/:id/posts/:postId',
          'Un routeur défini dans une fonction callback'
        ],
        correct: 0,
        explication: 'Les sous-routeurs imbriqués permettent une hiérarchie de routing. Ex: apiRouter.use(\'/users\', usersRouter) et apiRouter.use(\'/articles\', articlesRouter). Puis app.use(\'/api\', apiRouter). Cela crée une architecture /api/users, /api/articles propre.'
      },
      {
        q: "Comment définit-on des paramètres dans une route Express (ex: /users/:id/posts/:postId) ?",
        options: [
          'Les paramètres multiples ne sont pas supportés',
          'En utilisant plusieurs : dans le chemin, tous accessibles via req.params',
          'En passant un tableau : app.get([\'id\', \'postId\'], handler)',
          'Avec des wildcards : /users/*/posts/*'
        ],
        correct: 1,
        explication: 'On peut avoir plusieurs paramètres dans une route Express. Pour /users/:id/posts/:postId, req.params.id et req.params.postId sont tous deux accessibles dans le handler. Utile pour les ressources imbriquées (articles d\'un utilisateur, commentaires d\'un article).'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N08 — API REST
  // ══════════════════════════════════════════════════════════
  N08: {
    emoji: '📡',
    title: 'API REST',
    questions: [
      {
        q: "Quel verbe HTTP faut-il utiliser pour créer une nouvelle ressource dans une API REST ?",
        options: ['GET', 'PUT', 'POST', 'PATCH'],
        correct: 2,
        explication: 'POST est utilisé pour créer une nouvelle ressource. La réponse doit retourner le status 201 Created avec la ressource créée dans le body. GET lit, PUT remplace entièrement, PATCH modifie partiellement, DELETE supprime.'
      },
      {
        q: "Quel status HTTP signifie qu'une ressource a été créée avec succès ?",
        options: ['200 OK', '201 Created', '202 Accepted', '204 No Content'],
        correct: 1,
        explication: '201 Created est le status approprié après une création (POST) réussie. Il signale explicitement au client qu\'une nouvelle ressource a été générée sur le serveur. La ressource créée est typiquement incluse dans le body de la réponse.'
      },
      {
        q: "Quel status HTTP faut-il retourner pour un DELETE réussi sans body de réponse ?",
        options: ['200 OK', '201 Created', '204 No Content', '202 Accepted'],
        correct: 2,
        explication: '204 No Content est le code correct pour un DELETE réussi. Il signifie que l\'opération a réussi mais il n\'y a rien à retourner. res.status(204).send() — la méthode send() sans argument envoie un body vide.'
      },
      {
        q: "Comment lire les paramètres de pagination ?page=2&limit=10 dans Express ?",
        options: [
          'req.params.page et req.params.limit',
          'req.query.page et req.query.limit',
          'req.body.page et req.body.limit',
          'req.pagination.page et req.pagination.limit'
        ],
        correct: 1,
        explication: 'Les query parameters (?key=value) sont accessibles via req.query. Pour ?page=2&limit=10, req.query.page === \'2\' et req.query.limit === \'10\' (toujours des strings). Convertir avec parseInt() : const page = parseInt(req.query.page) || 1.'
      },
      {
        q: "Quelle est la différence entre PUT et PATCH dans une API REST ?",
        options: [
          'PUT et PATCH sont strictement identiques',
          'PUT remplace la ressource entière, PATCH ne modifie que les champs envoyés',
          'PATCH est utilisé pour la création, PUT pour la mise à jour',
          'PUT supprime la ressource, PATCH la récupère'
        ],
        correct: 1,
        explication: 'PUT remplace entièrement la ressource (tous les champs doivent être envoyés). PATCH permet une mise à jour partielle : seuls les champs envoyés sont modifiés. Ex: PATCH { annee: 2024 } ne change que l\'année, laissant titre et auteur intacts.'
      },
      {
        q: "Quel format de réponse JSON standardisé est recommandé pour une API REST ?",
        options: [
          'Retourner directement l\'objet ou le tableau sans enveloppe',
          '{ success: true/false, data: ..., error: \'...\' }',
          '{ status: \'ok\', result: ... }',
          '{ code: 200, body: ... }'
        ],
        correct: 1,
        explication: 'Le format { success: true, data: {...} } pour les succès et { success: false, error: \'...\' } pour les erreurs est un pattern cohérent. Il permet aux clients de toujours vérifier success en premier, puis d\'accéder à data ou afficher error.'
      },
      {
        q: "Quelle est la différence entre le status 400 et le status 422 ?",
        options: [
          'Ils sont synonymes — utiliser l\'un ou l\'autre indifféremment',
          '400 = champ requis manquant (erreur syntaxique) ; 422 = valeur sémantiquement invalide (prix négatif)',
          '422 est déprécié, utiliser uniquement 400',
          '400 = erreur client, 422 = erreur serveur'
        ],
        correct: 1,
        explication: '400 Bad Request = la requête est mal formée (champ requis absent, JSON invalide). 422 Unprocessable Entity = la syntaxe est correcte mais les valeurs sont sémantiquement invalides (prix négatif, date dans le passé). Cette distinction aide les clients à mieux comprendre l\'erreur.'
      },
      {
        q: "Comment implémente-t-on la pagination côté serveur avec slice() ?",
        options: [
          'data.slice(page, limit)',
          'data.slice((page - 1) * limit, page * limit)',
          'data.slice(limit * page)',
          'data.paginate(page, limit)'
        ],
        correct: 1,
        explication: 'La formule est : const start = (page - 1) * limit; const result = data.slice(start, start + limit). Pour page=2, limit=10 : start=10, on prend les éléments 10 à 19. Toujours inclure total, page, limit et totalPages dans la réponse.'
      },
      {
        q: "Quelle propriété d'Express permet de filtrer une liste avec ?genre=tech dans une API ?",
        options: ['req.params.genre', 'req.query.genre', 'req.body.genre', 'req.filter.genre'],
        correct: 1,
        explication: 'req.query.genre lit le paramètre genre de la query string. Ensuite : let data = [...all]; if (req.query.genre) { data = data.filter(item => item.genre === req.query.genre); }. Combiner avec pagination pour une API complète.'
      },
      {
        q: "Qu'est-ce que l'idempotence en REST et quel verbe n'est PAS idempotent ?",
        options: [
          'L\'idempotence signifie qu\'une opération produit toujours le même résultat — GET n\'est pas idempotent',
          'L\'idempotence signifie qu\'appeler l\'opération N fois produit le même résultat qu\'une seule fois — POST n\'est pas idempotent',
          'L\'idempotence signifie que la réponse est toujours en JSON',
          'Tous les verbes HTTP sont idempotents'
        ],
        correct: 1,
        explication: 'Une opération idempotente peut être appelée plusieurs fois avec le même résultat. GET (lire), PUT (remplacer), DELETE (supprimer), PATCH (modifier) sont idempotents. POST ne l\'est pas : appeler POST /articles 3 fois crée 3 articles différents.'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N09 — Bases de Données
  // ══════════════════════════════════════════════════════════
  N09: {
    emoji: '🗄️',
    title: 'Bases de Données',
    questions: [
      {
        q: "Pourquoi les données stockées en mémoire (tableaux JS) disparaissent-elles au redémarrage du serveur ?",
        options: [
          'Parce que Node.js ne supporte pas les variables globales',
          'Parce que la mémoire vive (RAM) est volatile — elle est effacée quand le processus s\'arrête',
          'Parce que Express réinitialise les variables à chaque requête',
          'Parce que les tableaux JS ne peuvent pas stocker des données persistantes'
        ],
        correct: 1,
        explication: 'Les variables JavaScript en mémoire sont dans la RAM, qui est volatile. Quand le processus Node.js s\'arrête (Ctrl+C, crash, redémarrage), toute la mémoire est libérée. Pour la persistance, il faut écrire sur le disque (fichier JSON, SQLite, MongoDB).'
      },
      {
        q: "Dans la classe JsonDB, que fait la méthode _load() ?",
        options: [
          'Elle charge les modules npm nécessaires',
          'Elle lit le fichier JSON du disque et le parse, ou retourne {} si le fichier est absent',
          'Elle initialise une connexion à la base de données',
          'Elle valide que le fichier JSON respecte un schéma'
        ],
        correct: 1,
        explication: '_load() utilise fs.readFileSync() pour lire le fichier et JSON.parse() pour le convertir en objet. Le try/catch gère le cas où le fichier n\'existe pas encore (ENOENT) ou contient du JSON invalide, en retournant une structure vide par défaut.'
      },
      {
        q: "Comment calcule-t-on un ID auto-increment dans la classe JsonDB ?",
        options: [
          'item.id = this.findAll().length',
          'item.id = Math.max(...ids) + 1 (ou 1 si le tableau est vide)',
          'item.id = Date.now()',
          'item.id = crypto.randomUUID()'
        ],
        correct: 1,
        explication: 'Math.max(...all.map(i => i.id)) + 1 trouve le plus grand ID existant et l\'incrémente. Si le tableau est vide, Math.max() retourne -Infinity, d\'où la condition : ids.length ? Math.max(...ids) + 1 : 1.'
      },
      {
        q: "Quelle méthode de Array.prototype utilise-t-on pour supprimer un élément par ID dans JsonDB ?",
        options: ['.remove()', '.filter()', '.splice()', '.delete()'],
        correct: 1,
        explication: 'delete utilise .filter() pour créer un nouveau tableau excluant l\'élément : this.data.items.filter(i => i.id !== parseInt(id)). Si la longueur avant/après est identique, l\'ID n\'existait pas. Ne jamais utiliser splice en place — préférer filter pour l\'immuabilité.'
      },
      {
        q: "Pourquoi est-il important d'utiliser parseInt() lors de la comparaison des IDs ?",
        options: [
          'Pour accélérer la comparaison',
          'Parce que les IDs dans req.params sont des strings et les IDs stockés sont des numbers',
          'Pour gérer les IDs négatifs',
          'parseInt() n\'est pas nécessaire si on utilise ==='
        ],
        correct: 1,
        explication: 'req.params.id est toujours une string (\'3\'). Les IDs stockés en base sont des numbers (3). Sans parseInt(), \'3\' !== 3 et aucun élément ne sera jamais trouvé. parseInt(req.params.id) convertit la string en nombre pour une comparaison correcte.'
      },
      {
        q: "Quelle est la principale différence entre SQLite et MongoDB ?",
        options: [
          'SQLite est payant, MongoDB est gratuit',
          'SQLite est relationnel (SQL, tables, jointures), MongoDB est NoSQL orienté document (JSON/BSON)',
          'SQLite nécessite un serveur dédié, MongoDB fonctionne dans un fichier',
          'Ils sont identiques mais avec une syntaxe différente'
        ],
        correct: 1,
        explication: 'SQLite est une base de données relationnelle stockée dans un fichier .db. MongoDB est une base NoSQL orientée document stockant des JSON. SQLite utilise SQL et est idéal pour les données structurées avec relations. MongoDB est flexible pour des schémas évolutifs.'
      },
      {
        q: "Dans quel cas préférer SQLite plutôt qu'un fichier JSON (JsonDB) ?",
        options: [
          'Quand on a moins de 100 entrées',
          'Quand on a besoin de requêtes SQL complexes, de jointures, d\'index ou de transactions',
          'SQLite est toujours meilleur que JSON pour la persistance',
          'Quand on utilise Windows'
        ],
        correct: 1,
        explication: 'JsonDB est simple et suffit pour le prototypage. SQLite s\'impose quand on a besoin de filtres complexes (WHERE), de tris sur index, de jointures entre tables ou de transactions ACID. SQLite est aussi plus performant pour des milliers d\'enregistrements.'
      },
      {
        q: "Qu'est-ce qu'un ODM (Object-Document Mapper) comme Mongoose ?",
        options: [
          'Un outil pour convertir SQL en NoSQL',
          'Une bibliothèque qui mappe des objets JavaScript sur des documents MongoDB, avec validation et schémas',
          'Un gestionnaire de fichiers JSON',
          'Un framework de routing pour Express'
        ],
        correct: 1,
        explication: 'Mongoose est un ODM pour MongoDB. Il définit des schémas (structure + validation), des modèles (classes JS mappées sur des collections MongoDB) et fournit des méthodes comme .find(), .create(), .findByIdAndUpdate(). L\'équivalent d\'un ORM pour les bases relationnelles.'
      },
      {
        q: "Comment s'assure-t-on que les données seedées ne sont insérées qu'une seule fois au démarrage ?",
        options: [
          'En supprimant puis recréant la base à chaque démarrage',
          'En vérifiant que la base est vide (db.findAll().length === 0) avant d\'insérer les données de seed',
          'En utilisant un flag dans package.json',
          'Node.js le fait automatiquement'
        ],
        correct: 1,
        explication: 'La vérification if (db.findAll().length === 0) { seedData(); } assure que le seed ne s\'exécute que si la base est vide. Sans cette vérification, chaque redémarrage du serveur ajouterait des doublons.'
      },
      {
        q: "Quelle est la meilleure pratique pour structurer le fichier JSON d'une JsonDB avec plusieurs entités ?",
        options: [
          'Un fichier JSON par entité (articles.json, users.json)',
          'Tout dans un seul tableau à plat',
          'Un fichier JSON global avec une propriété par entité : { articles: [], users: [] }',
          'Les deux options A et C sont correctes selon le contexte'
        ],
        correct: 3,
        explication: 'Les deux approches sont valides. Un fichier par entité (A) est plus simple à gérer indépendamment. Un fichier global (C) facilite les opérations transactionnelles entre entités. Pour des petits projets, un fichier par entité est plus clair. Pour la formation, nous utilisons un fichier par entité.'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N10 — Authentification JWT
  // ══════════════════════════════════════════════════════════
  N10: {
    emoji: '🔐',
    title: 'Authentification JWT',
    questions: [
      {
        q: "Quelle est la structure d'un token JWT ?",
        options: [
          'username:password encodé en base64',
          'header.payload.signature — trois parties encodées en base64url séparées par des points',
          'Un UUID aléatoire stocké en base de données',
          'Un hash SHA256 du mot de passe'
        ],
        correct: 1,
        explication: 'Un JWT est composé de 3 parties séparées par des points : header (algorithme), payload (données : id, role, exp...) et signature (HMAC ou RSA). Le header et payload sont encodés en base64url, pas chiffrés — ne pas y mettre de données sensibles.'
      },
      {
        q: "Quelle fonction de jsonwebtoken permet de créer un token ?",
        options: ['jwt.encode()', 'jwt.create()', 'jwt.sign()', 'jwt.generate()'],
        correct: 2,
        explication: 'jwt.sign(payload, secret, options) crée un token JWT. Le payload est l\'objet de données à inclure (id, email, role). Le secret est une clé privée pour signer. Options includes expiresIn (\'7d\', \'1h\', etc.).'
      },
      {
        q: "Que fait jwt.verify(token, secret) ?",
        options: [
          'Il décode le payload sans vérifier la signature',
          'Il vérifie la signature et l\'expiration du token, puis retourne le payload si valide',
          'Il rafraîchit automatiquement le token expiré',
          'Il revoke le token dans la base de données'
        ],
        correct: 1,
        explication: 'jwt.verify() vérifie que le token n\'a pas été altéré (signature HMAC) et qu\'il n\'est pas expiré. Si la vérification échoue, il lève une exception : JsonWebTokenError (signature invalide) ou TokenExpiredError (expiré). Le payload est retourné en cas de succès.'
      },
      {
        q: "Comment bcrypt.hash() sécurise-t-il les mots de passe ?",
        options: [
          'Il chiffre le mot de passe avec AES-256',
          'Il encode le mot de passe en base64',
          'Il applique une fonction de hachage lente avec un salt aléatoire — irréversible',
          'Il stocke le mot de passe dans une variable d\'environnement'
        ],
        correct: 2,
        explication: 'bcrypt.hash(password, 10) applique un algorithme de hachage adaptatif avec un salt aléatoire (sel). Le résultat est irréversible (on ne peut pas retrouver le mot de passe depuis le hash). Le coût (10 = salt rounds) rend les attaques force brute très lentes.'
      },
      {
        q: "Comment envoie-t-on un token JWT dans les headers d'une requête HTTP ?",
        options: [
          'Cookie: jwt=eyJhbGc...',
          'Authorization: Bearer eyJhbGc...',
          'X-Token: eyJhbGc...',
          'JWT-Token: eyJhbGc...'
        ],
        correct: 1,
        explication: 'La convention est Authorization: Bearer <token>. Le préfixe "Bearer" (porteur) indique le schéma d\'authentification. Côté serveur : const header = req.headers.authorization; if (header?.startsWith(\'Bearer \')) { const token = header.slice(7); }.'
      },
      {
        q: "Quelle est la différence entre le status 401 et le status 403 ?",
        options: [
          'Ils sont synonymes — utiliser l\'un ou l\'autre',
          '401 = non authentifié (token absent/invalide), 403 = authentifié mais pas autorisé (rôle insuffisant)',
          '401 = erreur serveur, 403 = erreur client',
          '403 = token expiré, 401 = token invalide'
        ],
        correct: 1,
        explication: '401 Unauthorized = l\'identité n\'est pas établie (token absent, expiré ou invalide). 403 Forbidden = l\'utilisateur est identifié mais n\'a pas les permissions (rôle user vs admin). Un utilisateur connecté qui accède à /admin sans droits reçoit un 403.'
      },
      {
        q: "Pourquoi faut-il définir un expiresIn dans jwt.sign() ?",
        options: [
          'C\'est obligatoire — jwt.sign() lève une erreur sans expiresIn',
          'Pour limiter la durée de validité du token — un token volé ne sera utilisable que jusqu\'à son expiration',
          'Pour éviter que la base de données ne soit pleine',
          'Pour réduire la taille du token'
        ],
        correct: 1,
        explication: 'Sans expiration, un token volé est valide indéfiniment. Avec expiresIn (\'7d\', \'1h\'...), le token devient invalide après la durée définie. Cela limite la fenêtre d\'exploitation en cas de vol. Les access tokens courts (15min, 1h) sont recommandés en production.'
      },
      {
        q: "Comment protéger une route Express pour qu'elle nécessite un token JWT valide ?",
        options: [
          'En ajoutant if (req.authenticated) au début de chaque handler',
          'En utilisant un middleware verifyToken qui vérifie le header Authorization avant le handler de route',
          'En configurant Express pour forcer HTTPS',
          'En ajoutant app.secure() avant les routes protégées'
        ],
        correct: 1,
        explication: 'On crée un middleware verifyToken(req, res, next) qui extrait et vérifie le token. En cas de succès, il stocke req.user = payload et appelle next(). Ensuite : app.get(\'/protected\', verifyToken, handler). Le middleware est réutilisable sur toutes les routes protégées.'
      },
      {
        q: "Quelle est la différence entre bcrypt.hash() et bcrypt.compare() ?",
        options: [
          'hash() crée un hash, compare() vérifie si un plaintext correspond à un hash — sans jamais recalculer le hash original',
          'hash() est synchrone, compare() est asynchrone',
          'compare() recalcule le hash et compare les deux chaînes',
          'Ils sont interchangeables'
        ],
        correct: 0,
        explication: 'bcrypt.hash(plain, 10) crée un hash irréversible. bcrypt.compare(plain, hash) vérifie si plain correspond à hash — bcrypt recalcule le hash avec le salt extrait du hash stocké et compare. On ne peut pas retrouver le plain depuis le hash.'
      },
      {
        q: "Qu'est-ce qu'un refresh token et pourquoi l'utilise-t-on ?",
        options: [
          'Un token qui recharge la page automatiquement',
          'Un token de longue durée utilisé pour obtenir un nouvel access token sans se reconnecter',
          'Un duplicata de l\'access token stocké en base de données',
          'Un token utilisé uniquement pour les API publiques'
        ],
        correct: 1,
        explication: 'Les access tokens ont une courte durée (15min-1h). Un refresh token (longue durée : 7-30j) est stocké sécurisément (httpOnly cookie). Quand l\'access token expire, le client envoie le refresh token pour obtenir un nouveau access token sans redemander les identifiants.'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // N11 — Sécurité & Production
  // ══════════════════════════════════════════════════════════
  N11: {
    emoji: '🛡️',
    title: 'Sécurité & Production',
    questions: [
      {
        q: "Quel est le rôle du middleware helmet() dans Express ?",
        options: [
          'Il chiffre le body de toutes les requêtes',
          'Il configure automatiquement une quinzaine d\'en-têtes HTTP de sécurité (CSP, X-Frame-Options, etc.)',
          'Il valide les tokens JWT sur toutes les routes',
          'Il active le protocole HTTPS sur le serveur'
        ],
        correct: 1,
        explication: 'helmet() est un middleware qui définit automatiquement des en-têtes HTTP de sécurité : Content-Security-Policy, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Strict-Transport-Security, etc. Ces en-têtes protègent contre les attaques XSS, clickjacking et injection MIME.'
      },
      {
        q: "À quoi sert le middleware cors() ?",
        options: [
          'À compresser les réponses pour réduire la bande passante',
          'À ajouter des headers Access-Control-* qui permettent aux navigateurs de faire des requêtes cross-origin',
          'À bloquer automatiquement toutes les requêtes externes',
          'À valider le Content-Type des requêtes entrantes'
        ],
        correct: 1,
        explication: 'CORS (Cross-Origin Resource Sharing) contrôle quelles origines peuvent appeler l\'API depuis un navigateur. cors({ origin: [\'http://localhost:3000\'] }) ajoute les headers Access-Control-Allow-Origin appropriés. Sans cors, les navigateurs bloquent les requêtes cross-origin par politique de sécurité.'
      },
      {
        q: "Comment configurer express-rate-limit pour limiter à 100 requêtes par 15 minutes ?",
        options: [
          'rateLimit({ requests: 100, duration: \'15min\' })',
          'rateLimit({ windowMs: 15 * 60 * 1000, max: 100 })',
          'rateLimit({ limit: 100, window: 900 })',
          'rateLimit.configure(15, 100)'
        ],
        correct: 1,
        explication: 'windowMs est la durée de la fenêtre en millisecondes (15 * 60 * 1000 = 15 minutes). max est le nombre max de requêtes par IP dans cette fenêtre. Après max requêtes, le client reçoit une 429 Too Many Requests jusqu\'à la fin de la fenêtre.'
      },
      {
        q: "Pourquoi require('dotenv').config() doit être en PREMIÈRE ligne du fichier ?",
        options: [
          'C\'est une convention stylistique sans impact fonctionnel',
          'Pour que process.env soit peuplé avant que les autres modules (qui en ont besoin) ne soient importés',
          'Parce que dotenv ne fonctionne pas après require() d\'autres modules',
          'Pour éviter les conflits avec le module path'
        ],
        correct: 1,
        explication: 'require() charge les modules synchronement. Si dotenv.config() est appelé après require(\'express\') ou require(\'jsonwebtoken\'), ces modules peuvent lire process.env.JWT_SECRET qui est encore undefined. Mettre dotenv en premier garantit que toutes les variables sont disponibles dès le début.'
      },
      {
        q: "Quelle est la signature de la fonction asyncHandler et pourquoi est-elle utile ?",
        options: [
          'asyncHandler(fn) → fn(req, res) — simplifie async/await',
          'asyncHandler(fn) → (req, res, next) => Promise.resolve(fn(req,res,next)).catch(next) — propage les erreurs async',
          'asyncHandler(fn) → async fn — convertit une fonction normale en async',
          'asyncHandler(fn) → try { fn() } catch {} — catch silencieux'
        ],
        correct: 1,
        explication: 'asyncHandler enveloppe une fonction async dans un middleware Express. Sans lui, une erreur dans une route async (ex: fichier inexistant) n\'est pas capturée par Express et le serveur peut planter. .catch(next) propage l\'erreur vers le middleware d\'erreur (err, req, res, next).'
      },
      {
        q: "Pourquoi un error handler de production ne doit-il pas retourner err.stack au client ?",
        options: [
          'Le stack trace est trop long pour être transmis en JSON',
          'Le stack trace révèle les chemins de fichiers, versions, architecture interne — informations précieuses pour un attaquant',
          'err.stack n\'existe pas en production',
          'Le client ne peut pas parser le stack trace'
        ],
        correct: 1,
        explication: 'Le stack trace contient des chemins absolus (/home/user/app/node_modules/...), les noms de fichiers sources, les numéros de lignes et les versions des dépendances. Ces informations permettent à un attaquant de cibler des vulnérabilités connues. En production, retourner uniquement "Erreur serveur interne".'
      },
      {
        q: "Pourquoi utiliser express.json({ limit: '10kb' }) plutôt que express.json() ?",
        options: [
          'Pour accepter uniquement les requêtes de moins de 10kb',
          'Pour limiter la taille du body et protéger contre les attaques par payload géant (DoS)',
          'Pour réduire l\'utilisation mémoire en production',
          'Les deux sont strictement équivalents'
        ],
        correct: 1,
        explication: 'Sans limite, un attaquant peut envoyer un body de plusieurs GB, épuisant la mémoire du serveur (attaque DoS). limit: \'10kb\' (ou \'1mb\' selon l\'usage) rejette les requêtes trop volumineuses avec un 413 Payload Too Large avant même de les parser.'
      },
      {
        q: "Que fait process.exit(1) et quand l'utiliser ?",
        options: [
          'Redémarre le serveur Node.js automatiquement',
          'Arrête le processus Node.js avec un code d\'erreur 1 — à utiliser quand des variables d\'environnement critiques sont manquantes',
          'Ferme toutes les connexions HTTP actives',
          'Vide le cache des modules require()'
        ],
        correct: 1,
        explication: 'process.exit(1) termine immédiatement le processus avec le code de sortie 1 (erreur). Utiliser au démarrage si des variables requises manquent (JWT_SECRET, DB_URL) — mieux vaut crasher explicitement que démarrer avec une configuration invalide et avoir des erreurs imprévisibles en runtime.'
      },
      {
        q: "Quelle est la bonne façon de stocker un secret JWT ?",
        options: [
          'En dur dans le code source : const SECRET = \'my_secret\'',
          'Dans un commentaire du fichier server.js',
          'Dans une variable d\'environnement : process.env.JWT_SECRET (chargée depuis .env)',
          'Dans un fichier secrets.json commité dans git'
        ],
        correct: 2,
        explication: 'Les secrets ne doivent jamais être dans le code source (risque de leak dans git). process.env.JWT_SECRET lit la valeur depuis les variables d\'environnement. En développement, utiliser .env (dans .gitignore). En production, utiliser les secrets du provider cloud (AWS Secrets Manager, Heroku Config Vars, etc.).'
      },
      {
        q: "Pourquoi configurer morgan(\'dev\') uniquement en développement ?",
        options: [
          'morgan ralentit trop les performances en production',
          'En production, les logs doivent aller dans un système structuré (fichier, ELK) — pas en stdout console',
          'morgan n\'est pas compatible avec Node.js en production',
          'Pour réduire la taille du bundle'
        ],
        correct: 1,
        explication: 'En production, les logs HTTP doivent être structurés (JSON), horodatés et centralisés dans un système d\'observabilité (ELK, Datadog, Splunk). morgan(\'dev\') affiche du texte coloré sur stdout — inutilisable en production. Utiliser morgan(\'combined\') redirigé vers un logger comme winston ou pino en prod.'
      },
    ]
  },

  // ══════════════════════════════════════════════════════════
  // NFINAL — QCM Final — 20 questions mixtes
  // ══════════════════════════════════════════════════════════
  NFINAL: {
    emoji: '🏆',
    title: 'QCM Final — Node.js & Express',
    questions: [
      {
        q: "Quelle est la commande pour lancer un serveur Node.js en lisant le script 'start' de package.json ?",
        options: ['node server.js', 'npm run start', 'npm start', 'node start'],
        correct: 2,
        explication: '"start" est un script spécial de npm qui peut être lancé avec npm start (sans "run"). Pour tous les autres scripts personnalisés, il faut npm run <nom>. npm run start fonctionne aussi mais npm start est la convention.'
      },
      {
        q: "Quelle variable Node.js contient le chemin absolu du dossier du fichier courant ?",
        options: ['process.cwd()', '__filename', '__dirname', 'path.current()'],
        correct: 2,
        explication: '__dirname est le chemin absolu du répertoire du fichier JS en cours d\'exécution. process.cwd() est le répertoire de travail courant (où node a été lancé). __filename est le chemin complet du fichier courant.'
      },
      {
        q: "Comment active-t-on le parsing du body JSON dans Express ?",
        options: [
          'app.use(express.bodyParser())',
          'app.use(express.json())',
          'app.use(JSON.parse)',
          'app.json(true)'
        ],
        correct: 1,
        explication: 'express.json() est un middleware intégré depuis Express 4.16 qui parse automatiquement les requêtes avec Content-Type: application/json. Sans lui, req.body est undefined pour les requêtes POST/PUT/PATCH.'
      },
      {
        q: "Quel status HTTP retourne-t-on après la création réussie d'une ressource (POST) ?",
        options: ['200 OK', '201 Created', '202 Accepted', '204 No Content'],
        correct: 1,
        explication: '201 Created est le code sémantiquement correct pour signaler qu\'une ressource a été créée. 200 OK indique un succès générique. 204 No Content est pour les suppressions. Utiliser les bons status codes rend l\'API plus intuitive pour les clients.'
      },
      {
        q: "Quelle méthode permet de créer un routeur Express modulaire ?",
        options: ['express.createRouter()', 'new express.Router()', 'express.Router()', 'app.createRouter()'],
        correct: 2,
        explication: 'express.Router() retourne une instance de mini-application Express. On y définit des routes (router.get, router.post...) et on l\'exporte avec module.exports = router. On le monte dans l\'app principale avec app.use(\'/prefix\', router).'
      },
      {
        q: "Dans la classe JsonDB, pourquoi utilise-t-on try/catch dans _load() ?",
        options: [
          'Pour ignorer toutes les erreurs de manière générale',
          'Pour gérer le cas où le fichier JSON n\'existe pas encore (ENOENT) et retourner une structure vide',
          'Pour valider que le JSON respecte un schéma défini',
          'try/catch est requis syntaxiquement avec fs.readFileSync'
        ],
        correct: 1,
        explication: 'Au premier lancement, le fichier db.json n\'existe pas encore. Sans try/catch, readFileSync lancerait une erreur ENOENT qui crasherait le serveur. Le catch retourne une structure vide par défaut, permettant au serveur de démarrer normalement et au fichier d\'être créé lors du premier insert.'
      },
      {
        q: "Comment propager une erreur vers le middleware d'erreurs Express depuis une route ?",
        options: [
          'throw new Error(\'message\')',
          'res.error(\'message\')',
          'next(new Error(\'message\'))',
          'return res.status(500)'
        ],
        correct: 2,
        explication: 'next(err) propage l\'erreur vers le prochain middleware avec 4 paramètres (err, req, res, next). throw ne fonctionnerait pas dans les routes async sans être catchée. next(err) est la façon idiomatique Express de déléguer la gestion d\'erreur.'
      },
      {
        q: "Quelle est la signature complète d'un token JWT ?",
        options: [
          'username.password.role encodés en base64',
          'header.payload.signature — base64url séparés par des points',
          'Un UUID v4 aléatoire',
          'AES-256(userId + timestamp + secret)'
        ],
        correct: 1,
        explication: 'JWT = header (algo) + "." + payload (données) + "." + signature (HMAC). Les trois parties sont encodées en base64url. Le payload est lisible sans la clé — ne jamais y stocker des mots de passe. La signature garantit l\'intégrité.'
      },
      {
        q: "À quoi sert helmet() dans une application Express ?",
        options: [
          'À valider les tokens JWT sur toutes les routes protégées',
          'À configurer automatiquement des en-têtes HTTP de sécurité',
          'À limiter le nombre de requêtes par IP',
          'À parser les cookies des requêtes HTTP'
        ],
        correct: 1,
        explication: 'helmet() configure automatiquement ~15 en-têtes de sécurité HTTP : X-Content-Type-Options, X-Frame-Options, Content-Security-Policy, etc. Ces en-têtes protègent contre les attaques courantes (XSS, clickjacking, MIME sniffing) avec une seule ligne de code.'
      },
      {
        q: "Comment lire une variable d'environnement dans Node.js ?",
        options: [
          'env.get(\'PORT\')',
          'process.env.PORT',
          'require(\'env\').PORT',
          'global.env.PORT'
        ],
        correct: 1,
        explication: 'process.env est un objet contenant toutes les variables d\'environnement. process.env.PORT lit la variable PORT. Avec dotenv, les variables du fichier .env sont chargées dans process.env. Toujours fournir une valeur par défaut : const PORT = process.env.PORT || 3000.'
      },
      {
        q: "Quelle est la différence entre req.params et req.query ?",
        options: [
          'req.params lit le body, req.query les headers',
          'req.params lit les paramètres d\'URL (:id dans /users/:id), req.query lit les paramètres de query string (?page=2)',
          'Ils sont identiques et interchangeables',
          'req.query lit les paramètres d\'URL, req.params la query string'
        ],
        correct: 1,
        explication: 'req.params.id lit les paramètres de la route (/users/:id → req.params.id). req.query.page lit les paramètres de la query string (/users?page=2 → req.query.page === \'2\'). req.body contient le body de la requête (POST/PUT).'
      },
      {
        q: "Comment bcrypt stocke-t-il un mot de passe de manière sécurisée ?",
        options: [
          'Il chiffre le mot de passe avec la clé JWT_SECRET',
          'Il encode en base64 le mot de passe',
          'Il applique un hash irréversible avec un salt aléatoire intégré',
          'Il stocke un SHA256 du mot de passe'
        ],
        correct: 2,
        explication: 'bcrypt.hash(password, 10) génère un salt aléatoire, l\'intègre dans le hash final, et retourne une chaîne comme $2b$10$salt.hash. bcrypt.compare(plain, hash) reextrait le salt et recalcule le hash pour comparer. Le résultat est irréversible — on ne peut pas retrouver le mot de passe depuis le hash.'
      },
      {
        q: "Quel status HTTP retourner quand une ressource demandée n'existe pas ?",
        options: ['400 Bad Request', '401 Unauthorized', '403 Forbidden', '404 Not Found'],
        correct: 3,
        explication: '404 Not Found est le status sémantiquement correct quand la ressource identifiée par l\'URL n\'existe pas. 400 = requête malformée. 401 = non authentifié. 403 = authentifié mais pas autorisé. 404 = identité établie, requête valide, mais ressource absente.'
      },
      {
        q: "Pourquoi utiliser express-rate-limit dans une API ?",
        options: [
          'Pour limiter la taille des fichiers uploadés',
          'Pour protéger contre les attaques DDoS et le brute-force en limitant les requêtes par IP',
          'Pour réduire le temps de réponse de l\'API',
          'Pour valider automatiquement le format des requêtes'
        ],
        correct: 1,
        explication: 'Rate limiting limite le nombre de requêtes qu\'une IP peut faire dans une fenêtre de temps. Cela protège contre le brute-force d\'authentification, le scraping abusif et les attaques DDoS basiques. Un attaquant qui atteint la limite reçoit une 429 Too Many Requests.'
      },
      {
        q: "Quelle méthode de tableau utilise-t-on pour fusionner des objets lors d'une mise à jour (PATCH) ?",
        options: [
          'Object.merge(ancien, nouveau)',
          '{ ...ancien, ...nouveau }',
          'ancien.extend(nouveau)',
          'Object.combine(ancien, nouveau)'
        ],
        correct: 1,
        explication: 'Le spread operator { ...ancien, ...nouveau } crée un nouvel objet en copiant d\'abord les propriétés de ancien, puis celles de nouveau (qui écrasent les propriétés homonymes). C\'est le pattern idiomatique pour les mises à jour PATCH : { ...items[idx], ...req.body, id: items[idx].id }.'
      },
      {
        q: "Quel middleware Express faut-il définir EN DERNIER dans server.js ?",
        options: [
          'app.use(express.json())',
          'app.use(cors())',
          'Le middleware 404 et l\'error handler (err, req, res, next)',
          'app.use(morgan(\'dev\'))'
        ],
        correct: 2,
        explication: 'Le middleware 404 (app.use((req, res) => res.status(404)...)) doit être APRÈS toutes les routes pour catcher les URLs non définies. L\'error handler (4 params) doit être en TOUT DERNIER pour capturer toutes les erreurs propagées par next(err).'
      },
      {
        q: "Que retourne fs.readFileSync(path, 'utf-8') si le fichier n'existe pas ?",
        options: [
          'null',
          'undefined',
          'Une chaîne vide \'\'',
          'Une exception avec code ENOENT'
        ],
        correct: 3,
        explication: 'fs.readFileSync() lève une exception si le fichier est introuvable. L\'erreur a le code ENOENT (Error NO ENTry). C\'est pourquoi JsonDB._load() utilise try/catch : pour intercepter cette erreur et retourner une structure par défaut au lieu de faire crasher le serveur.'
      },
      {
        q: "Comment protéger une route Express pour qu'elle requière une authentification JWT ?",
        options: [
          'app.get(\'/protected\', { auth: true }, handler)',
          'app.get(\'/protected\', verifyToken, handler) — en passant le middleware verifyToken avant le handler',
          'app.secure(\'/protected\', handler)',
          'app.get(\'/protected\').auth(verifyToken).then(handler)'
        ],
        correct: 1,
        explication: 'Express accepte plusieurs middlewares pour une route : app.get(path, middleware1, middleware2, handler). En passant verifyToken avant le handler, Express l\'exécute d\'abord. Si le token est invalide, verifyToken appelle res.status(401).json() et la chaîne s\'arrête. Sinon next() appelle le handler.'
      },
      {
        q: "Quel est le rôle de next() dans un middleware Express ?",
        options: [
          'Envoyer la réponse HTTP au client',
          'Passer le contrôle au prochain middleware ou handler dans la chaîne de traitement',
          'Créer la prochaine route Express',
          'Terminer le processus Node.js'
        ],
        correct: 1,
        explication: 'next() est une fonction fournie par Express qui délègue le contrôle au prochain middleware ou handler dans la chaîne. next() passe au suivant, next(\'route\') saute au prochain handler de route, next(err) propage une erreur vers l\'error handler. Sans next(), la requête est bloquée.'
      },
      {
        q: "Quelle est la structure complète recommandée d'une API REST Express en production ?",
        options: [
          'Un seul fichier server.js contenant tout le code',
          'server.js + routes/ + middleware/ + lib/ (db, utils) avec séparation des responsabilités',
          'Uniquement des controllers sans fichier de routes',
          'Un fichier index.js par endpoint API'
        ],
        correct: 1,
        explication: 'L\'architecture production recommandée : server.js (entry point, middleware globaux), routes/ (un fichier par ressource), middleware/ (auth, validation), lib/ (db, helpers). Cette séparation facilite la maintenance, les tests et la collaboration. La formation l\'illustre avec le projet final Blog API.'
      },
    ]
  },

};

// ── Export pour les navigateurs et Node.js ──────────────────
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QUIZ_DATA };
}
