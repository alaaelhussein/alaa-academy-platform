// ═══════════════════════════════════════════════════════════════════════════
//  payment.controller.js — Abonnements Stripe (mensuel + annuel)
// ═══════════════════════════════════════════════════════════════════════════

import Stripe from 'stripe';
import prisma from '../lib/prisma.js';
import { config } from '../config.js';

const stripe = new Stripe(config.stripe.secretKey);

// ─── Helpers ─────────────────────────────────────────────────────────────────
function isPremiumActive(user) {
  if (user.subscription_status !== 'active') return false;
  if (user.subscription_end && new Date(user.subscription_end) < new Date()) return false;
  return true;
}

// ─── GET /api/payment/status ──────────────────────────────────────────────────
// Vérifie si l'utilisateur connecté a un abonnement actif
export async function getStatus(req, res) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { subscription_status: true, subscription_end: true },
    });

    return res.json({
      success: true,
      is_premium: isPremiumActive(user || {}),
      status: user?.subscription_status || null,
      ends_at: user?.subscription_end || null,
    });
  } catch (err) {
    console.error('getStatus error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/payment/create-checkout ───────────────────────────────────────
// Crée une session Stripe Checkout et retourne l'URL de paiement
export async function createCheckout(req, res) {
  const { plan } = req.query; // 'monthly' ou 'yearly'
  const priceId = plan === 'yearly'
    ? config.stripe.priceYearly
    : config.stripe.priceMonthly;

  if (!priceId) {
    return res.status(400).json({ success: false, message: 'Plan invalide ou non configuré' });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { email: true, name: true, stripe_customer_id: true, subscription_status: true },
    });

    // Refuser si déjà abonné
    if (isPremiumActive(user)) {
      return res.status(400).json({ success: false, message: 'Tu as déjà un abonnement actif' });
    }

    // Récupérer ou créer le customer Stripe
    let customerId = user.stripe_customer_id;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: { userId: req.user.id },
      });
      customerId = customer.id;
      await prisma.user.update({
        where: { id: req.user.id },
        data: { stripe_customer_id: customerId },
      });
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'subscription',
      success_url: `${config.frontendUrl}/premium-success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${config.frontendUrl}/premium.html?cancelled=1`,
      locale: 'fr',
      allow_promotion_codes: true,
    });

    return res.json({ success: true, url: session.url });
  } catch (err) {
    console.error('createCheckout error:', err);
    return res.status(500).json({ success: false, message: 'Erreur lors de la création du paiement' });
  }
}

// ─── POST /api/payment/portal ─────────────────────────────────────────────────
// Redirige l'abonné vers le portail Stripe pour gérer/annuler son abonnement
export async function createPortal(req, res) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { stripe_customer_id: true },
    });

    if (!user?.stripe_customer_id) {
      return res.status(400).json({ success: false, message: 'Aucun abonnement trouvé' });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripe_customer_id,
      return_url: `${config.frontendUrl}/dashboard.html`,
    });

    return res.json({ success: true, url: session.url });
  } catch (err) {
    console.error('createPortal error:', err);
    return res.status(500).json({ success: false, message: 'Erreur portail Stripe' });
  }
}

// ─── POST /api/payment/webhook ────────────────────────────────────────────────
// Reçoit les événements Stripe (body brut nécessaire pour vérifier la signature)
export async function handleWebhook(req, res) {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, config.stripe.webhookSecret);
  } catch (err) {
    console.error('Webhook signature invalide:', err.message);
    return res.status(400).json({ error: `Webhook Error: ${err.message}` });
  }

  try {
    switch (event.type) {
      // ── Paiement initial réussi ──────────────────────────────────────────────
      case 'checkout.session.completed': {
        const session = event.data.object;
        if (session.mode === 'subscription' && session.customer) {
          await updateUserSubscription(session.customer, 'active', null);
        }
        break;
      }

      // ── Abonnement modifié (renouvellement, changement de plan…) ────────────
      case 'customer.subscription.updated': {
        const sub = event.data.object;
        const endDate = sub.current_period_end
          ? new Date(sub.current_period_end * 1000)
          : null;
        await updateUserSubscription(sub.customer, sub.status, endDate);
        break;
      }

      // ── Abonnement annulé ────────────────────────────────────────────────────
      case 'customer.subscription.deleted': {
        const sub = event.data.object;
        await updateUserSubscription(sub.customer, 'canceled', new Date());
        break;
      }

      // ── Paiement de renouvellement échoué ────────────────────────────────────
      case 'invoice.payment_failed': {
        const invoice = event.data.object;
        if (invoice.customer) {
          await updateUserSubscription(invoice.customer, 'past_due', null);
        }
        break;
      }
    }
  } catch (err) {
    console.error('Webhook handler error:', err);
  }

  return res.json({ received: true });
}

async function updateUserSubscription(stripeCustomerId, status, endDate) {
  const user = await prisma.user.findFirst({
    where: { stripe_customer_id: stripeCustomerId },
  });
  if (!user) return;
  await prisma.user.update({
    where: { id: user.id },
    data: {
      subscription_status: status,
      ...(endDate !== null && { subscription_end: endDate }),
    },
  });
}
