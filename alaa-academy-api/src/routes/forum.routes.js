import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import {
  getPosts, createPost, deletePost,
  getComments, createComment, deleteComment,
  toggleLike, reportPost, getReports,
} from '../controllers/forum.controller.js';

const router = Router();

router.get('/posts',               getPosts);
router.post('/posts',              requireAuth, createPost);
router.delete('/posts/:id',        requireAuth, deletePost);
router.get('/posts/:id/comments',  getComments);
router.post('/posts/:id/comments', requireAuth, createComment);
router.delete('/comments/:id',     requireAuth, deleteComment);
router.post('/posts/:id/like',     requireAuth, toggleLike);
router.post('/posts/:id/report',   requireAuth, reportPost);
router.get('/admin/reports',       requireAuth, getReports);

export default router;
