// Routes d'authentification
import { Router } from 'express';
import { authLimiter, emailLimiter } from '../middleware/rateLimit.js';
import { validate, registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from '../middleware/validate.js';
import { requireAuth } from '../middleware/auth.js';
import * as auth from '../controllers/auth.controller.js';

const router = Router();

// Inscription — rate limit strict
router.post('/register', authLimiter, validate(registerSchema), auth.register);

// Connexion — rate limit strict
router.post('/login', authLimiter, validate(loginSchema), auth.login);

// Déconnexion
router.post('/logout', auth.logout);

// Rafraîchir l'access token via cookie httpOnly
router.post('/refresh', auth.refresh);

// Vérification email via lien cliqué
router.get('/verify/:token', auth.verifyEmail);

// Demande de reset mot de passe — rate limit email
router.post('/forgot-password', emailLimiter, validate(forgotPasswordSchema), auth.forgotPassword);

// Nouveau mot de passe
router.post('/reset-password', validate(resetPasswordSchema), auth.resetPassword);

// Profil utilisateur connecté
router.get('/me', requireAuth, auth.getMe);

export default router;
