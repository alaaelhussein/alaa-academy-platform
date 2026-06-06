// N07 — Routing Modulaire — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('express.Router()'))
      return '❌ Utilisez express.Router() pour créer un routeur';
    if (!code.includes('router.get'))
      return '❌ Ajoutez au moins une route avec router.get()';
    return '✅ Routeur basique créé avec express.Router() !';
  },
  2(code) {
    if (!code.includes('app.use('))
      return '❌ Montez le routeur avec app.use()';
    if (!code.includes('Router'))
      return '❌ Utilisez express.Router() pour créer le routeur';
    return '✅ Routeur monté avec un préfixe via app.use() !';
  },
  3(code) {
    if (!code.includes('router.route('))
      return '❌ Utilisez router.route() pour chaîner les méthodes';
    if (!code.includes('.get('))
      return '❌ Ajoutez .get() à la chaîne router.route()';
    if (!code.includes('.post('))
      return '❌ Ajoutez .post() à la chaîne router.route()';
    return '✅ Routes chaînées avec router.route() — propre et concis !';
  },
  4(code) {
    if (!code.includes('router.param('))
      return '❌ Utilisez router.param() pour le middleware de paramètre';
    return '✅ Middleware de paramètre avec router.param() !';
  },
  5(code) {
    if (!code.includes('module.exports'))
      return '❌ Exportez le routeur avec module.exports';
    if (!code.includes('Router'))
      return '❌ Créez un routeur avec express.Router()';
    return '✅ Fichier de routes avec module.exports = router !';
  },
  6(code) {
    if (!code.includes('module.exports'))
      return '❌ Exportez le controller avec module.exports';
    if (!code.includes('function') && !code.includes('=>'))
      return '❌ Définissez des fonctions dans le controller';
    if (code.includes('Router'))
      return '❌ Un controller ne doit pas contenir express.Router() — c\'est le rôle du fichier routes/';
    return '✅ Controller séparé exporté correctement !';
  },
  7(code) {
    if (!code.includes('Router()'))
      return '❌ Créez des routeurs avec Router()';
    if (!code.includes('use('))
      return '❌ Montez les routeurs avec use()';
    const routerCount = (code.match(/Router\(\)/g) || []).length;
    if (routerCount < 2)
      return '❌ Créez au moins 2 routeurs imbriqués';
    return '✅ Sous-routeurs imbriqués créés avec succès !';
  },
  8(code) {
    if (!code.includes('router.use('))
      return '❌ Utilisez router.use() pour un middleware router-level';
    if (!code.includes('next()'))
      return '❌ Appelez next() dans votre middleware';
    return '✅ Middleware router-level avec router.use() et next() !';
  },
  9(code) {
    if (!code.includes('req.params'))
      return '❌ Accédez aux paramètres avec req.params';
    if (!code.includes('router'))
      return '❌ Utilisez un routeur express.Router()';
    return '✅ Routes avec paramètres dynamiques — req.params utilisé !';
  },
  10(code) {
    if (!code.includes('Router'))
      return '❌ Utilisez express.Router() dans votre architecture';
    if (!code.includes('module.exports'))
      return '❌ Exportez vos routeurs avec module.exports';
    if (!code.includes('app.use'))
      return '❌ Montez vos routeurs dans le serveur avec app.use()';
    if (code.length <= 300)
      return '❌ Le code est trop court — créez une architecture complète avec au moins 3 fichiers simulés';
    return '✅ Architecture complète avec routeurs modulaires — excellent !';
  }
};

