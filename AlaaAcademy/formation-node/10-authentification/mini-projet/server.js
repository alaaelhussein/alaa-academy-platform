const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'formation-node-secret-dev-only';
const USERS_FILE = path.join(__dirname, 'users.json');

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  next();
});

// Helpers DB
async function getUsers() {
  try { return JSON.parse(await fs.readFile(USERS_FILE, 'utf8')); }
  catch { return []; }
}
async function saveUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

// Middleware auth
function verifyToken(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Token manquant' });
  }
  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET);
    next();
  } catch (e) {
    const msg = e.name === 'TokenExpiredError' ? 'Token expiré' : 'Token invalide';
    res.status(401).json({ success: false, error: msg });
  }
}

// POST /auth/register
app.post('/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, error: 'name, email et password requis' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(422).json({ success: false, error: 'Email invalide' });
  }
  if (password.length < 6) {
    return res.status(422).json({ success: false, error: 'Mot de passe: 6 caractères minimum' });
  }
  const users = await getUsers();
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ success: false, error: 'Email déjà utilisé' });
  }
  const hash = await bcrypt.hash(password, 10);
  const user = { id: Date.now().toString(), name, email, passwordHash: hash, createdAt: new Date().toISOString() };
  users.push(user);
  await saveUsers(users);
  const token = jwt.sign({ userId: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ success: true, token, user: { id: user.id, name: user.name, email: user.email } });
});

// POST /auth/login
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'email et password requis' });
  }
  const users = await getUsers();
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ success: false, error: 'Email ou mot de passe incorrect' });
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ success: false, error: 'Email ou mot de passe incorrect' });
  const token = jwt.sign({ userId: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email } });
});

// GET /auth/profile (protégé)
app.get('/auth/profile', verifyToken, async (req, res) => {
  const users = await getUsers();
  const user = users.find(u => u.id === req.user.userId);
  if (!user) return res.status(404).json({ success: false, error: 'Utilisateur introuvable' });
  res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt } });
});

app.use('*', (req, res) => res.status(404).json({ success: false, error: 'Route introuvable' }));
app.use((err, req, res, next) => res.status(500).json({ success: false, error: err.message }));

app.listen(PORT, () => {
  console.log(`\n🟢 Auth API sur http://localhost:${PORT}`);
  console.log('  POST /auth/register → Inscription');
  console.log('  POST /auth/login    → Connexion');
  console.log('  GET  /auth/profile  → Profil (Bearer token requis)\n');
});
