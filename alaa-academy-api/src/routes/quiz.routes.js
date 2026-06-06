// Routes pour les résultats de QCM
import { Router } from 'express';
import { requireAuth, requireVerified } from '../middleware/auth.js';
import { validate, quizResultSchema } from '../middleware/validate.js';
import * as quiz from '../controllers/quiz.controller.js';

const router = Router();

// Toutes les routes nécessitent d'être connecté et vérifié
router.use(requireAuth, requireVerified);

// Résultats QCM d'une formation complète (tous les modules)
router.get('/:courseSlug', quiz.getCourseQuizResults);

// Sauvegarder un résultat de QCM après tentative
router.post('/:courseSlug/:moduleSlug', validate(quizResultSchema), quiz.saveQuizResult);

// Récupérer le meilleur score + historique sur un module précis
router.get('/:courseSlug/:moduleSlug', quiz.getQuizResult);

export default router;
