const express               = require('express');
const JsonDB                = require('../lib/db');
const verifyToken           = require('../middleware/auth');
const { validateComment }   = require('../middleware/validation');

const router = express.Router();
const db     = new JsonDB('comments.json');
const dbArt  = new JsonDB('articles.json');

// ── GET /articles/:articleId/comments — publique ─────────────
router.get('/:articleId/comments', (req, res) => {
  const article = dbArt.getById('articles', req.params.articleId);
  if (!article)
    return res.status(404).json({ success: false, error: 'Article introuvable' });

  const comments = db.getAll('comments').filter(
    c => c.articleId === parseInt(req.params.articleId)
  );
  res.json({ success: true, data: comments, total: comments.length });
});

// ── POST /articles/:articleId/comments — auth requis ─────────
router.post('/:articleId/comments', verifyToken, validateComment, (req, res) => {
  const article = dbArt.getById('articles', req.params.articleId);
  if (!article)
    return res.status(404).json({ success: false, error: 'Article introuvable' });

  const comment = db.insert('comments', {
    texte:     req.body.texte.trim(),
    articleId: parseInt(req.params.articleId),
    auteurId:  req.user.id,
    auteur:    req.user.email
  });
  res.status(201).json({ success: true, data: comment });
});

// ── DELETE /articles/:articleId/comments/:id — auteur uniquement ──
router.delete('/:articleId/comments/:id', verifyToken, (req, res) => {
  const comment = db.getById('comments', req.params.id);
  if (!comment)
    return res.status(404).json({ success: false, error: 'Commentaire introuvable' });
  if (comment.auteurId !== req.user.id && req.user.role !== 'admin')
    return res.status(403).json({ success: false, error: 'Non autorisé' });

  db.delete('comments', req.params.id);
  res.status(204).send();
});

module.exports = router;
