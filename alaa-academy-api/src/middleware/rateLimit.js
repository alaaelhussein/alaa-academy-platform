// ═══════════════════════════════════════════════════════════════════════════
//  middleware/rateLimit.js — Protections contre le brute-force et le spam
//  TODO: remplacer par Redis si tu veux partager les limites entre instances
// ═══════════════════════════════════════════════════════════════════════════

import rateLimit from 'express-rate-limit';
import { config } from '../config.js';

// ─── Réponse standard en cas de dépassement ──────────────────────────────────
function tooManyRequestsHandler(req, res) {
  res.status(429).json({
    success: false,
    message: 'Trop de tentatives. Réessaie dans quelques minutes.',
    retryAfter: Math.ceil(req.rateLimit.resetTime / 1000),
  });
}

// ─── Limite stricte pour l'authentification ───────────────────────────────────
// 10 tentatives / 15 minutes — bloque le brute-force sur login/register
export const authLimiter = rateLimit({
  windowMs: config.rateLimit.auth.windowMs,  // 15 minutes
  max: config.rateLimit.auth.max,             // 10 tentatives
  standardHeaders: true,  // envoie les headers RateLimit-*
  legacyHeaders: false,
  keyGenerator: (req) => {
    // Limiter par IP + email (empêche de tester 10 passwords par IP)
    const email = req.body?.email || '';
    return `${req.ip}-${email.toLowerCase()}`;
  },
  handler: tooManyRequestsHandler,
  // Ne pas compter les requêtes qui ont réussi (201, 200)
  skipSuccessfulRequests: false,
});

// ─── Limite pour les emails (oubli mot de passe) ────────────────────────────
// 3 emails / 30 minutes pour éviter le spam
export const emailLimiter = rateLimit({
  windowMs: 30 * 60 * 1000, // 30 minutes
  max: 3,
  keyGenerator: (req) => `email-${req.body?.email || req.ip}`,
  handler: tooManyRequestsHandler,
  skipSuccessfulRequests: false,
});

// ─── Limite générale pour l'API ──────────────────────────────────────────────
// 100 requêtes / minute par IP (protection DDoS légère)
export const apiLimiter = rateLimit({
  windowMs: config.rateLimit.api.windowMs,  // 1 minute
  max: config.rateLimit.api.max,             // 100 requêtes
  standardHeaders: true,
  legacyHeaders: false,
  handler: tooManyRequestsHandler,
  // Ignorer les requêtes réussies pour ne pas pénaliser les utilisateurs normaux
  skipSuccessfulRequests: true,
});
