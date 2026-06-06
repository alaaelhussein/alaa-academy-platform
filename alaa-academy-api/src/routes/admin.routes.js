// Routes d'administration — accès ADMIN uniquement
import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import * as admin from '../controllers/admin.controller.js';

const router = Router();

router.use(requireAuth, requireAdmin);

// Utilisateurs
router.get('/users',                admin.getUsers);
router.patch('/users/:id/role',     admin.updateUserRole);
router.patch('/users/:id/verify',   admin.verifyUserEmail);
router.patch('/users/:id/premium',  admin.grantPremium);
router.delete('/users/:id',         admin.deleteUser);

// Statistiques
router.get('/stats', admin.getPlatformStats);

// Visibilité des formations
router.get('/courses',                   admin.getCoursesConfig);
router.patch('/courses/:slug/hidden',    admin.toggleCourseHidden);

// Newsletter
router.get('/newsletter',                admin.getNewsletterSubscribers);
router.delete('/newsletter/:email',      admin.deleteNewsletterSubscriber);

export default router;
