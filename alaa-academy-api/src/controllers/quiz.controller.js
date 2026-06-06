// ═══════════════════════════════════════════════════════════════════════════
//  quiz.controller.js — Sauvegarde et lecture des résultats de QCM
// ═══════════════════════════════════════════════════════════════════════════

import prisma from '../lib/prisma.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Seuil de réussite — TODO: modifier ici si tu veux changer le % requis
const PASS_THRESHOLD = 80;

// ─── Chargement du quiz bank ──────────────────────────────────────────────────
// Chaque fichier JSON contient les bonnes réponses pour un module
// Format : { "questions": [ { "id": "q1", "answer": "b" }, ... ] }
// TODO: créer les fichiers dans quiz-bank/<courseSlug>/<moduleSlug>.json
function loadQuizBank(courseSlug, moduleSlug) {
  const bankPath = path.join(
    __dirname, '..', '..', 'quiz-bank', courseSlug, `${moduleSlug}.json`
  );
  if (!fs.existsSync(bankPath)) return null;
  try {
    return JSON.parse(fs.readFileSync(bankPath, 'utf-8'));
  } catch {
    return null;
  }
}

// ─── Calcul du score côté serveur ────────────────────────────────────────────
// Sécurité : on ne fait JAMAIS confiance au score envoyé par le client
// On recalcule depuis les réponses soumises vs les bonnes réponses
function computeScore(answers, quizBank) {
  if (!quizBank?.questions?.length) return null;

  const total = quizBank.questions.length;
  let correct = 0;

  for (const question of quizBank.questions) {
    const submitted = answers.find((a) => a.id === question.id);
    if (submitted && submitted.answer === question.answer) correct++;
  }

  return Math.round((correct / total) * 100);
}

// ─── POST /api/quiz/:courseSlug/:moduleSlug ───────────────────────────────────
// Sauvegarder un résultat de QCM après tentative
export async function saveQuizResult(req, res) {
  try {
    const { courseSlug, moduleSlug } = req.params;
    const { answers } = req.body;

    // Validation : answers doit être un tableau non vide
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ success: false, message: 'Réponses manquantes' });
    }

    // Charger le quiz bank pour ce module
    const quizBank = loadQuizBank(courseSlug, moduleSlug);

    let score;

    if (quizBank) {
      // ✅ Quiz bank disponible → calcul serveur (sécurisé)
      score = computeScore(answers, quizBank);
      if (score === null) {
        return res.status(503).json({ success: false, message: 'Quiz bank invalide' });
      }
    } else {
      // ⚠️ Pas encore de quiz bank pour ce module
      // On accepte le score client UNIQUEMENT si answers est cohérent
      // TODO: créer le quiz bank pour ce module dans quiz-bank/<courseSlug>/<moduleSlug>.json
      const clientScore = req.body.score;
      if (typeof clientScore !== 'number' || clientScore < 0 || clientScore > 100) {
        return res.status(400).json({ success: false, message: 'Score invalide' });
      }
      if (answers.length < 3) {
        return res.status(400).json({ success: false, message: 'Trop peu de réponses' });
      }
      score = clientScore;
    }

    const passed = score >= PASS_THRESHOLD;

    // Calculer le numéro de tentative
    const previousAttempts = await prisma.quizResult.count({
      where: {
        user_id: req.user.id,
        course_slug: courseSlug,
        module_slug: moduleSlug,
      },
    });

    const result = await prisma.quizResult.create({
      data: {
        user_id: req.user.id,
        course_slug: courseSlug,
        module_slug: moduleSlug,
        score,
        passed,
        answers,
        attempt_number: previousAttempts + 1,
      },
    });

    // Si QCM réussi → marquer le module comme COMPLETED automatiquement
    if (passed) {
      await prisma.moduleProgress.upsert({
        where: {
          user_id_course_slug_module_slug: {
            user_id: req.user.id,
            course_slug: courseSlug,
            module_slug: moduleSlug,
          },
        },
        update: { status: 'COMPLETED', completed_at: new Date() },
        create: {
          user_id: req.user.id,
          course_slug: courseSlug,
          module_slug: moduleSlug,
          status: 'COMPLETED',
          started_at: new Date(),
          completed_at: new Date(),
        },
      });
    }

    // Mettre à jour les stats globales
    await prisma.userStats.update({
      where: { user_id: req.user.id },
      data: {
        total_quizzes_done: { increment: 1 },
        ...(passed && { total_quizzes_passed: { increment: 1 } }),
      },
    });

    return res.status(201).json({
      success: true,
      result: {
        id: result.id,
        score,
        passed,
        attempt_number: result.attempt_number,
        completed_at: result.completed_at,
      },
    });
  } catch (err) {
    console.error('saveQuizResult error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/quiz/:courseSlug/:moduleSlug ────────────────────────────────────
// Récupérer le meilleur score et l'historique des tentatives sur un module
export async function getQuizResult(req, res) {
  try {
    const { courseSlug, moduleSlug } = req.params;

    const results = await prisma.quizResult.findMany({
      where: {
        user_id: req.user.id,
        course_slug: courseSlug,
        module_slug: moduleSlug,
      },
      orderBy: { completed_at: 'desc' },
      select: {
        id: true,
        score: true,
        passed: true,
        attempt_number: true,
        completed_at: true,
        // Ne pas retourner `answers` dans la liste (trop lourd)
      },
    });

    const bestScore = results.length
      ? Math.max(...results.map((r) => r.score))
      : null;

    return res.json({
      success: true,
      module_slug: moduleSlug,
      best_score: bestScore,
      passed: results.some((r) => r.passed),
      attempts: results.length,
      history: results,
    });
  } catch (err) {
    console.error('getQuizResult error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/quiz/:courseSlug ────────────────────────────────────────────────
// Tous les résultats QCM d'une formation (pour afficher le récap)
export async function getCourseQuizResults(req, res) {
  try {
    const { courseSlug } = req.params;

    const results = await prisma.$queryRaw`
      SELECT DISTINCT ON (module_slug)
        module_slug,
        score,
        passed,
        attempt_number,
        completed_at
      FROM quiz_results
      WHERE user_id = ${req.user.id}
        AND course_slug = ${courseSlug}
      ORDER BY module_slug, score DESC
    `;

    return res.json({ success: true, course_slug: courseSlug, results });
  } catch (err) {
    console.error('getCourseQuizResults error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}