const solutions = {
  1: `// EX1 — Routeur basique avec express.Router()
const express = require('express');
const router  = express.Router();

// Routes relatives (le préfixe est défini lors du montage)
router.get('/', (req, res) => {
  res.json({ success: true, message: 'Liste des ressources' });
});

router.get('/:id', (req, res) => {
  res.json({ success: true, id: req.params.id });
});

router.post('/', (req, res) => {
  res.status(201).json({ success: true, data: req.body });
});

module.exports = router;`,

  2: `// EX2 — Monter un routeur avec un préfixe
const express = require('express');
const app    = express();

app.use(express.json());

// Créer et monter un routeur avec préfixe /api/products
const productsRouter = express.Router();

productsRouter.get('/', (req, res) => {
  res.json({ success: true, data: ['laptop', 'mouse', 'keyboard'] });
});

// Montage : toutes les routes /api/products/* sont gérées par productsRouter
app.use('/api/products', productsRouter);

app.listen(3000, () => console.log('Serveur démarré sur le port 3000'));`,

  3: `// EX3 — router.route() chaîné
const express = require('express');
const router  = express.Router();

let items = [{ id: 1, name: 'Item A' }, { id: 2, name: 'Item B' }];
let nextId = 3;

// Chaîner GET et POST sur la même URL /
router.route('/')
  .get((req, res) => {
    res.json({ success: true, data: items });
  })
  .post((req, res) => {
    const item = { id: nextId++, name: req.body.name };
    items.push(item);
    res.status(201).json({ success: true, data: item });
  });

// Chaîner GET, PUT, DELETE sur /:id
router.route('/:id')
  .get((req, res) => {
    const item = items.find(i => i.id === +req.params.id);
    if (!item) return res.status(404).json({ success: false, error: 'Non trouvé' });
    res.json({ success: true, data: item });
  })
  .put((req, res) => {
    const idx = items.findIndex(i => i.id === +req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, error: 'Non trouvé' });
    items[idx] = { ...items[idx], ...req.body };
    res.json({ success: true, data: items[idx] });
  })
  .delete((req, res) => {
    items = items.filter(i => i.id !== +req.params.id);
    res.status(204).send();
  });

module.exports = router;`,

  4: `// EX4 — router.param() — Middleware de paramètre
const express = require('express');
const router  = express.Router();

let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob'   }
];

// router.param s'exécute automatiquement quand :id est dans la route
router.param('id', (req, res, next, id) => {
  // Valider que l'id est numérique
  if (isNaN(id)) {
    return res.status(400).json({ success: false, error: 'ID invalide' });
  }
  // Charger la ressource et l'attacher à req
  const user = users.find(u => u.id === +id);
  if (!user) {
    return res.status(404).json({ success: false, error: 'Utilisateur non trouvé' });
  }
  req.user = user; // Disponible dans tous les handlers suivants
  next();
});

// Tous ces handlers ont accès à req.user (déjà chargé et validé)
router.get('/:id', (req, res) => {
  res.json({ success: true, data: req.user });
});

router.put('/:id', (req, res) => {
  Object.assign(req.user, req.body, { id: req.user.id });
  res.json({ success: true, data: req.user });
});

module.exports = router;`,

  5: `// EX5 — Fichier de routes séparé avec module.exports
// Ce fichier : routes/articles.js
const express = require('express');
const router  = express.Router();

let articles = [
  { id: 1, title: 'Introduction Node.js', author: 'Alice' },
  { id: 2, title: 'Express en pratique',  author: 'Bob'   }
];
let nextId = 3;

router.get('/', (req, res) => {
  res.json({ success: true, data: articles });
});

router.get('/:id', (req, res) => {
  const article = articles.find(a => a.id === +req.params.id);
  if (!article) return res.status(404).json({ success: false, error: 'Non trouvé' });
  res.json({ success: true, data: article });
});

router.post('/', (req, res) => {
  const article = { id: nextId++, ...req.body };
  articles.push(article);
  res.status(201).json({ success: true, data: article });
});

// Important : exporter le routeur !
module.exports = router;
// Dans server.js : const articlesRouter = require('./routes/articles');
//                  app.use('/api/articles', articlesRouter);`,

  6: `// EX6 — Controller séparé (sans Router)
// Ce fichier : controllers/productController.js

let products = [
  { id: 1, name: 'Laptop',   price: 999 },
  { id: 2, name: 'Keyboard', price: 79  }
];
let nextId = 3;

// Chaque fonction est un handler Express (req, res)
module.exports = {
  getAll(req, res) {
    res.json({ success: true, data: products });
  },

  getOne(req, res) {
    const product = products.find(p => p.id === +req.params.id);
    if (!product)
      return res.status(404).json({ success: false, error: 'Produit non trouvé' });
    res.json({ success: true, data: product });
  },

  create(req, res) {
    const { name, price } = req.body;
    if (!name || price === undefined)
      return res.status(400).json({ success: false, error: 'name et price requis' });
    const product = { id: nextId++, name, price };
    products.push(product);
    res.status(201).json({ success: true, data: product });
  },

  remove(req, res) {
    const before = products.length;
    products = products.filter(p => p.id !== +req.params.id);
    if (products.length === before)
      return res.status(404).json({ success: false, error: 'Produit non trouvé' });
    res.status(204).send();
  }
};`,

  7: `// EX7 — Sous-routeurs imbriqués
const express   = require('express');
const apiRouter = express.Router();      // Routeur principal /api
const v1Router  = express.Router();      // Sous-routeur /api/v1

// Routeurs de ressources
const usersRouter    = express.Router();
const productsRouter = express.Router();

usersRouter.get('/',    (req, res) => res.json({ data: 'liste users' }));
usersRouter.get('/:id', (req, res) => res.json({ data: 'user ' + req.params.id }));

productsRouter.get('/', (req, res) => res.json({ data: 'liste products' }));

// Imbriquer : v1 monte users et products
v1Router.use('/users',    usersRouter);
v1Router.use('/products', productsRouter);

// api monte v1
apiRouter.use('/v1', v1Router);

// Dans server.js :
// app.use('/api', apiRouter);
// => /api/v1/users, /api/v1/products

module.exports = apiRouter;`,

  8: `// EX8 — Middleware router-level avec router.use()
const express = require('express');
const router  = express.Router();

// Middleware local : log de toutes les requêtes passant par ce routeur
router.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(\`[\${timestamp}] \${req.method} \${req.path}\`);
  next(); // Important : toujours appeler next() !
});

// Middleware d'authentification local
router.use((req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey) {
    return res.status(401).json({
      success: false,
      error: 'API key manquante — header x-api-key requis'
    });
  }
  req.apiKey = apiKey; // Attacher pour les handlers suivants
  next();
});

// Ces routes nécessitent le passage des 2 middlewares ci-dessus
router.get('/', (req, res) => {
  res.json({ success: true, message: 'Accès autorisé', key: req.apiKey });
});

module.exports = router;`,

  9: `// EX9 — Routes avec paramètres dynamiques
const express = require('express');
const router  = express.Router();

const db = {
  categories: ['tech', 'lifestyle', 'science'],
  articles: [
    { id: 1, title: 'Node.js',   category: 'tech',      authorId: 1 },
    { id: 2, title: 'Yoga',      category: 'lifestyle', authorId: 2 },
    { id: 3, title: 'Physique',  category: 'science',   authorId: 1 }
  ],
  authors: [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob'   }
  ]
};

// /articles/:category — Filtrer par catégorie via req.params
router.get('/category/:category', (req, res) => {
  const { category } = req.params;
  const filtered = db.articles.filter(a => a.category === category);
  res.json({ success: true, category, data: filtered });
});

// /articles/:id/author — Ressource imbriquée
router.get('/:id/author', (req, res) => {
  const article = db.articles.find(a => a.id === +req.params.id);
  if (!article) return res.status(404).json({ success: false, error: 'Article non trouvé' });
  const author = db.authors.find(u => u.id === article.authorId);
  res.json({ success: true, data: { article, author } });
});

router.get('/:id', (req, res) => {
  const article = db.articles.find(a => a.id === +req.params.id);
  if (!article) return res.status(404).json({ success: false, error: 'Article non trouvé' });
  res.json({ success: true, data: article });
});

module.exports = router;`,

  10: `// EX10 — Architecture complète 3 fichiers simulés

// ══════════════════════════════════════════
// FICHIER 1 : controllers/articleController.js
// ══════════════════════════════════════════
let articles = [
  { id: 1, title: 'Node.js Express',  author: 'Alice', views: 120 },
  { id: 2, title: 'REST API Design',  author: 'Bob',   views: 85  },
  { id: 3, title: 'Routing avancé',   author: 'Alice', views: 200 }
];
let nextId = 4;

const ctrl = {
  getAll:  (req, res) => res.json({ success: true, data: articles, meta: { total: articles.length } }),
  getOne:  (req, res) => {
    const a = articles.find(a => a.id === +req.params.id);
    if (!a) return res.status(404).json({ success: false, error: 'Non trouvé' });
    res.json({ success: true, data: a });
  },
  create:  (req, res) => {
    if (!req.body.title) return res.status(400).json({ success: false, error: 'title requis' });
    const a = { id: nextId++, ...req.body, views: 0 };
    articles.push(a);
    res.status(201).json({ success: true, data: a });
  },
  update:  (req, res) => {
    const idx = articles.findIndex(a => a.id === +req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, error: 'Non trouvé' });
    articles[idx] = { ...articles[idx], ...req.body, id: articles[idx].id };
    res.json({ success: true, data: articles[idx] });
  },
  remove:  (req, res) => {
    articles = articles.filter(a => a.id !== +req.params.id);
    res.status(204).send();
  }
};
// module.exports = ctrl;

// ══════════════════════════════════════════
// FICHIER 2 : routes/articles.js
// ══════════════════════════════════════════
const express = require('express');
const Router  = express.Router;
const router  = new Router();

router.route('/').get(ctrl.getAll).post(ctrl.create);
router.route('/:id').get(ctrl.getOne).put(ctrl.update).delete(ctrl.remove);

module.exports = router;

// ══════════════════════════════════════════
// FICHIER 3 : server.js
// ══════════════════════════════════════════
const app = express();
app.use(express.json());

const articlesRouter = router; // En vrai : require('./routes/articles')
app.use('/api/v1/articles', articlesRouter);

app.get('/', (req, res) => res.json({ success: true, message: 'API v1' }));
app.use('*', (req, res) => res.status(404).json({ success: false, error: 'Route introuvable' }));

app.listen(3000, () => {
  console.log('Serveur sur http://localhost:3000');
  console.log('  GET    /api/v1/articles');
  console.log('  POST   /api/v1/articles');
  console.log('  GET    /api/v1/articles/:id');
  console.log('  PUT    /api/v1/articles/:id');
  console.log('  DELETE /api/v1/articles/:id');
});`
};

function valider(num) {
  const code = document.getElementById('ed' + num).value.trim();
  if (!code) { show(num, '❌ Éditeur vide — écrivez du code !', false); return; }
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — étudiez-la puis réessayez !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'n07-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
