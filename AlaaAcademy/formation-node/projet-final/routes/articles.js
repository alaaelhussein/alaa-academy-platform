const express          = require('express');
const JsonDB           = require('../lib/db');
const verifyToken      = require('../middleware/auth');
const { validateArticle } = require('../middleware/validation');

const router = express.Router();
const db     = new JsonDB('articles.json');

// ── GET /articles — liste publique, filtrage + pagination ────
router.get('/', (req, res) => {
  let data = db.getAll('articles');

  // Filtrage par auteur
  if (req.query.auteur) {
    data = data.filter(a => a.auteurId === parseInt(req.query.auteur));
  }

  // Pagination
  const total = data.length;
  const page  = Math.max(1, parseInt(req.query.page)  || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const start = (page - 1) * limit;
  data = data.slice(start, start + limit);

  res.json({ success: true, data, total, page, limit, totalPages: Math.ceil(total / limit) });
});

// ── GET /articles/:id — lecture publique ─────────────────────
router.get('/:id', (req, res) => {
  const article = db.getById('articles', req.params.id);
  if (!article)
    return res.status(404).json({ success: false, error: 'Article introuvable' });
  res.json({ success: true, data: article });
});

// ── POST /articles — créer (auth requis) ─────────────────────
router.post('/', verifyToken, validateArticle, (req, res) => {
  const { titre, contenu, tags } = req.body;
  const article = db.insert('articles', {
    titre:    titre.trim(),
    contenu:  contenu.trim(),
    tags:     tags || [],
    auteurId: req.user.id,
    auteur:   req.user.email
  });
  res.status(201).json({ success: true, data: article });
});

// ── PUT /articles/:id — mise à jour complète (auth + auteur/admin) ──
router.put('/:id', verifyToken, (req, res) => {
  const article = db.getById('articles', req.params.id);
  if (!article)
    return res.status(404).json({ success: false, error: 'Article introuvable' });
  if (article.auteurId !== req.user.id && req.user.role !== 'admin')
    return res.status(403).json({ success: false, error: 'Non autorisé' });

  const updated = db.update('articles', req.params.id, {
    titre:   req.body.titre   || article.titre,
    contenu: req.body.contenu || article.contenu,
    tags:    req.body.tags    || article.tags
  });
  res.json({ success: true, data: updated });
});

// ── DELETE /articles/:id — supprimer (auth + auteur/admin) ───
router.delete('/:id', verifyToken, (req, res) => {
  const article = db.getById('articles', req.params.id);
  if (!article)
    return res.status(404).json({ success: false, error: 'Article introuvable' });
  if (article.auteurId !== req.user.id && req.user.role !== 'admin')
    return res.status(403).json({ success: false, error: 'Non autorisé' });

  db.delete('articles', req.params.id);
  res.status(204).send();
});

module.exports = router;
