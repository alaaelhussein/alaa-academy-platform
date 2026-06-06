const express = require('express');
const router  = express.Router();

let users = [
  { id: 1, name: 'Alice Martin',  email: 'alice@example.com', role: 'admin',  createdAt: '2024-01-01' },
  { id: 2, name: 'Bob Dupont',    email: 'bob@example.com',   role: 'author', createdAt: '2024-01-05' },
  { id: 3, name: 'Claire Leroy',  email: 'claire@example.com',role: 'author', createdAt: '2024-01-08' }
];
let nextId = 4;

// GET /api/users — Liste tous les utilisateurs
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: users,
    meta: { total: users.length }
  });
});

// GET /api/users/:id — Un utilisateur
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === +req.params.id);
  if (!user)
    return res.status(404).json({ success: false, error: 'Utilisateur non trouvé' });
  res.json({ success: true, data: user });
});

// POST /api/users — Créer un utilisateur
router.post('/', (req, res) => {
  const { name, email, role = 'author' } = req.body;
  if (!name || !email)
    return res.status(400).json({ success: false, error: 'name et email sont requis' });
  if (users.find(u => u.email === email))
    return res.status(409).json({ success: false, error: 'Email déjà utilisé' });
  const user = {
    id: nextId++,
    name,
    email,
    role,
    createdAt: new Date().toISOString().split('T')[0]
  };
  users.push(user);
  res.status(201).json({ success: true, data: user });
});

// PUT /api/users/:id — Modifier un utilisateur
router.put('/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === +req.params.id);
  if (idx === -1)
    return res.status(404).json({ success: false, error: 'Utilisateur non trouvé' });
  users[idx] = { ...users[idx], ...req.body, id: users[idx].id };
  res.json({ success: true, data: users[idx] });
});

// DELETE /api/users/:id — Supprimer un utilisateur
router.delete('/:id', (req, res) => {
  const before = users.length;
  users = users.filter(u => u.id !== +req.params.id);
  if (users.length === before)
    return res.status(404).json({ success: false, error: 'Utilisateur non trouvé' });
  res.status(204).send();
});

module.exports = router;
