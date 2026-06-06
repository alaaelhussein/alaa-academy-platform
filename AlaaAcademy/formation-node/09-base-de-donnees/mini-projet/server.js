const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
app.use(express.json());

class JsonDB {
  constructor(filename) {
    this.filepath = path.join(__dirname, filename);
    this.data = this._load();
  }
  _load() {
    try { return JSON.parse(fs.readFileSync(this.filepath, 'utf-8')); }
    catch { return { articles: [] }; }
  }
  _save() { fs.writeFileSync(this.filepath, JSON.stringify(this.data, null, 2)); }
  findAll() { return this.data.articles; }
  findById(id) { return this.data.articles.find(a => a.id === parseInt(id)); }
  insert(article) {
    const ids = this.data.articles.map(a => a.id);
    article.id = ids.length ? Math.max(...ids) + 1 : 1;
    article.createdAt = new Date().toISOString();
    this.data.articles.push(article);
    this._save();
    return article;
  }
  update(id, data) {
    const idx = this.data.articles.findIndex(a => a.id === parseInt(id));
    if (idx === -1) return null;
    this.data.articles[idx] = { ...this.data.articles[idx], ...data, id: parseInt(id) };
    this._save();
    return this.data.articles[idx];
  }
  delete(id) {
    const before = this.data.articles.length;
    this.data.articles = this.data.articles.filter(a => a.id !== parseInt(id));
    if (this.data.articles.length === before) return false;
    this._save();
    return true;
  }
}

const db = new JsonDB('db.json');

// Seed si vide
if (db.findAll().length === 0) {
  ['Node.js et les streams', 'Express middleware en profondeur', 'JWT : authentification stateless'].forEach((titre, i) => {
    db.insert({ titre, auteur: 'Formateur', contenu: 'Contenu de l\'article ' + (i + 1), tags: ['nodejs'] });
  });
}

app.get('/articles', (req, res) => res.json({ success: true, data: db.findAll() }));

app.get('/articles/:id', (req, res) => {
  const a = db.findById(req.params.id);
  if (!a) return res.status(404).json({ success: false, error: 'Article introuvable' });
  res.json({ success: true, data: a });
});

app.post('/articles', (req, res) => {
  const { titre, auteur, contenu } = req.body;
  if (!titre || !auteur) return res.status(400).json({ success: false, error: 'titre et auteur requis' });
  res.status(201).json({ success: true, data: db.insert({ titre, auteur, contenu: contenu || '' }) });
});

app.put('/articles/:id', (req, res) => {
  const a = db.update(req.params.id, req.body);
  if (!a) return res.status(404).json({ success: false, error: 'Article introuvable' });
  res.json({ success: true, data: a });
});

app.delete('/articles/:id', (req, res) => {
  if (!db.delete(req.params.id)) return res.status(404).json({ success: false, error: 'Article introuvable' });
  res.status(204).send();
});

app.listen(3009, () => console.log('🟢 API Articles — http://localhost:3009'));
