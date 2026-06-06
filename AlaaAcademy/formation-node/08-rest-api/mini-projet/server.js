const express = require('express');
const app = express();
app.use(express.json());

// Données en mémoire
let livres = [
  { id: 1, titre: 'Clean Code', auteur: 'Robert C. Martin', annee: 2008, genre: 'informatique' },
  { id: 2, titre: 'The Pragmatic Programmer', auteur: 'David Thomas', annee: 1999, genre: 'informatique' },
  { id: 3, titre: 'Design Patterns', auteur: 'Gang of Four', annee: 1994, genre: 'architecture' }
];
let nextId = 4;

// ── GET /api/livres — liste avec filtre genre + pagination ──────────────────
app.get('/api/livres', (req, res) => {
  let data = [...livres];

  // Filtre par genre
  if (req.query.genre) {
    data = data.filter(l => l.genre === req.query.genre);
  }

  // Pagination
  const total = data.length;
  const page  = Math.max(1, parseInt(req.query.page)  || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || total));
  const start = (page - 1) * limit;
  data = data.slice(start, start + limit);

  res.json({ success: true, data, total, page, limit });
});

// ── GET /api/livres/:id ─────────────────────────────────────────────────────
app.get('/api/livres/:id', (req, res) => {
  const livre = livres.find(l => l.id === parseInt(req.params.id));
  if (!livre)
    return res.status(404).json({ success: false, error: `Livre ${req.params.id} introuvable` });
  res.json({ success: true, data: livre });
});

// ── POST /api/livres — créer un livre ──────────────────────────────────────
app.post('/api/livres', (req, res) => {
  const { titre, auteur, annee, genre } = req.body;
  if (!titre || !auteur)
    return res.status(400).json({ success: false, error: 'titre et auteur sont requis' });
  const livre = { id: nextId++, titre, auteur, annee: annee || null, genre: genre || null };
  livres.push(livre);
  res.status(201).json({ success: true, data: livre });
});

// ── PUT /api/livres/:id — mise à jour complète ─────────────────────────────
app.put('/api/livres/:id', (req, res) => {
  const idx = livres.findIndex(l => l.id === parseInt(req.params.id));
  if (idx === -1)
    return res.status(404).json({ success: false, error: `Livre ${req.params.id} introuvable` });
  livres[idx] = { ...req.body, id: parseInt(req.params.id) };
  res.json({ success: true, data: livres[idx] });
});

// ── PATCH /api/livres/:id — mise à jour partielle ─────────────────────────
app.patch('/api/livres/:id', (req, res) => {
  const idx = livres.findIndex(l => l.id === parseInt(req.params.id));
  if (idx === -1)
    return res.status(404).json({ success: false, error: `Livre ${req.params.id} introuvable` });
  livres[idx] = { ...livres[idx], ...req.body, id: parseInt(req.params.id) };
  res.json({ success: true, data: livres[idx] });
});

// ── DELETE /api/livres/:id — supprimer (204 No Content) ───────────────────
app.delete('/api/livres/:id', (req, res) => {
  const before = livres.length;
  livres = livres.filter(l => l.id !== parseInt(req.params.id));
  if (livres.length === before)
    return res.status(404).json({ success: false, error: `Livre ${req.params.id} introuvable` });
  res.status(204).send();
});

app.listen(3008, () => console.log('🟢 API Livres — http://localhost:3008'));
