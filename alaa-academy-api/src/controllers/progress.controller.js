// ═══════════════════════════════════════════════════════════════════════════
//  progress.controller.js — Suivi de l'avancement des modules
// ═══════════════════════════════════════════════════════════════════════════

import prisma from '../lib/prisma.js';

// ─── Mise à jour du streak et des stats globales ──────────────────────────────
// Appelé à chaque action de progression
async function updateStreak(userId) {
  const stats = await prisma.userStats.findUnique({ where: { user_id: userId } });
  if (!stats) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastActivity = stats.last_activity ? new Date(stats.last_activity) : null;
  if (lastActivity) lastActivity.setHours(0, 0, 0, 0);

  let currentStreak = stats.current_streak;

  if (!lastActivity) {
    // Première activité
    currentStreak = 1;
  } else {
    const diffDays = Math.floor((today - lastActivity) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) {
      // Déjà actif aujourd'hui → streak inchangé
    } else if (diffDays === 1) {
      // Hier → streak + 1
      currentStreak += 1;
    } else {
      // Trou dans l'activité → reset streak
      currentStreak = 1;
    }
  }

  await prisma.userStats.update({
    where: { user_id: userId },
    data: {
      current_streak: currentStreak,
      longest_streak: Math.max(currentStreak, stats.longest_streak),
      last_activity: new Date(),
    },
  });
}

