// ═══════════════════════════════════════════════════════════════════════════
//  article.routes.js — Routes newsletter (articles + abonnement)
// ═══════════════════════════════════════════════════════════════════════════

import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import {
  listArticles,
  getArticle,
  createArticle,
  deleteArticle,
  getComments,
  addComment,
  subscribe,
} from '../controllers/article.controller.js';

const router = Router();

// ── Articles (publics en lecture) ──────────────────────────────────────────
router.get('/',                         listArticles);
router.get('/:slug',                    getArticle);
router.post('/',        requireAuth, requireAdmin, createArticle);
router.delete('/:slug', requireAuth, requireAdmin, deleteArticle);

// ── Commentaires ───────────────────────────────────────────────────────────
router.get('/:slug/comments',          getComments);
router.post('/:slug/comments', requireAuth, addComment);

export default router;
