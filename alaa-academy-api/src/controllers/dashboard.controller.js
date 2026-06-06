// ═══════════════════════════════════════════════════════════════════════════
//  dashboard.controller.js — Stats personnelles de l'utilisateur
// ═══════════════════════════════════════════════════════════════════════════

import prisma from '../lib/prisma.js';

// ─── GET /api/dashboard ───────────────────────────────────────────────────────
// Vue d'ensemble complète : formations, stats, derniers QCM
export async function getDashboard(req, res) {
  try {
    const userId = req.user.id;

    // Charger toutes les données en parallèle (optimisation)
    const [user, stats, enrollments, recentQuizzes] = await Promise.all([
      // Infos utilisateur
      prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true, created_at: true },
      }),

      // Stats globales
      prisma.userStats.findUnique({
        where: { user_id: userId },
      }),

      // Formations inscrites avec progression
      prisma.enrollment.findMany({
        where: { user_id: userId },
        orderBy: { last_accessed: 'desc' },
      }),

      // 5 derniers QCM faits
      prisma.quizResult.findMany({
        where: { user_id: userId },
        orderBy: { completed_at: 'desc' },
        take: 5,
        select: {
          course_slug: true,
          module_slug: true,
          score: true,
          passed: true,
          completed_at: true,
        },
      }),
    ]);

    // Calculer la progression par formation
    const progressByFormation = await Promise.all(
      enrollments.map(async (enrollment) => {
        const modules = await prisma.moduleProgress.findMany({
          where: { user_id: userId, course_slug: enrollment.course_slug },
          select: { status: true },
        });

        const completed = modules.filter((m) => m.status === 'COMPLETED').length;
        const total = modules.length;

        return {
          course_slug: enrollment.course_slug,
          enrolled_at: enrollment.enrolled_at,
          last_accessed: enrollment.last_accessed,
          total_modules: total,
          completed_modules: completed,
          percent: total ? Math.round((completed / total) * 100) : 0,
        };
      })
    );

    // Trier par dernière activité
    progressByFormation.sort((a, b) =>
      new Date(b.last_accessed || 0) - new Date(a.last_accessed || 0)
    );

    return res.json({
      success: true,
      user: {
        name: user.name,
        email: user.email,
        member_since: user.created_at,
      },
      stats: {
        modules_done: stats?.total_modules_done || 0,
        quizzes_done: stats?.total_quizzes_done || 0,
        quizzes_passed: stats?.total_quizzes_passed || 0,
        current_streak: stats?.current_streak || 0,
        longest_streak: stats?.longest_streak || 0,
        last_activity: stats?.last_activity || null,
        formations_started: enrollments.length,
      },
      formations: progressByFormation,
      recent_quizzes: recentQuizzes,
    });
  } catch (err) {
    console.error('getDashboard error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}