// ─── GET /api/progress ────────────────────────────────────────────────────────
// Retourne toute la progression de l'utilisateur connecté
export async function getAllProgress(req, res) {
  try {
    const progress = await prisma.moduleProgress.findMany({
      where: { user_id: req.user.id },
      orderBy: [{ course_slug: 'asc' }, { module_slug: 'asc' }],
    });

    // Grouper par formation pour faciliter l'utilisation côté frontend
    const grouped = progress.reduce((acc, item) => {
      if (!acc[item.course_slug]) acc[item.course_slug] = [];
      acc[item.course_slug].push({
        module_slug: item.module_slug,
        status: item.status,
        started_at: item.started_at,
        completed_at: item.completed_at,
      });
      return acc;
    }, {});

    return res.json({ success: true, progress: grouped });
  } catch (err) {
    console.error('getAllProgress error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/progress/:courseSlug ───────────────────────────────────────────
// Progression détaillée sur une formation spécifique
export async function getCourseProgress(req, res) {
  try {
    const { courseSlug } = req.params;

    const [progress, enrollment] = await Promise.all([
      prisma.moduleProgress.findMany({
        where: { user_id: req.user.id, course_slug: courseSlug },
        orderBy: { module_slug: 'asc' },
      }),
      prisma.enrollment.findUnique({
        where: {
          user_id_course_slug: { user_id: req.user.id, course_slug: courseSlug },
        },
      }),
    ]);

    const completed = progress.filter((p) => p.status === 'COMPLETED').length;

    return res.json({
      success: true,
      course_slug: courseSlug,
      enrolled_at: enrollment?.enrolled_at || null,
      total_modules: progress.length,
      completed_modules: completed,
      percent: progress.length ? Math.round((completed / progress.length) * 100) : 0,
      modules: progress,
    });
  } catch (err) {
    console.error('getCourseProgress error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── Allowlist des formations valides ────────────────────────────────────────
// Sécurité : empêche l'écriture de slugs arbitraires en base
const VALID_COURSES = new Set([
  'formation-js', 'formation-react', 'formation-vue', 'formation-node',
  'formation-php', 'formation-mysql', 'formation-docker', 'formation-deploy',
  'formation-git', 'formation-api', 'formation-auth', 'formation-frontend',
  'formation-web', 'formation-libs', 'formation-bdd', 'formation-laravel',
  'formation-nestjs', 'formation-pentest', 'formation-securite',
  'formation-symfony', 'formation-tests', 'formation-typescript',
  'formation-python', 'formation-outils', 'formation-sql',
]);

// ─── POST /api/progress/:courseSlug/:moduleSlug ───────────────────────────────
// Marquer un module comme vu ou terminé
export async function updateModuleProgress(req, res) {
  try {
    const { courseSlug, moduleSlug } = req.params;
    // status accepté : "IN_PROGRESS" ou "COMPLETED"
    const status = req.body.status || 'COMPLETED';

    // Validation du courseSlug contre l'allowlist
    if (!VALID_COURSES.has(courseSlug)) {
      return res.status(404).json({ success: false, message: 'Formation introuvable' });
    }

    // Validation du format moduleSlug : doit commencer par 2 chiffres (ex: "01-intro")
    if (!/^\d{2}-/.test(moduleSlug)) {
      return res.status(400).json({ success: false, message: 'Module invalide' });
    }

    if (!['IN_PROGRESS', 'COMPLETED'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status invalide' });
    }

    // Sécurité : vérifier que le QCM précédent est réussi avant d'accepter COMPLETED
    if (status === 'COMPLETED') {
      const moduleNum = parseInt(moduleSlug.split('-')[0], 10);

      if (moduleNum > 1) {
        const prevNum = String(moduleNum - 1).padStart(2, '0');
        const prevPassed = await prisma.quizResult.findFirst({
          where: {
            user_id: req.user.id,
            course_slug: courseSlug,
            module_slug: { startsWith: prevNum },
            passed: true,
          },
        });

        if (!prevPassed) {
          return res.status(403).json({
            success: false,
            message: `Tu dois réussir le QCM du module ${prevNum} avec 80/100 minimum.`,
          });
        }
      }
    }

    // Upsert : crée ou met à jour l'entrée de progression
    const progress = await prisma.moduleProgress.upsert({
      where: {
        user_id_course_slug_module_slug: {
          user_id: req.user.id,
          course_slug: courseSlug,
          module_slug: moduleSlug,
        },
      },
      update: {
        status,
        completed_at: status === 'COMPLETED' ? new Date() : undefined,
      },
      create: {
        user_id: req.user.id,
        course_slug: courseSlug,
        module_slug: moduleSlug,
        status,
        started_at: new Date(),
        completed_at: status === 'COMPLETED' ? new Date() : null,
      },
    });

    // S'inscrire automatiquement à la formation si pas encore inscrit
    await prisma.enrollment.upsert({
      where: {
        user_id_course_slug: { user_id: req.user.id, course_slug: courseSlug },
      },
      update: { last_accessed: new Date() },
      create: { user_id: req.user.id, course_slug: courseSlug },
    });

    // Mettre à jour le compteur de modules et le streak
    if (status === 'COMPLETED') {
      await prisma.userStats.update({
        where: { user_id: req.user.id },
        data: { total_modules_done: { increment: 1 } },
      });
    }

    await updateStreak(req.user.id);

    return res.json({ success: true, progress });
  } catch (err) {
    console.error('updateModuleProgress error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/progress/:courseSlug/can-access/:moduleSlug ────────────────────
// Vérifie si l'utilisateur peut accéder à un module
// Règle : module 01 → toujours accessible
//         module N  → nécessite QCM du module N-1 avec score >= 80
export async function canAccessModule(req, res) {
  try {
    const { courseSlug, moduleSlug } = req.params;

    // Extraire le numéro du module depuis le slug (ex: "02-fonctions" → 2)
    const moduleNum = parseInt(moduleSlug.split('-')[0], 10);

    // Premier module → toujours accessible
    if (moduleNum <= 1) {
      return res.json({ success: true, allowed: true });
    }

    // Construire le préfixe du module précédent (ex: 2 → "01")
    const prevNum = String(moduleNum - 1).padStart(2, '0');

    // Chercher un QCM réussi sur le module précédent
    const passed = await prisma.quizResult.findFirst({
      where: {
        user_id: req.user.id,
        course_slug: courseSlug,
        module_slug: { startsWith: prevNum },
        passed: true,
      },
    });

    if (passed) {
      return res.json({ success: true, allowed: true });
    }

    // Récupérer le meilleur score pour afficher un message utile
    const best = await prisma.quizResult.findFirst({
      where: {
        user_id: req.user.id,
        course_slug: courseSlug,
        module_slug: { startsWith: prevNum },
      },
      orderBy: { score: 'desc' },
    });

    return res.json({
      success: true,
      allowed: false,
      required_module: `${prevNum}`,
      best_score: best?.score ?? null,
      required_score: 80,
      message: best
        ? `Tu as obtenu ${best.score}/100 au module précédent. Il faut 80/100 minimum pour continuer.`
        : `Tu dois compléter et réussir le QCM du module précédent (80/100 minimum).`,
    });
  } catch (err) {
    console.error('canAccessModule error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── DELETE /api/progress/:courseSlug/:moduleSlug ─────────────────────────────
// Réinitialiser la progression d'un module (pour recommencer)
export async function resetModuleProgress(req, res) {
  try {
    const { courseSlug, moduleSlug } = req.params;

    await prisma.moduleProgress.deleteMany({
      where: {
        user_id: req.user.id,
        course_slug: courseSlug,
        module_slug: moduleSlug,
      },
    });

    return res.json({ success: true, message: 'Progression réinitialisée' });
  } catch (err) {
    console.error('resetModuleProgress error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}
