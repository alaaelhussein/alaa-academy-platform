const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Base de données en mémoire
let products = [
  { id: 1, name: 'MacBook Pro', price: 2499, category: 'laptop', stock: 5 },
  { id: 2, name: 'iPhone 15', price: 1199, category: 'phone', stock: 12 },
  { id: 3, name: 'AirPods Pro', price: 279, category: 'audio', stock: 30 },
];
let nextId = 4;

// GET /products — lister avec filtres optionnels
app.get('/products', (req, res) => {
  let result = [...products];
  if (req.query.category) {
    result = result.filter(p => p.category === req.query.category);
  }
  if (req.query.minPrice) {
    result = result.filter(p => p.price >= parseFloat(req.query.minPrice));
  }
  res.json({ success: true, count: result.length, data: result });
});

// GET /products/:id
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ success: false, error: 'Produit introuvable' });
  res.json({ success: true, data: product });
});

// POST /products
app.post('/products', (req, res) => {
  const { name, price, category, stock = 0 } = req.body;
  if (!name || price === undefined || !category) {
    return res.status(400).json({ success: false, error: 'name, price et category sont requis' });
  }
  const product = { id: nextId++, name, price: parseFloat(price), category, stock };
  products.push(product);
  res.status(201).json({ success: true, data: product });
});

// PUT /products/:id
app.put('/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, error: 'Produit introuvable' });
  products[idx] = { ...products[idx], ...req.body, id: products[idx].id };
  res.json({ success: true, data: products[idx] });
});

// DELETE /products/:id
app.delete('/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, error: 'Produit introuvable' });
  const deleted = products.splice(idx, 1)[0];
  res.json({ success: true, message: `Produit "${deleted.name}" supprimé` });
});

// 404
app.use('*', (req, res) => {
  res.status(404).json({ success: false, error: 'Route introuvable', path: req.path });
});

app.listen(port, () => {
  console.log(`\u{1F7E2} API Produits sur http://localhost:${port}`);
  console.log('  GET    /products          → Lister (filtres: ?category=phone&minPrice=100)');
  console.log('  GET    /products/:id      → Un produit');
  console.log('  POST   /products          → Créer');
  console.log('  PUT    /products/:id      → Modifier');
  console.log('  DELETE /products/:id      → Supprimer');
});
