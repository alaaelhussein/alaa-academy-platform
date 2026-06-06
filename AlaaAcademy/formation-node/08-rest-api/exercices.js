// N08 — REST API CRUD — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('201'))
      return '❌ Retournez le status 201 pour une création POST';
    if (!code.includes('status'))
      return '❌ Utilisez res.status() pour définir le code HTTP';
    return '✅ Status code 201 utilisé pour la création POST !';
  },
  2(code) {
    if (!code.includes('success'))
      return '❌ Incluez un champ "success" dans la réponse JSON';
    if (!code.includes('data'))
      return '❌ Incluez un champ "data" dans la réponse JSON';
    if (!code.includes('res.json'))
      return '❌ Utilisez res.json() pour envoyer la réponse';
    return '✅ Réponse JSON standardisée avec { success, data } !';
  },
  3(code) {
    if (!code.includes('req.body'))
      return '❌ Vérifiez les champs dans req.body';
    if (!code.includes('400'))
      return '❌ Retournez 400 si des champs requis sont manquants';
    if (!code.includes('return'))
      return '❌ Utilisez return pour stopper l\'exécution en cas d\'erreur';
    return '✅ Validation des champs requis avec 400 et return !';
  },
  4(code) {
    const hasRegex = code.includes('regex') || code.includes('@') && (code.includes('test') || code.includes('match'));
    if (!hasRegex)
      return '❌ Utilisez une regex (avec .test() ou .match()) pour valider l\'email';
    return '✅ Validation email avec regex !';
  },
  5(code) {
    if (!code.includes('req.query'))
      return '❌ Lisez les paramètres de pagination dans req.query';
    if (!code.includes('page') && !code.includes('limit'))
      return '❌ Supportez les paramètres ?page= et/ou ?limit=';
    if (!code.includes('slice'))
      return '❌ Utilisez .slice() pour découper les données selon la page';
    return '✅ Pagination avec req.query, page, limit et slice !';
  },
  6(code) {
    if (!code.includes('sort'))
      return '❌ Implémentez le tri avec un paramètre sort';
    if (!code.includes('req.query'))
      return '❌ Lisez les paramètres de tri depuis req.query';
    return '✅ Tri et filtrage depuis req.query !';
  },
  7(code) {
    if (!code.includes('404'))
      return '❌ Retournez 404 quand la ressource est introuvable';
    if (!code.includes('res.status'))
      return '❌ Utilisez res.status(404) pour définir le code';
    return '✅ Gestion 404 — ressource non trouvée !';
  },
  8(code) {
    if (!code.includes('422'))
      return '❌ Utilisez 422 Unprocessable Entity pour les données sémantiquement invalides';
    return '✅ Status 422 utilisé pour les données invalides !';
  },
  9(code) {
    if (!code.includes('(req, res, next)'))
      return '❌ Un middleware doit accepter (req, res, next) comme paramètres';
    if (!code.includes('module.exports'))
      return '❌ Exportez votre middleware avec module.exports';
    if (!code.includes('400'))
      return '❌ Retournez 400 si la validation échoue';
    return '✅ Middleware de validation réutilisable exporté !';
  },
  10(code) {
    if (!code.includes('success'))
      return '❌ Incluez { success } dans vos réponses';
    if (!code.includes('201'))
      return '❌ Utilisez 201 pour les créations POST';
    if (!code.includes('404'))
      return '❌ Gérez les 404 pour les ressources introuvables';
    const hasPagination = code.includes('pagination') || (code.includes('page') && code.includes('limit'));
    if (!hasPagination)
      return '❌ Implémentez la pagination (?page=, ?limit=)';
    if (code.length <= 300)
      return '❌ Le code est trop court — créez une API CRUD complète et standardisée';
    return '✅ API CRUD complète avec pagination et réponses standardisées !';
  }
};

