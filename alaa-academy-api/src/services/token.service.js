// ═══════════════════════════════════════════════════════════════════════════
//  token.service.js — Gestion des JWT et tokens de sécurité
//  Centralise toute la logique JWT pour modifier facilement
// ═══════════════════════════════════════════════════════════════════════════

import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { config } from '../config.js';

// ─── Access Token (JWT, courte durée 15min) ───────────────────────────────────
// Contient uniquement l'id et le rôle — JAMAIS de données sensibles dans le JWT
export function generateAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,      // subject = id utilisateur
      role: user.role,   // rôle pour les guards admin
    },
    config.jwt.secret,
    {
      expiresIn: config.jwt.expiresIn, // 15m
      issuer: 'alaa-academy',
      audience: 'alaa-academy-client',
    }
  );
}

// ─── Vérification d'un access token ──────────────────────────────────────────
// Retourne le payload décodé ou lève une erreur
export function verifyAccessToken(token) {
  return jwt.verify(token, config.jwt.secret, {
    issuer: 'alaa-academy',
    audience: 'alaa-academy-client',
  });
}

// ─── Refresh Token (uuid aléatoire, stocké en base) ──────────────────────────
// On utilise un uuid aléatoire (pas JWT) pour pouvoir le révoquer côté serveur
export function generateRefreshToken() {
  // 32 bytes = 64 caractères hex = quasi-impossible à deviner
  return crypto.randomBytes(32).toString('hex');
}

// ─── Token de vérification email ─────────────────────────────────────────────
export function generateEmailVerifyToken() {
  return crypto.randomBytes(32).toString('hex');
}

// ─── Token de reset mot de passe ─────────────────────────────────────────────
export function generateResetToken() {
  return crypto.randomBytes(32).toString('hex');
}

// ─── Comparaison en temps constant (anti timing attack) ──────────────────────
// Utilise crypto.timingSafeEqual pour éviter les attaques par canal auxiliaire
export function safeCompare(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

// ─── Date d'expiration du refresh token ──────────────────────────────────────
export function getRefreshTokenExpiry() {
  return new Date(Date.now() + config.jwt.refreshExpiresMs);
}
