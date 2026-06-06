// Routes de paiement Stripe — abonnements Premium
import { Router } from 'express';
import { requireAuth, requireVerified } from '../middleware/auth.js';
import * as payment from '../controllers/payment.controller.js';

const router = Router();

// Statut de l'abonnement (public pour les utilisateurs connectés)
router.get('/status', requireAuth, payment.getStatus);

// Créer une session Stripe Checkout
router.post('/create-checkout', requireAuth, requireVerified, payment.createCheckout);

// Accéder au portail Stripe (gérer / annuler l'abonnement)
router.post('/portal', requireAuth, payment.createPortal);

// Webhook Stripe — PAS de requireAuth (Stripe envoie la requête directement)
// Le body brut est configuré dans index.js (avant express.json)
router.post('/webhook', payment.handleWebhook);

export default router;
