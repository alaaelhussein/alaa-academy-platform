// ═══════════════════════════════════════════════════════════════════════════
//  email.service.js — Envoi d'emails transactionnels via Nodemailer
//  TODO: remplacer par SendGrid ou Resend pour un volume élevé en production
// ═══════════════════════════════════════════════════════════════════════════

import nodemailer from 'nodemailer';
import { config } from '../config.js';

// ─── Transport SMTP ──────────────────────────────────────────────────────────
// En développement : utilise Ethereal (fake SMTP, emails visibles en ligne)
// En production : utilise le vrai SMTP configuré dans .env
let transporter;

async function getTransporter() {
  if (transporter) return transporter;

  if (config.isDev && !config.email.user) {
    // Créer un compte Ethereal automatiquement pour les tests dev
    // Consulter les emails sur https://ethereal.email
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: { user: testAccount.user, pass: testAccount.pass },
    });
    console.log('📧 Mode dev — Ethereal SMTP activé');
    console.log('   Voir les emails : https://ethereal.email');
  } else {
    transporter = nodemailer.createTransport({
      host: config.email.host,
      port: config.email.port,
      secure: config.email.port === 465, // true pour port 465, false pour 587
      auth: { user: config.email.user, pass: config.email.pass },
    });
  }

  return transporter;
}

// ─── Fonction d'envoi générique ──────────────────────────────────────────────
async function sendMail({ to, subject, html }) {
  const transport = await getTransporter();
  const info = await transport.sendMail({
    from: config.email.from,
    to,
    subject,
    html,
  });

  // En dev : afficher le lien Ethereal pour voir l'email
  if (config.isDev) {
    console.log('📧 Email envoyé :', nodemailer.getTestMessageUrl(info));
  }

  return info;
}

// ─── Template HTML partagé ───────────────────────────────────────────────────
// TODO: personnaliser les couleurs et le logo si tu veux une autre identité visuelle
function emailTemplate(title, content) {
  return `
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { margin: 0; padding: 0; background: #0a0e1a; font-family: 'Segoe UI', Arial, sans-serif; }
        .wrap { max-width: 560px; margin: 40px auto; background: #161b22; border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #6d28d9, #8b5cf6); padding: 32px 40px; text-align: center; }
        .logo { font-size: 1.6rem; font-weight: 800; color: #fff; letter-spacing: -0.5px; }
        .body { padding: 36px 40px; color: #c9d1d9; font-size: 0.95rem; line-height: 1.7; }
        .title { font-size: 1.3rem; font-weight: 700; color: #e6edf3; margin-bottom: 16px; }
        .btn { display: inline-block; margin: 24px 0; padding: 14px 32px; background: #8b5cf6; color: #fff !important; text-decoration: none; border-radius: 10px; font-weight: 700; font-size: 1rem; }
        .note { font-size: 0.8rem; color: #6e7681; margin-top: 24px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 16px; }
        a { color: #8b5cf6; }
      </style>
    </head>
    <body>
      <div class="wrap">
        <div class="header"><div class="logo">🎓 AlaaAcademy</div></div>
        <div class="body">
          <div class="title">${title}</div>
          ${content}
          <div class="note">Cet email a été envoyé automatiquement. Ne pas répondre.</div>
        </div>
      </div>
    </body>
    </html>
  `;
}

// ─── Email de vérification ────────────────────────────────────────────────────
export async function sendVerificationEmail(user, token) {
  const url = `${config.frontendUrl}/verify-email.html?token=${token}`;

  await sendMail({
    to: user.email,
    subject: '✅ Confirme ton adresse email — AlaaAcademy',
    html: emailTemplate(
      `Bonjour ${user.name} ! 👋`,
      `
        <p>Tu viens de créer un compte sur <strong>AlaaAcademy</strong>.</p>
        <p>Clique sur le bouton ci-dessous pour confirmer ton adresse email et accéder à toutes les formations :</p>
        <a href="${url}" class="btn">✅ Confirmer mon email</a>
        <p>Ce lien expire dans <strong>${config.tokens.emailVerifyExpiryHours} heures</strong>.</p>
        <p>Si tu n'as pas créé de compte, ignore cet email.</p>
      `
    ),
  });
}

// ─── Email de reset mot de passe ──────────────────────────────────────────────
export async function sendPasswordResetEmail(user, token) {
  const url = `${config.frontendUrl}/reset-password.html?token=${token}`;

  await sendMail({
    to: user.email,
    subject: '🔑 Réinitialisation de ton mot de passe — AlaaAcademy',
    html: emailTemplate(
      'Réinitialisation de mot de passe',
      `
        <p>Bonjour <strong>${user.name}</strong>,</p>
        <p>Tu as demandé à réinitialiser ton mot de passe.</p>
        <a href="${url}" class="btn">🔑 Réinitialiser mon mot de passe</a>
        <p>Ce lien expire dans <strong>${config.tokens.resetExpiryMinutes} minutes</strong>.</p>
        <p>Si tu n'as pas fait cette demande, ignore cet email — ton mot de passe reste inchangé.</p>
      `
    ),
  });
}

// ─── Email de bienvenue ───────────────────────────────────────────────────────
export async function sendWelcomeEmail(user) {
  await sendMail({
    to: user.email,
    subject: '🎉 Bienvenue sur AlaaAcademy !',
    html: emailTemplate(
      `Bienvenue ${user.name} ! 🚀`,
      `
        <p>Ton compte est maintenant actif. Tu as accès à toutes les formations :</p>
        <ul style="padding-left:20px;color:#8b949e;">
          <li>JavaScript, React, Vue, Node.js</li>
          <li>Docker, Git, TypeScript, NestJS</li>
          <li>PHP, Laravel, Symfony, MySQL</li>
          <li>Sécurité, Pentest, et plus encore</li>
        </ul>
        <a href="${config.frontendUrl}/dashboard.html" class="btn">🎯 Accéder à mes formations</a>
      `
    ),
  });
}
