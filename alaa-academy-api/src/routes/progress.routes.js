// Routes de suivi de progression des modules
import { Router } from 'express';
import { requireAuth, requireVerified } from '../middleware/auth.js';
import * as progress from '../controllers/progress.controller.js';

const router = Router();

// Toutes les routes nécessitent d'être connecté et vérifié
router.use(requireAuth, requireVerified);

// Toute la progression de l'utilisateur (toutes formations)
router.get('/', progress.getAllProgress);

// Progression sur une formation spécifique
router.get('/:courseSlug', progress.getCourseProgress);

// Marquer un module comme vu / terminé
router.post('/:courseSlug/:moduleSlug', progress.updateModuleProgress);

// Vérifier si l'utilisateur peut accéder à un module (règle 80/100)
router.get('/:courseSlug/can-access/:moduleSlug', progress.canAccessModule);

// Réinitialiser un module (recommencer depuis zéro)
router.delete('/:courseSlug/:moduleSlug', progress.resetModuleProgress);

export default router;
