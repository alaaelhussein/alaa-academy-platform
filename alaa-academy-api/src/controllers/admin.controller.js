// ═══════════════════════════════════════════════════════════════════════════
//  admin.controller.js — Panel d'administration (role ADMIN uniquement)
// ═══════════════════════════════════════════════════════════════════════════

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import prisma from '../lib/prisma.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);
const CONFIG_PATH = join(__dirname, '../../course-config.json');

function readConfig() {
  try {
    if (!existsSync(CONFIG_PATH)) return { hidden: [] };
    return JSON.parse(readFileSync(CONFIG_PATH, 'utf8'));
  } catch {
    return { hidden: [] };
  }
}

function writeConfig(config) {
  writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf8');
}

// ─── GET /api/admin/users ─────────────────────────────────────────────────────
export async function getUsers(req, res) {
  try {
    const users = await prisma.user.findMany({
      orderBy: { created_at: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        email_verified: true,
        created_at: true,
        last_seen_at: true,
        subscription_status: true,
        subscription_end: true,
        stats: {
          select: {
            total_modules_done: true,
            total_quizzes_done: true,
            current_streak: true,
          },
        },
        _count: { select: { enrollments: true } },
      },
    });
    return res.json({ success: true, total: users.length, users });
  } catch (err) {
    console.error('admin getUsers error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── PATCH /api/admin/users/:id/role ─────────────────────────────────────────
export async function updateUserRole(req, res) {
  const { id } = req.params;
  const { role } = req.body;

  if (!['STUDENT', 'ADMIN'].includes(role)) {
    return res.status(400).json({ success: false, message: 'Rôle invalide (STUDENT ou ADMIN)' });
  }
  if (id === req.user.id) {
    return res.status(400).json({ success: false, message: 'Tu ne peux pas modifier ton propre rôle' });
  }

  try {
    const user = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, name: true, email: true, role: true },
    });
    return res.json({ success: true, user });
  } catch {
    return res.status(404).json({ success: false, message: 'Utilisateur introuvable' });
  }
}

// ─── PATCH /api/admin/users/:id/verify ───────────────────────────────────────
export async function verifyUserEmail(req, res) {
  const { id } = req.params;
  try {
    const user = await prisma.user.update({
      where: { id },
      data: { email_verified: true, verify_token: null },
      select: { id: true, name: true, email: true, email_verified: true },
    });
    return res.json({ success: true, user });
  } catch {
    return res.status(404).json({ success: false, message: 'Utilisateur introuvable' });
  }
}

// ─── DELETE /api/admin/users/:id ─────────────────────────────────────────────
export async function deleteUser(req, res) {
  const { id } = req.params;
  if (id === req.user.id) {
    return res.status(400).json({ success: false, message: 'Tu ne peux pas supprimer ton propre compte' });
  }
  try {
    await prisma.user.delete({ where: { id } });
    return res.json({ success: true, message: 'Utilisateur supprimé' });
  } catch {
    return res.status(404).json({ success: false, message: 'Utilisateur introuvable' });
  }
}

// ─── PATCH /api/admin/users/:id/premium ──────────────────────────────────────
export async function grantPremium(req, res) {
  const { id } = req.params;
  const { grant } = req.body; // true = accorder, false = révoquer

  if (typeof grant !== 'boolean') {
    return res.status(400).json({ success: false, message: 'Le champ grant doit être un booléen' });
  }

  try {
    await prisma.user.update({
      where: { id },
      data: {
        subscription_status: grant ? 'active' : null,
        subscription_end: null,
      },
    });
    return res.json({ success: true, message: grant ? 'Premium accordé' : 'Premium révoqué' });
  } catch {
    return res.status(404).json({ success: false, message: 'Utilisateur introuvable' });
  }
}

// ─── GET /api/admin/stats ─────────────────────────────────────────────────────
export async function getPlatformStats(req, res) {
  try {
    const [totalUsers, verifiedUsers, premiumUsers, totalModuleProgress, totalQuizzes] =
      await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { email_verified: true } }),
        prisma.user.count({ where: { subscription_status: 'active' } }),
        prisma.moduleProgress.count({ where: { status: 'COMPLETED' } }),
        prisma.quizResult.count(),
      ]);

    const topCourses = await prisma.enrollment.groupBy({
      by: ['course_slug'],
      _count: { user_id: true },
      orderBy: { _count: { user_id: 'desc' } },
      take: 5,
    });

    return res.json({
      success: true,
      stats: {
        total_users: totalUsers,
        verified_users: verifiedUsers,
        premium_users: premiumUsers,
        total_completions: totalModuleProgress,
        total_quizzes: totalQuizzes,
        top_courses: topCourses.map((c) => ({
          course_slug: c.course_slug,
          enrollments: c._count.user_id,
        })),
      },
    });
  } catch (err) {
    console.error('admin getPlatformStats error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/admin/courses ───────────────────────────────────────────────────
export function getCoursesConfig(req, res) {
  return res.json({ success: true, ...readConfig() });
}

// ─── PATCH /api/admin/courses/:slug/hidden ────────────────────────────────────
export function toggleCourseHidden(req, res) {
  const { slug } = req.params;
  const { hidden } = req.body;

  if (typeof hidden !== 'boolean') {
    return res.status(400).json({ success: false, message: 'Le champ hidden doit être un booléen' });
  }

  const config = readConfig();
  if (hidden) {
    if (!config.hidden.includes(slug)) config.hidden.push(slug);
  } else {
    config.hidden = config.hidden.filter((s) => s !== slug);
  }
  writeConfig(config);
  return res.json({ success: true, hidden: config.hidden });
}

// ─── GET /api/admin/newsletter ────────────────────────────────────────────────
export async function getNewsletterSubscribers(req, res) {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 50);
    const skip  = (page - 1) * limit;

    const [subscribers, total] = await Promise.all([
      prisma.newsletterSubscriber.findMany({
        orderBy: { created_at: 'desc' },
        skip,
        take: limit,
      }),
      prisma.newsletterSubscriber.count(),
    ]);

    return res.json({ success: true, subscribers, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error('admin getNewsletterSubscribers error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── DELETE /api/admin/newsletter/:email ──────────────────────────────────────
export async function deleteNewsletterSubscriber(req, res) {
  try {
    const email = decodeURIComponent(req.params.email);
    await prisma.newsletterSubscriber.delete({ where: { email } });
    return res.json({ success: true, message: 'Abonné supprimé' });
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ success: false, message: 'Email introuvable' });
    }
    console.error('admin deleteNewsletterSubscriber error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}
