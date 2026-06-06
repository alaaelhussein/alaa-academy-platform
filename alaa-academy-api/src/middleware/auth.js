// ═══════════════════════════════════════════════════════════════════════════
//  middleware/auth.js — Vérification JWT sur les routes protégées
// ═══════════════════════════════════════════════════════════════════════════

import { verifyAccessToken } from '../services/token.service.js';
import prisma from '../lib/prisma.js';

// ─── Réponse d'erreur standardisée ───────────────────────────────────────────
function unauthorized(res, message = 'Non autorisé') {
  return res.status(401).json({ success: false, message });
}

// ─── Guard : utilisateur connecté ────────────────────────────────────────────
// Vérifie le Bearer token dans l'Authorization header
// Ajoute req.user = { id, role } pour les controllers suivants
export async function requireAuth(req, res, next) {
  try {
    // Extraire le token de l'header "Authorization: Bearer <token>"
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return unauthorized(res, 'Token manquant');
    }

    const token = authHeader.slice(7); // supprimer "Bearer "

    // Vérifier et décoder le JWT
    const payload = verifyAccessToken(token);

    // Mettre l'utilisateur dans req pour les controllers
    req.user = { id: payload.sub, role: payload.role };

    // Mettre à jour last_seen_at en arrière-plan (non bloquant)
    // TODO: optimiser avec un debounce si trop de requêtes
    prisma.user.update({
      where: { id: payload.sub },
      data: { last_seen_at: new Date() },
    }).catch(() => {}); // ignorer les erreurs silencieusement

    next();
  } catch (err) {
    // jwt.verify lance une erreur si token invalide ou expiré
    if (err.name === 'TokenExpiredError') {
      return unauthorized(res, 'Token expiré — rafraîchis ta session');
    }
    return unauthorized(res, 'Token invalide');
  }
}

// ─── Guard : email vérifié ────────────────────────────────────────────────────
// À utiliser après requireAuth sur les routes qui nécessitent un email vérifié
export async function requireVerified(req, res, next) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { email_verified: true },
    });

    if (!user?.email_verified) {
      return res.status(403).json({
        success: false,
        message: 'Email non vérifié. Vérifie ta boîte mail.',
        code: 'EMAIL_NOT_VERIFIED',
      });
    }

    next();
  } catch {
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── Guard : administrateur uniquement ───────────────────────────────────────
// À utiliser après requireAuth sur les routes admin
export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'ADMIN') {
    return res.status(403).json({
      success: false,
      message: 'Accès réservé aux administrateurs',
    });
  }
  next();
}
