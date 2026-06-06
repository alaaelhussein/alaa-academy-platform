const express = require('express');
const router  = express.Router();

let comments = [
  { id: 1, articleId: 1, authorId: 2, content: 'Super article sur Node.js !', createdAt: '2024-01-12' },
  { id: 2, articleId: 1, authorId: 3, content: 'Très clair et bien expliqué.', createdAt: '2024-01-13' },
  { id: 3, articleId: 2, authorId: 1, content: 'Express est vraiment puissant.', createdAt: '2024-01-16' }
];
let nextId = 4;

// GET /api/comments — Liste tous les commentaires (avec filtre ?articleId=)
router.get('/', (req, res) => {
  let data = [...comments];
  if (req.query.articleId)
    data = data.filter(c => c.articleId === +req.query.articleId);
  res.json({
    success: true,
    data,
    meta: { total: data.length }
  });
});

// GET /api/comments/:id — Un commentaire
router.get('/:id', (req, res) => {
  const comment = comments.find(c => c.id === +req.params.id);
  if (!comment)
    return res.status(404).json({ success: false, error: 'Commentaire non trouvé' });
  res.json({ success: true, data: comment });
});

// POST /api/comments — Créer un commentaire
router.post('/', (req, res) => {
  const { articleId, authorId, content } = req.body;
  if (!articleId || !authorId || !content)
    return res.status(400).json({ success: false, error: 'articleId, authorId et content sont requis' });
  const comment = {
    id: nextId++,
    articleId: +articleId,
    authorId:  +authorId,
    content,
    createdAt: new Date().toISOString().split('T')[0]
  };
  comments.push(comment);
  res.status(201).json({ success: true, data: comment });
});

// DELETE /api/comments/:id — Supprimer un commentaire
router.delete('/:id', (req, res) => {
  const before = comments.length;
  comments = comments.filter(c => c.id !== +req.params.id);
  if (comments.length === before)
    return res.status(404).json({ success: false, error: 'Commentaire non trouvé' });
  res.status(204).send();
});

module.exports = router;
