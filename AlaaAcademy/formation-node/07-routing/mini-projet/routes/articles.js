const express = require('express');
const router  = express.Router();

let articles = [
  { id: 1, title: 'Introduction à Node.js', content: 'Node.js est un runtime JavaScript basé sur V8 de Chrome.', authorId: 1, tags: ['nodejs', 'javascript'], createdAt: '2024-01-10' },
  { id: 2, title: 'Express.js — Les bases', content: 'Express est le framework web minimaliste pour Node.js.', authorId: 2, tags: ['express', 'nodejs'], createdAt: '2024-01-15' },
  { id: 3, title: 'Routing Modulaire', content: 'Organiser ses routes avec express.Router() améliore la maintenabilité.', authorId: 1, tags: ['express', 'routing'], createdAt: '2024-01-20' }
];
let nextId = 4;

// GET /api/articles — Liste tous les articles
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: articles,
    meta: { total: articles.length }
  });
});

// GET /api/articles/:id — Un article
router.get('/:id', (req, res) => {
  const article = articles.find(a => a.id === +req.params.id);
  if (!article)
    return res.status(404).json({ success: false, error: 'Article non trouvé' });
  res.json({ success: true, data: article });
});

// POST /api/articles — Créer un article
router.post('/', (req, res) => {
  const { title, content, authorId, tags = [] } = req.body;
  if (!title || !content || !authorId)
    return res.status(400).json({ success: false, error: 'title, content et authorId sont requis' });
  const article = {
    id: nextId++,
    title,
    content,
    authorId: +authorId,
    tags,
    createdAt: new Date().toISOString().split('T')[0]
  };
  articles.push(article);
  res.status(201).json({ success: true, data: article });
});

// PUT /api/articles/:id — Modifier un article
router.put('/:id', (req, res) => {
  const idx = articles.findIndex(a => a.id === +req.params.id);
  if (idx === -1)
    return res.status(404).json({ success: false, error: 'Article non trouvé' });
  articles[idx] = { ...articles[idx], ...req.body, id: articles[idx].id };
  res.json({ success: true, data: articles[idx] });
});

// DELETE /api/articles/:id — Supprimer un article
router.delete('/:id', (req, res) => {
  const before = articles.length;
  articles = articles.filter(a => a.id !== +req.params.id);
  if (articles.length === before)
    return res.status(404).json({ success: false, error: 'Article non trouvé' });
  res.status(204).send();
});

module.exports = router;
