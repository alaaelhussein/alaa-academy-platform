// ═══════════════════════════════════════════════════════════════════════════
//  config.js — Centralise toutes les variables d'environnement
//  Modifie ici si tu veux changer les durées de token, limites, etc.
// ═══════════════════════════════════════════════════════════════════════════

import 'dotenv/config';

// ─── Validation des variables obligatoires ───────────────────────────────────
const REQUIRED_VARS = [
  'DATABASE_URL',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET',
];

for (const key of REQUIRED_VARS) {
  if (!process.env[key]) {
    console.error(`❌ Variable d'environnement manquante : ${key}`);
    process.exit(1); // arrêt immédiat si variable critique absente
  }
}

// ─── Configuration exportée ──────────────────────────────────────────────────
export const config = {
  // Environnement
  env: process.env.NODE_ENV || 'development',
  isDev: process.env.NODE_ENV !== 'production',
  port: parseInt(process.env.PORT || '4000', 10),

  // Frontend (CORS)
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5500',

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    // 7 jours en millisecondes pour le cookie httpOnly
    refreshExpiresMs: 7 * 24 * 60 * 60 * 1000,
  },

  // Bcrypt — cost 12 = ~250ms/hash, bon équilibre sécurité/perf
  // TODO: augmenter à 13 ou 14 si les serveurs sont plus puissants
  bcryptRounds: 12,

  // Email
  email: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM || 'AlaaAcademy <noreply@alaaelhussein.fr>',
  },

  // Tokens de vérification
  tokens: {
    // Durée de vie du token de vérification email (heures)
    emailVerifyExpiryHours: parseInt(process.env.EMAIL_VERIFY_EXPIRY_HOURS || '24', 10),
    // Durée de vie du token de reset password (minutes)
    resetExpiryMinutes: parseInt(process.env.RESET_TOKEN_EXPIRY_MINUTES || '60', 10),
  },

  // Stripe — paiements et abonnements
  stripe: {
    secretKey:      process.env.STRIPE_SECRET_KEY || '',
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || '',
    webhookSecret:  process.env.STRIPE_WEBHOOK_SECRET || '',
    priceMonthly:   process.env.STRIPE_PRICE_MONTHLY || '',
    priceYearly:    process.env.STRIPE_PRICE_YEARLY || '',
  },

  // Rate limiting — TODO: ajuster selon le trafic réel
  rateLimit: {
    // Auth : 10 tentatives par 15 minutes (anti brute-force)
    auth: { windowMs: 15 * 60 * 1000, max: 10 },
    // API générale : 100 requêtes par minute
    api: { windowMs: 60 * 1000, max: 100 },
  },
};
