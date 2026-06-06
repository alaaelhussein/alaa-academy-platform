// N05 — Express Bases — Exercices
// Validations et solutions pour les 10 exercices

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

// ── Validations ──────────────────────────────────────────
const validations = {
  1(code) {
    if (!code.includes('express'))  return '❌ Importez express avec require("express")';
    if (!code.includes('app.get'))  return '❌ Utilisez app.get() pour définir une route GET';
    const hasJson = code.includes('res.json(') || code.includes('res.send(');
    if (!hasJson) return '❌ Répondez avec res.json() ou res.send()';
    return '✅ Correct ! Route GET avec Express créée.';
  },
  2(code) {
    if (!code.includes(':id') && !code.includes(':'))  return "❌ Utilisez :id (ou tout autre :param) dans le chemin de la route";
    if (!code.includes('req.params')) return '❌ Lisez le paramètre avec req.params';
    return '✅ Correct ! req.params utilisé pour extraire le paramètre.';
  },
  3(code) {
    if (!code.includes('req.query')) return '❌ Lisez la query string avec req.query';
    return '✅ Correct ! req.query utilisé pour lire les paramètres de requête.';
  },
  4(code) {
    if (!code.includes('express.json()')) return '❌ Activez le middleware express.json() avec app.use()';
    if (!code.includes('req.body'))       return '❌ Lisez le body avec req.body';
    return '✅ Correct ! express.json() + req.body en place.';
  },
  5(code) {
    if (!code.includes('res.json(')) return '❌ Utilisez res.json() pour envoyer du JSON';
    return '✅ Correct ! res.json() utilisé pour la réponse.';
  },
  6(code) {
    if (!code.includes('res.status(')) return '❌ Utilisez res.status() pour définir le code HTTP';
    const has404or400 = code.includes('404') || code.includes('400');
    if (!has404or400) return '❌ Renvoyez un status 404 ou 400 pour les erreurs';
    return '✅ Correct ! res.status() avec code d\'erreur utilisé.';
  },
  7(code) {
    if (!code.includes('app.put'))     return '❌ Utilisez app.put() pour la route PUT';
    if (!code.includes('req.params'))  return '❌ Lisez l\'ID avec req.params';
    if (!code.includes('req.body'))    return '❌ Lisez les données de mise à jour avec req.body';
    return '✅ Correct ! Route PUT avec req.params + req.body.';
  },
  8(code) {
    if (!code.includes('app.delete'))  return '❌ Utilisez app.delete() pour la route DELETE';
    if (!code.includes('req.params'))  return '❌ Lisez l\'ID à supprimer avec req.params';
    return '✅ Correct ! Route DELETE avec req.params.';
  },
  9(code) {
    if (!code.includes('app.route(')) return '❌ Utilisez app.route("/chemin") pour chaîner les méthodes';
    return '✅ Correct ! app.route() utilisé pour chaîner GET et POST.';
  },
  10(code) {
    if (!code.includes('app.get'))    return '❌ Ajoutez au moins une route GET';
    if (!code.includes('app.post'))   return '❌ Ajoutez au moins une route POST';
    if (!code.includes('app.put'))    return '❌ Ajoutez au moins une route PUT';
    if (!code.includes('app.delete')) return '❌ Ajoutez au moins une route DELETE';
    if (code.length < 200)            return '❌ Code trop court — un CRUD complet fait plus de 200 caractères';
    return '✅ Excellent ! API CRUD Express complète avec les 4 verbes HTTP.';
  },
};

