const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// CORS — autoriser toutes les origines
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  next();
});

// Logger simple
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Routes modulaires
const articlesRouter = require('./routes/articles');
const usersRouter    = require('./routes/users');
const commentsRouter = require('./routes/comments');

app.use('/api/articles', articlesRouter);
app.use('/api/users',    usersRouter);
app.use('/api/comments', commentsRouter);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🟢 Blog API — Architecture Modulaire',
    endpoints: {
      articles: '/api/articles',
      users:    '/api/users',
      comments: '/api/comments',
    }
  });
});

app.use('*', (req, res) => res.status(404).json({ success: false, error: 'Route introuvable' }));
app.use((err, req, res, next) => res.status(500).json({ success: false, error: err.message }));

app.listen(PORT, () => {
  console.log(`🟢 Blog API sur http://localhost:${PORT}`);
  console.log('');
  console.log('Routes disponibles :');
  console.log('  GET    /api/articles');
  console.log('  POST   /api/articles');
  console.log('  GET    /api/articles/:id');
  console.log('  PUT    /api/articles/:id');
  console.log('  DELETE /api/articles/:id');
  console.log('  GET    /api/users');
  console.log('  POST   /api/users');
  console.log('  GET    /api/users/:id');
  console.log('  PUT    /api/users/:id');
  console.log('  DELETE /api/users/:id');
  console.log('  GET    /api/comments');
  console.log('  POST   /api/comments');
  console.log('  GET    /api/comments/:id');
  console.log('  DELETE /api/comments/:id');
});
