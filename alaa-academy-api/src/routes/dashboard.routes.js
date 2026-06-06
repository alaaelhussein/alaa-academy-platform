// Route du tableau de bord utilisateur
import { Router } from 'express';
import { requireAuth, requireVerified } from '../middleware/auth.js';
import { getDashboard } from '../controllers/dashboard.controller.js';

const router = Router();

// Vue d'ensemble complète : formations, stats, QCM récents
router.get('/', requireAuth, requireVerified, getDashboard);

export default router;
