const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const JsonDB  = require('../lib/db');

const router = express.Router();
const db     = new JsonDB('users.json');

// ── POST /auth/register ──────────────────────────────────────
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ success: false, error: 'username, email et password requis' });

  if (db.getAll('users').find(u => u.email === email))
    return res.status(409).json({ success: false, error: 'Email déjà utilisé' });

  const hash = await bcrypt.hash(password, 10);
  const user = db.insert('users', { username, email, password: hash, role: 'user' });
  const { password: _, ...safeUser } = user;

  const token = jwt.sign(
    { id: user.id, email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  res.status(201).json({ success: true, data: { user: safeUser, token } });
});

// ── POST /auth/login ─────────────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, error: 'email et password requis' });

  const user = db.getAll('users').find(u => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ success: false, error: 'Identifiants invalides' });

  const token = jwt.sign(
    { id: user.id, email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
  const { password: _, ...safeUser } = user;

  res.json({ success: true, data: { user: safeUser, token } });
});

module.exports = router;
