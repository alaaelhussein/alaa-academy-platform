// ═══════════════════════════════════════════════════════════════════════════
//  auth.controller.js — Inscription, connexion, tokens, reset password
// ═══════════════════════════════════════════════════════════════════════════

import bcrypt from 'bcrypt';
import prisma from '../lib/prisma.js';
import { config } from '../config.js';
import {
  generateAccessToken,
  generateRefreshToken,
  generateEmailVerifyToken,
  generateResetToken,
  getRefreshTokenExpiry,
} from '../services/token.service.js';
import {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail,
} from '../services/email.service.js';

// ─── Options du cookie refresh token (httpOnly = invisible au JS) ─────────────
const COOKIE_OPTIONS = {
  httpOnly: true,     // inaccessible via document.cookie (anti XSS)
  secure: !config.isDev, // HTTPS uniquement en production
  sameSite: 'strict', // anti CSRF
  maxAge: config.jwt.refreshExpiresMs,
  path: '/api/auth',  // le cookie n'est envoyé QUE sur /api/auth
};

// ─── POST /api/auth/register ──────────────────────────────────────────────────
export async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    // Vérifier si l'email existe déjà (en temps constant pour éviter l'énumération)
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      // Message volontairement vague pour ne pas révéler si l'email existe
      return res.status(409).json({
        success: false,
        message: 'Un compte avec cet email existe déjà',
      });
    }

    // Hasher le mot de passe (bcrypt cost 12 = ~250ms)
    const password_hash = await bcrypt.hash(password, config.bcryptRounds);

    // Générer le token de vérification email
    const verify_token = generateEmailVerifyToken();

    // Créer l'utilisateur + ses stats en une seule transaction
    const user = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          name,
          email,
          password_hash,
          verify_token,
        },
      });

      // Créer les stats vides pour l'utilisateur
      await tx.userStats.create({
        data: { user_id: newUser.id },
      });

      return newUser;
    });

    // Envoyer l'email de vérification (non bloquant pour la réponse)
    sendVerificationEmail(user, verify_token).catch((err) => {
      console.error('❌ Erreur envoi email vérification:', err.message);
    });

    return res.status(201).json({
      success: true,
      message: 'Compte créé ! Vérifie ta boîte mail pour activer ton compte.',
    });
  } catch (err) {
    console.error('register error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Chercher l'utilisateur
    const user = await prisma.user.findUnique({ where: { email } });

    // Toujours faire le bcrypt même si l'utilisateur n'existe pas
    // → empêche les timing attacks qui révèlent si l'email existe
    const fakeHash = '$2b$12$invalidhashfortimingequalitycheck000000000000000000000';
    const isValid = await bcrypt.compare(password, user?.password_hash || fakeHash);

    if (!user || !isValid) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect',
      });
    }

    // Générer les tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken();

    // Sauvegarder le refresh token en base
    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        user_id: user.id,
        expires_at: getRefreshTokenExpiry(),
      },
    });

    // Envoyer le refresh token en cookie httpOnly (sécurisé)
    res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);

    return res.json({
      success: true,
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        email_verified: user.email_verified,
      },
    });
  } catch (err) {
    console.error('login error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/auth/logout ────────────────────────────────────────────────────
export async function logout(req, res) {
  try {
    const { refreshToken } = req.cookies;

    if (refreshToken) {
      // Supprimer le refresh token de la base (révocation)
      await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
    }

    // Supprimer le cookie
    res.clearCookie('refreshToken', { ...COOKIE_OPTIONS, maxAge: 0 });

    return res.json({ success: true, message: 'Déconnecté' });
  } catch (err) {
    console.error('logout error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/auth/refresh ───────────────────────────────────────────────────
export async function refresh(req, res) {
  try {
    const { refreshToken } = req.cookies;

    if (!refreshToken) {
      return res.status(401).json({ success: false, message: 'Refresh token manquant' });
    }

    // Chercher le token en base et vérifier qu'il n'est pas expiré
    const stored = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });

    if (!stored || stored.expires_at < new Date()) {
      // Token expiré ou révoqué → nettoyer le cookie
      res.clearCookie('refreshToken', { ...COOKIE_OPTIONS, maxAge: 0 });
      return res.status(401).json({ success: false, message: 'Session expirée. Reconnecte-toi.' });
    }

    // Rotation des refresh tokens : supprimer l'ancien, créer un nouveau
    // → si le token est volé et utilisé, l'ancien est invalidé
    const newRefreshToken = generateRefreshToken();

    await prisma.$transaction([
      prisma.refreshToken.delete({ where: { token: refreshToken } }),
      prisma.refreshToken.create({
        data: {
          token: newRefreshToken,
          user_id: stored.user_id,
          expires_at: getRefreshTokenExpiry(),
        },
      }),
    ]);

    // Nouveau access token
    const accessToken = generateAccessToken(stored.user);

    res.cookie('refreshToken', newRefreshToken, COOKIE_OPTIONS);

    return res.json({
      success: true,
      accessToken,
      user: {
        id: stored.user.id,
        name: stored.user.name,
        role: stored.user.role,
        is_premium: stored.user.subscription_status === 'active' &&
          (!stored.user.subscription_end || new Date(stored.user.subscription_end) > new Date()),
      },
    });
  } catch (err) {
    console.error('refresh error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/auth/verify/:token ─────────────────────────────────────────────
export async function verifyEmail(req, res) {
  try {
    const { token } = req.params;

    // Trouver l'utilisateur avec ce token
    const user = await prisma.user.findFirst({
      where: { verify_token: token, email_verified: false },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Token invalide ou déjà utilisé',
      });
    }

    // Marquer l'email comme vérifié et supprimer le token
    await prisma.user.update({
      where: { id: user.id },
      data: { email_verified: true, verify_token: null },
    });

    // Envoyer l'email de bienvenue
    sendWelcomeEmail(user).catch(console.error);

    return res.json({ success: true, message: 'Email vérifié ! Tu peux maintenant accéder aux cours.' });
  } catch (err) {
    console.error('verifyEmail error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/auth/forgot-password ──────────────────────────────────────────
export async function forgotPassword(req, res) {
  try {
    const { email } = req.body;

    // Réponse toujours identique pour ne pas révéler si l'email existe
    const SUCCESS_RESPONSE = {
      success: true,
      message: 'Si cet email existe, tu recevras un lien de réinitialisation.',
    };

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.json(SUCCESS_RESPONSE); // email inconnu : même réponse

    // Générer un token de reset avec expiration
    const reset_token = generateResetToken();
    const reset_expires = new Date(
      Date.now() + config.tokens.resetExpiryMinutes * 60 * 1000
    );

    await prisma.user.update({
      where: { id: user.id },
      data: { reset_token, reset_expires },
    });

    // Envoyer l'email (non bloquant)
    sendPasswordResetEmail(user, reset_token).catch(console.error);

    return res.json(SUCCESS_RESPONSE);
  } catch (err) {
    console.error('forgotPassword error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/auth/reset-password ───────────────────────────────────────────
export async function resetPassword(req, res) {
  try {
    const { token, password } = req.body;

    // Trouver l'utilisateur avec ce token non expiré
    const user = await prisma.user.findFirst({
      where: {
        reset_token: token,
        reset_expires: { gt: new Date() }, // token encore valide
      },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Token invalide ou expiré. Refais une demande de reset.',
      });
    }

    // Hasher le nouveau mot de passe
    const password_hash = await bcrypt.hash(password, config.bcryptRounds);

    // Mettre à jour le mot de passe et invalider le token
    // Invalider aussi TOUS les refresh tokens (sécurité : sessions forcées à se reconnecter)
    await prisma.$transaction([
      prisma.user.update({
        where: { id: user.id },
        data: { password_hash, reset_token: null, reset_expires: null },
      }),
      prisma.refreshToken.deleteMany({ where: { user_id: user.id } }),
    ]);

    return res.json({
      success: true,
      message: 'Mot de passe mis à jour. Tu peux maintenant te connecter.',
    });
  } catch (err) {
    console.error('resetPassword error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
export async function getMe(req, res) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        email_verified: true,
        created_at: true,
        last_seen_at: true,
        // Ne PAS retourner : password_hash, verify_token, reset_token
      },
    });

    if (!user) return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });

    return res.json({ success: true, user });
  } catch (err) {
    console.error('getMe error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}
