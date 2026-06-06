// ═══════════════════════════════════════════════════════════════════════════
//  index.js — Point d'entrée de l'API AlaaAcademy
//  Middleware de sécurité → routes → gestion d'erreurs
// ═══════════════════════════════════════════════════════════════════════════

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

import { config } from './config.js';
import { apiLimiter } from './middleware/rateLimit.js';

// ── Routes ────────────────────────────────────────────────────────────────
import authRoutes from './routes/auth.routes.js';
import progressRoutes from './routes/progress.routes.js';
import quizRoutes from './routes/quiz.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import adminRoutes from './routes/admin.routes.js';
import paymentRoutes from './routes/payment.routes.js';
import forumRoutes    from './routes/forum.routes.js';
import articleRoutes  from './routes/article.routes.js';
import { subscribe as newsletterSubscribe, newsletterStatus } from './controllers/article.controller.js';
import { requireAuth } from './middleware/auth.js';

const app = express();

// Nécessaire car l'API est derrière un proxy Docker (Traefik)
// Sans ça, express-rate-limit plante sur le header X-Forwarded-For
app.set('trust proxy', 1);

// ── 1. Sécurité HTTP (headers) ────────────────────────────────────────────
// Helmet définit automatiquement : CSP, HSTS, X-Frame-Options, etc.
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'", config.frontendUrl],
      },
    },
  })
);

// ── 2. CORS — autorise seulement le domaine frontend ──────────────────────
// En dev : on laisse passer localhost:5500 aussi (Live Server)
const allowedOrigins =
  config.env === 'production'
    ? [config.frontendUrl]
    : [config.frontendUrl, 'http://localhost:5500', 'http://127.0.0.1:5500'];

app.use(
  cors({
    origin: (origin, callback) => {
      // Autorise les requêtes sans origin (ex: curl, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS bloqué pour l'origine : ${origin}`));
      }
    },
    credentials: true, // Nécessaire pour envoyer les cookies httpOnly
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ── 3. Parsing des cookies (pour le refresh token httpOnly) ───────────────
app.use(cookieParser());

// ── 4a. Webhook Stripe — body brut AVANT express.json (signature Stripe) ─
// IMPORTANT : cette route doit être déclarée avant le parser JSON global
app.use('/api/payment/webhook', express.raw({ type: 'application/json' }));

// ── 4b. Parsing JSON — limite à 50kb pour éviter les gros payloads ───────
app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: false, limit: '50kb' }));

// ── 5. Logs HTTP ──────────────────────────────────────────────────────────
// Format 'combined' en prod (IP, user-agent), 'dev' en local (coloré)
app.use(morgan(config.env === 'production' ? 'combined' : 'dev'));

// ── 6. Rate limiting global — appliqué à toutes les routes API ───────────
// Les routes auth ont leurs propres limiteurs plus stricts (voir auth.routes.js)
app.use('/api', apiLimiter);

// ── 7. Healthcheck — pour Railway et les monitors de disponibilité ────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    env: config.nodeEnv,
  });
});

// ── Public : liste des formations cachées (utilisée par index.html) ───────
app.get('/api/courses/hidden', (req, res) => {
  try {
    const configPath = join(__dirname, '../course-config.json');
    if (!existsSync(configPath)) return res.json({ success: true, hidden: [] });
    const config = JSON.parse(readFileSync(configPath, 'utf8'));
    return res.json({ success: true, hidden: config.hidden || [] });
  } catch {
    return res.json({ success: true, hidden: [] });
  }
});

// ── 8. Routes métier ──────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/forum',    forumRoutes);
app.use('/api/articles', articleRoutes);
app.post('/api/newsletter/subscribe', newsletterSubscribe);
app.get('/api/newsletter/status',    requireAuth, newsletterStatus);

// ── 9. Route 404 — toute URL inconnue ────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route introuvable' });
});

// ── 10. Gestion globale des erreurs ──────────────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  // Erreur CORS : loggée avec l'origine concernée
  if (err.message?.startsWith('CORS bloqué')) {
    return res.status(403).json({ success: false, message: err.message });
  }

  console.error('Erreur non gérée :', err);

  // Ne jamais exposer les détails d'erreur en production
  const message =
    config.env === 'production' ? 'Erreur serveur interne' : err.message;

  return res.status(err.status || 500).json({ success: false, message });
});

// ── Démarrage du serveur ──────────────────────────────────────────────────
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`✅ AlaaAcademy API — port ${PORT} — mode ${config.env}`);
});

export default app;
