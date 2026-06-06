// ╔═══════════════════════════════════════════════════════════╗
// ║  Middleware Stack — Serveur Express démonstratif          ║
// ║  N06 — Formation Node.js                                  ║
// ╚═══════════════════════════════════════════════════════════╝
//
//  Routes publiques  : GET /health   GET /public
//  Route protégée   : GET /private   (nécessite Authorization header)
//  Echo body        : POST /echo
//
//  Middleware utilisés :
//    express.json()    — parsing JSON
//    express.urlencoded() — parsing form data
//    morgan('dev')     — logging HTTP
//    cors()            — headers CORS
//    timer custom      — mesure durée réponse
//    auth custom       — vérif token Bearer

const express = require('express');
const morgan  = require('morgan');
const cors    = require('cors');

const app = express();

// ── 1. Body parsing ──────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ── 2. Logging HTTP (morgan) ─────────────────────────────────
app.use(morgan('dev'));

// ── 3. CORS ──────────────────────────────────────────────────
app.use(cors());

// ── 4. Middleware custom : timer ─────────────────────────────
app.use((req, res, next) => {
  req.startTime = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - req.startTime;
    console.log(`\x1b[36m⏱  ${req.method} ${req.path} — ${ms}ms\x1b[0m`);
  });
  next();
});

// ── 5. Middleware custom : auth (skip routes publiques) ──────
const publicRoutes = ['/health', '/public'];

app.use((req, res, next) => {
  if (publicRoutes.includes(req.path)) return next();
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({
      error: 'Token manquant',
      hint: 'Ajoutez le header : Authorization: Bearer <token>',
    });
  }
  next();
});

// ── Routes ───────────────────────────────────────────────────

// GET /health — santé du serveur (public)
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
    node: process.version,
  });
});

// GET /public — route publique sans auth
app.get('/public', (req, res) => {
  res.json({
    message: 'Route publique — aucun token requis',
    accessible: true,
  });
});

// GET /private — route protégée (nécessite Authorization)
app.get('/private', (req, res) => {
  res.json({
    message: 'Route protégée — vous êtes authentifié !',
    token: req.headers.authorization,
    user: 'demo',
  });
});

// POST /echo — renvoie le body reçu
app.post('/echo', (req, res) => {
  res.json({
    received: req.body,
    headers: {
      'content-type': req.headers['content-type'],
    },
  });
});

// ── 404 ──────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    error: 'Route introuvable',
    path: req.path,
    method: req.method,
    available: ['/health', '/public', '/private', '/echo'],
  });
});

// ── Error handler (4 params obligatoires) ────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('\x1b[31m✗ Erreur serveur :\x1b[0m', err.stack);
  res.status(err.status || 500).json({
    error: 'Erreur serveur',
    message: err.message,
  });
});

// ── Démarrage ────────────────────────────────────────────────
const PORT = process.env.PORT || 3006;
app.listen(PORT, () => {
  console.log(`\x1b[32m🟢 Middleware stack — http://localhost:${PORT}\x1b[0m`);
  console.log('\x1b[90mRoutes :\x1b[0m');
  console.log('  GET  /health   (public)');
  console.log('  GET  /public   (public)');
  console.log('  GET  /private  (auth requis)');
  console.log('  POST /echo     (auth requis)');
  console.log('\x1b[90mTest rapide :\x1b[0m curl http://localhost:' + PORT + '/health');
});