const solutions = {
  1: `// EX1 — Status codes corrects : 201 pour POST
const express = require('express');
const router  = express.Router();
let items = [];
let nextId = 1;

router.get('/', (req, res) => {
  res.status(200).json({ success: true, data: items });
});

router.post('/', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ success: false, error: 'name requis' });
  const item = { id: nextId++, name };
  items.push(item);
  // 201 = Created — obligatoire pour toute création réussie
  res.status(201).json({ success: true, data: item });
});

module.exports = router;`,

  2: `// EX2 — Réponse JSON standardisée { success, data }
const express = require('express');
const app     = express();
app.use(express.json());

const products = [
  { id: 1, name: 'Laptop', price: 999  },
  { id: 2, name: 'Mouse',  price: 29   }
];

// Toujours { success: true/false, data: ..., error: ... }
app.get('/api/products', (req, res) => {
  res.json({
    success: true,
    data:    products,
    meta:    { total: products.length }
  });
});

app.get('/api/products/:id', (req, res) => {
  const p = products.find(p => p.id === +req.params.id);
  if (!p) return res.status(404).json({ success: false, error: 'Produit non trouvé' });
  res.json({ success: true, data: p });
});`,

  3: `// EX3 — Validation body : champs requis avec 400
const express = require('express');
const router  = express.Router();
let books = [];

router.post('/', (req, res) => {
  const { title, author, genre } = req.body;
  const errors = [];

  // Valider les champs requis
  if (!title  || title.trim() === '')
    errors.push({ field: 'title',  message: 'Le titre est requis' });
  if (!author || author.trim() === '')
    errors.push({ field: 'author', message: "L'auteur est requis" });
  if (!genre)
    errors.push({ field: 'genre',  message: 'Le genre est requis' });

  // Retourner 400 avec les détails d'erreur
  if (errors.length > 0)
    return res.status(400).json({
      success: false,
      error:   'Validation échouée',
      details: errors
    });

  // Tout est valide
  const book = { id: Date.now(), title: title.trim(), author: author.trim(), genre };
  books.push(book);
  res.status(201).json({ success: true, data: book });
});

module.exports = router;`,

  4: `// EX4 — Validation email avec regex
const express = require('express');
const app     = express();
app.use(express.json());

// Regex email standard
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  const errors = [];

  if (!name)
    errors.push({ field: 'name', message: 'Le nom est requis' });

  if (!email)
    errors.push({ field: 'email', message: "L'email est requis" });
  else if (!emailRegex.test(email))
    errors.push({ field: 'email', message: 'Format email invalide (ex: user@domain.com)' });

  if (errors.length > 0)
    return res.status(400).json({ success: false, error: 'Validation échouée', details: errors });

  res.status(201).json({ success: true, data: { id: 1, name, email } });
});`,

  5: `// EX5 — Pagination avec req.query
const express = require('express');
const router  = express.Router();

const books = Array.from({ length: 30 }, (_, i) => ({
  id:    i + 1,
  title: \`Livre \${i + 1}\`,
  price: Math.round(10 + Math.random() * 40)
}));

function paginate(data, page, limit) {
  const p     = Math.max(1, parseInt(page)  || 1);
  const l     = Math.min(100, Math.max(1, parseInt(limit) || 10));
  const total = data.length;
  const skip  = (p - 1) * l;
  return {
    data: data.slice(skip, skip + l),
    meta: { total, page: p, limit: l, totalPages: Math.ceil(total / l) }
  };
}

router.get('/', (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const result = paginate(books, page, limit);
  res.json({ success: true, ...result });
});
// GET /books?page=2&limit=5

module.exports = router;`,

  6: `// EX6 — Tri et filtrage avec req.query
const express = require('express');
const router  = express.Router();

const books = [
  { id: 1, title: 'JavaScript',  genre: 'tech',      price: 35, year: 2022 },
  { id: 2, title: 'Python',      genre: 'tech',      price: 29, year: 2021 },
  { id: 3, title: 'Méditation',  genre: 'lifestyle', price: 18, year: 2023 },
  { id: 4, title: 'Clean Code',  genre: 'tech',      price: 42, year: 2020 }
];

router.get('/', (req, res) => {
  const { sort = 'title', order = 'asc', genre, minPrice } = req.query;

  let data = [...books];

  // Filtrage
  if (genre)    data = data.filter(b => b.genre === genre);
  if (minPrice) data = data.filter(b => b.price >= +minPrice);

  // Tri
  const validSorts = ['title', 'price', 'year'];
  if (validSorts.includes(sort)) {
    data.sort((a, b) => {
      if (typeof a[sort] === 'string')
        return order === 'asc' ? a[sort].localeCompare(b[sort]) : b[sort].localeCompare(a[sort]);
      return order === 'asc' ? a[sort] - b[sort] : b[sort] - a[sort];
    });
  }

  res.json({ success: true, data, meta: { total: data.length } });
});
// GET /books?genre=tech&sort=price&order=asc

module.exports = router;`,

  7: `// EX7 — Gestion 404 — ressource non trouvée
const express = require('express');
const router  = express.Router();

const articles = [
  { id: 1, title: 'Node.js' },
  { id: 2, title: 'Express' }
];

router.get('/:id', (req, res) => {
  const id      = +req.params.id;
  const article = articles.find(a => a.id === id);

  // 404 quand la ressource n'existe pas
  if (!article) {
    return res.status(404).json({
      success: false,
      error:   \`Article avec l'id \${id} introuvable\`
    });
  }

  res.status(200).json({ success: true, data: article });
});

router.put('/:id', (req, res) => {
  const idx = articles.findIndex(a => a.id === +req.params.id);
  if (idx === -1)
    return res.status(404).json({ success: false, error: 'Article non trouvé' });
  articles[idx] = { ...articles[idx], ...req.body };
  res.json({ success: true, data: articles[idx] });
});

module.exports = router;`,

  8: `// EX8 — Status 422 — Unprocessable Entity
const express = require('express');
const app     = express();
app.use(express.json());

app.post('/api/products', (req, res) => {
  const { name, price, stock } = req.body;

  // 400 — Champs requis manquants (syntaxe)
  if (!name)
    return res.status(400).json({ success: false, error: 'name est requis' });

  // 422 — Données sémantiquement invalides (valeurs illogiques)
  if (price !== undefined && +price < 0)
    return res.status(422).json({
      success: false,
      error:   'Validation sémantique échouée',
      details: [{ field: 'price', message: 'Le prix ne peut pas être négatif' }]
    });

  if (stock !== undefined && (!Number.isInteger(+stock) || +stock < 0))
    return res.status(422).json({
      success: false,
      error:   'Validation sémantique échouée',
      details: [{ field: 'stock', message: 'Le stock doit être un entier positif' }]
    });

  res.status(201).json({
    success: true,
    data: { id: 1, name, price: +price || 0, stock: +stock || 0 }
  });
});`,

  9: `// EX9 — Middleware de validation réutilisable
function validate(schema) {
  // Retourne un middleware Express (req, res, next)
  return (req, res, next) => {
    const errors = [];
    const body   = req.body || {};

    for (const [field, rules] of Object.entries(schema)) {
      const value = body[field];
      const missing = value === undefined || value === null || value === '';

      if (rules.required && missing)
        errors.push({ field, message: \`\${field} est requis\` });

      if (!missing && value !== undefined) {
        if (rules.type === 'number' && isNaN(+value))
          errors.push({ field, message: \`\${field} doit être un nombre\` });
        if (rules.min !== undefined && +value < rules.min)
          errors.push({ field, message: \`\${field} minimum : \${rules.min}\` });
        if (rules.maxLength && String(value).length > rules.maxLength)
          errors.push({ field, message: \`\${field} : max \${rules.maxLength} caractères\` });
      }
    }

    if (errors.length > 0)
      return res.status(400).json({ success: false, error: 'Validation échouée', details: errors });

    next(); // Validation OK
  };
}

module.exports = validate;

// Utilisation :
// const validate = require('./middleware/validate');
// router.post('/', validate({ title: { required: true }, price: { type: 'number', min: 0 } }), handler);`,

  10: `// EX10 — API CRUD complète et standardisée avec pagination
const express = require('express');
const app     = express();
app.use(express.json());

let books = [
  { id: 1, title: 'Node.js Expert',      author: 'Alice',  genre: 'tech',   price: 35, year: 2023, rating: 4.8 },
  { id: 2, title: 'Express Pro',          author: 'Bob',    genre: 'tech',   price: 29, year: 2022, rating: 4.5 },
  { id: 3, title: 'REST API Design',      author: 'Claire', genre: 'tech',   price: 42, year: 2024, rating: 4.9 },
  { id: 4, title: 'Clean Code',           author: 'David',  genre: 'method', price: 38, year: 2021, rating: 4.7 },
  { id: 5, title: 'Design Patterns',      author: 'Eve',    genre: 'method', price: 45, year: 2020, rating: 4.6 }
];
let nextId = 6;

// Helper pagination
function paginate(data, page, limit) {
  const p = Math.max(1, parseInt(page) || 1);
  const l = Math.min(100, Math.max(1, parseInt(limit) || 10));
  return {
    data: data.slice((p-1)*l, p*l),
    meta: { total: data.length, page: p, limit: l, totalPages: Math.ceil(data.length/l) }
  };
}

// GET /api/books — avec filtrage, tri, pagination
app.get('/api/books', (req, res) => {
  const { page=1, limit=10, sort='title', order='asc', genre, minPrice, maxPrice } = req.query;
  let data = [...books];
  if (genre)    data = data.filter(b => b.genre === genre);
  if (minPrice) data = data.filter(b => b.price >= +minPrice);
  if (maxPrice) data = data.filter(b => b.price <= +maxPrice);
  data.sort((a,b) => order==='asc' ? (a[sort]>b[sort]?1:-1) : (b[sort]>a[sort]?1:-1));
  const result = paginate(data, page, limit);
  res.json({ success: true, ...result });
});

// GET /api/books/:id
app.get('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === +req.params.id);
  if (!book) return res.status(404).json({ success: false, error: 'Livre non trouvé' });
  res.json({ success: true, data: book });
});

// POST /api/books — avec validation
app.post('/api/books', (req, res) => {
  const { title, author, genre, price } = req.body;
  if (!title || !author || !genre || price===undefined)
    return res.status(400).json({ success: false, error: 'title, author, genre et price sont requis' });
  if (+price < 0)
    return res.status(422).json({ success: false, error: 'Le prix doit être positif' });
  const book = { id: nextId++, title, author, genre, price: +price, year: new Date().getFullYear(), rating: 0 };
  books.push(book);
  res.status(201).json({ success: true, data: book });
});

// PUT /api/books/:id
app.put('/api/books/:id', (req, res) => {
  const idx = books.findIndex(b => b.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, error: 'Livre non trouvé' });
  books[idx] = { ...books[idx], ...req.body, id: books[idx].id };
  res.json({ success: true, data: books[idx] });
});

// DELETE /api/books/:id
app.delete('/api/books/:id', (req, res) => {
  const before = books.length;
  books = books.filter(b => b.id !== +req.params.id);
  if (books.length === before) return res.status(404).json({ success: false, error: 'Livre non trouvé' });
  res.status(204).send();
});

app.listen(3000, () => console.log('API Livres sur http://localhost:3000'));`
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
  a.download = 'n08-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
