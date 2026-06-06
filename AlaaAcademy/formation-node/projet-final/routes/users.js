const express     = require('express');
const JsonDB      = require('../lib/db');
const verifyToken = require('../middleware/auth');

const router = express.Router();
const db     = new JsonDB('users.json');

// ── GET /users/me — profil de l'utilisateur connecté ────────
router.get('/me', verifyToken, (req, res) => {
  const user = db.getById('users', req.user.id);
  if (!user)
    return res.status(404).json({ success: false, error: 'Utilisateur introuvable' });
  const { password: _, ...safeUser } = user;
  res.json({ success: true, data: safeUser });
});

// ── GET /users/:id — profil public ──────────────────────────
router.get('/:id', (req, res) => {
  const user = db.getById('users', req.params.id);
  if (!user)
    return res.status(404).json({ success: false, error: 'Utilisateur introuvable' });
  // Retourner uniquement les données publiques
  res.json({ success: true, data: { id: user.id, username: user.username, createdAt: user.createdAt } });
});

// ── PATCH /users/me — mettre à jour son profil ───────────────
router.patch('/me', verifyToken, (req, res) => {
  const { username } = req.body;
  if (!username || username.trim().length < 2)
    return res.status(400).json({ success: false, error: 'username requis (min 2 caractères)' });

  const updated = db.update('users', req.user.id, { username: username.trim() });
  if (!updated)
    return res.status(404).json({ success: false, error: 'Utilisateur introuvable' });

  const { password: _, ...safeUser } = updated;
  res.json({ success: true, data: safeUser });
});

module.exports = router;
