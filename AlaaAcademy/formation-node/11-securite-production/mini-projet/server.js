require('dotenv').config();
const express   = require('express');
const helmet    = require('helmet');
const cors      = require('cors');
const rateLimit = require('express-rate-limit');
const morgan    = require('morgan');

// Valider les variables d'environnement requises
const required = ['PORT', 'NODE_ENV'];
required.forEach(k => {
  if (!process.env[k]) { console.error(`❌ Variable manquante: ${k}`); process.exit(1); }
});

const app   = express();
const PORT  = parseInt(process.env.PORT) || 3011;
const isDev = process.env.NODE_ENV !== 'production';

// ── Sécurité ────────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin:      (process.env.ALLOWED_ORIGINS || 'http://localhost:3000').split(','),
  credentials: true
}));

// ── Rate limiting ───────────────────────────────────────────────────────────
app.use(rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max:      parseInt(process.env.RATE_LIMIT_MAX) || 100,
  message:  { success: false, error: 'Trop de requêtes, réessayez plus tard.' }
}));

// ── Logging ─────────────────────────────────────────────────────────────────
if (isDev) app.use(morgan('dev'));

app.use(express.json({ limit: '10kb' }));

// ── Utilitaire asyncHandler ─────────────────────────────────────────────────
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// ── Routes ───────────────────────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({
  status:  'ok',
  env:     process.env.NODE_ENV,
  uptime:  Math.floor(process.uptime())
}));

app.get('/secure-data', asyncHandler(async (req, res) => {
  await new Promise(r => setTimeout(r, 50)); // Simuler async
  res.json({ success: true, data: { message: 'Données sécurisées', timestamp: new Date().toISOString() } });
}));

// ── 404 ──────────────────────────────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ success: false, error: 'Route introuvable' }));

// ── Error handler (4 params obligatoires) ───────────────────────────────────
app.use((err, req, res, next) => {
  if (isDev) console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error:   isDev ? err.message : 'Erreur serveur interne'
  });
});

app.listen(PORT, () => console.log(`🟢 Serveur production — http://localhost:${PORT} [${process.env.NODE_ENV}]`));
