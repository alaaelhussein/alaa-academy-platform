require('dotenv').config();
const express   = require('express');
const helmet    = require('helmet');
const cors      = require('cors');
const rateLimit = require('express-rate-limit');
const morgan    = require('morgan');

const app    = express();
const PORT   = process.env.PORT || 3000;
const isDev  = process.env.NODE_ENV !== 'production';

// ── Sécurité ────────────────────────────────────────────────
app.use(helmet());
app.use(cors());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// ── Logging ─────────────────────────────────────────────────
if (isDev) app.use(morgan('dev'));

// ── Body parsing ─────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));

// ── Routes ───────────────────────────────────────────────────
app.use('/auth',     require('./routes/auth'));
app.use('/articles', require('./routes/articles'));
app.use('/users',    require('./routes/users'));
// Comments imbriqués sous articles
app.use('/articles', require('./routes/comments'));

// ── Health check ─────────────────────────────────────────────
app.get('/health', (req, res) => res.json({
  status:  'ok',
  uptime:  Math.floor(process.uptime()),
  env:     process.env.NODE_ENV || 'development'
}));

// ── 404 ──────────────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ success: false, error: 'Route introuvable' }));

// ── Error handler ────────────────────────────────────────────
app.use((err, req, res, next) => {
  if (isDev) console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error:   isDev ? err.message : 'Erreur serveur'
  });
});

app.listen(PORT, () => console.log(`🟢 Blog API — http://localhost:${PORT}`));