// ── Solutions ────────────────────────────────────────────
const solutions = {
  1: `const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue sur Express !' });
});

app.listen(3000, () => {
  console.log('Serveur Express sur http://localhost:3000');
});`,

  2: `const express = require('express');
const app = express();

app.get('/users/:id', (req, res) => {
  const { id } = req.params; // id est toujours une string
  res.json({ userId: id, type: typeof id });
});

app.listen(3000);`,

  3: `const express = require('express');
const app = express();

app.get('/items', (req, res) => {
  const { category = 'all', maxPrice } = req.query;

  res.json({
    filters: {
      category,
      maxPrice: maxPrice ? parseFloat(maxPrice) : null,
    },
    message: \`Filtrage par catégorie "\${category}"\`,
  });
});

app.listen(3000);`,

  4: `const express = require('express');
const app = express();

// Middleware AVANT la route
app.use(express.json());

app.post('/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'name et email sont requis' });
  }

  res.status(201).json({
    success: true,
    created: { name, email },
  });
});

app.listen(3000);`,

  5: `const express = require('express');
const app = express();

const products = [
  { id: 1, name: 'MacBook Pro',  price: 2499 },
  { id: 2, name: 'iPhone 15',    price: 1199 },
  { id: 3, name: 'AirPods Pro',  price:  279 },
];

app.get('/products', (req, res) => {
  res.json({
    success: true,
    count: products.length,
    data: products,
  });
});

app.listen(3000);`,

  6: `const express = require('express');
const app = express();

const users = [{ id: 1, name: 'Alice' }];

app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'Utilisateur non trouvé',
      id,
    });
  }

  res.json({ success: true, data: user });
});

app.listen(3000);`,

  7: `const express = require('express');
const app = express();
app.use(express.json());

let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob',   email: 'bob@example.com' },
];

app.put('/users/:id', (req, res) => {
  const id  = parseInt(req.params.id);
  const idx = users.findIndex(u => u.id === id);

  if (idx === -1) {
    return res.status(404).json({ error: 'Utilisateur non trouvé' });
  }

  // Fusionner les données existantes avec les nouvelles
  users[idx] = { ...users[idx], ...req.body, id };

  res.json({ success: true, data: users[idx] });
});

app.listen(3000);`,

  8: `const express = require('express');
const app = express();

let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob'   },
];

app.delete('/users/:id', (req, res) => {
  const id  = parseInt(req.params.id);
  const idx = users.findIndex(u => u.id === id);

  if (idx === -1) {
    return res.status(404).json({ error: 'Utilisateur non trouvé' });
  }

  const deleted = users.splice(idx, 1)[0];
  res.json({ success: true, message: \`"\${deleted.name}" supprimé\` });
});

app.listen(3000);`,

  9: `const express = require('express');
const app = express();
app.use(express.json());

let items = [{ id: 1, name: 'Item A' }];
let nextId = 2;

// app.route() chaîne plusieurs méthodes sur le même chemin
app.route('/items')
  .get((req, res) => {
    res.json({ success: true, data: items });
  })
  .post((req, res) => {
    const item = { id: nextId++, name: req.body.name ?? 'Nouvel item' };
    items.push(item);
    res.status(201).json({ success: true, data: item });
  });

app.listen(3000);`,

  10: `const express = require('express');
const app = express();
app.use(express.json());

let notes = [
  { id: 1, title: 'Note 1', content: 'Contenu 1' },
  { id: 2, title: 'Note 2', content: 'Contenu 2' },
];
let nextId = 3;

// GET /notes — lister
app.get('/notes', (req, res) => {
  res.json({ success: true, count: notes.length, data: notes });
});

// GET /notes/:id — obtenir une note
app.get('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note introuvable' });
  res.json({ success: true, data: note });
});

// POST /notes — créer
app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: 'title requis' });
  const note = { id: nextId++, title, content: content ?? '' };
  notes.push(note);
  res.status(201).json({ success: true, data: note });
});

// PUT /notes/:id — modifier
app.put('/notes/:id', (req, res) => {
  const idx = notes.findIndex(n => n.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Note introuvable' });
  notes[idx] = { ...notes[idx], ...req.body, id: notes[idx].id };
  res.json({ success: true, data: notes[idx] });
});

// DELETE /notes/:id — supprimer
app.delete('/notes/:id', (req, res) => {
  const idx = notes.findIndex(n => n.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Note introuvable' });
  notes.splice(idx, 1);
  res.json({ success: true, message: 'Note supprimée' });
});

app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route introuvable' });
});

app.listen(3000, () => console.log('CRUD Notes sur http://localhost:3000'));`,
};

// ── Fonctions UI ─────────────────────────────────────────
function valider(num) {
  const code = document.getElementById('ed' + num).value.trim();
  if (!code) { show(num, '❌ Écrivez du code avant de valider !', false); return; }
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — comprenez chaque ligne !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'n05-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
