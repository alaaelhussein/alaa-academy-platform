import prisma from '../lib/prisma.js';

const USER_SELECT = {
  id: true,
  name: true,
  role: true,
  subscription_status: true,
};

function formatUser(user) {
  return {
    id: user.id,
    name: user.name,
    is_admin: user.role === 'ADMIN',
    is_premium: user.subscription_status === 'active',
  };
}

export async function getPosts(req, res) {
  try {
    const page  = Math.max(1, parseInt(req.query.page) || 1);
    const limit = 20;
    const skip  = (page - 1) * limit;
    const [posts, total] = await Promise.all([
      prisma.forumPost.findMany({
        skip, take: limit,
        orderBy: { created_at: 'desc' },
        include: {
          user: { select: USER_SELECT },
          _count: { select: { comments: true, likes: true } },
          likes: req.user ? { where: { user_id: req.user.id }, select: { id: true } } : false,
        },
      }),
      prisma.forumPost.count(),
    ]);
    const formatted = posts.map((p) => ({
      id: p.id, content: p.content, created_at: p.created_at,
      author: formatUser(p.user),
      likes_count: p._count.likes, comments_count: p._count.comments,
      liked_by_me: req.user ? p.likes.length > 0 : false,
    }));
    return res.json({ success: true, posts: formatted,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) {
    console.error('getPosts error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

export async function createPost(req, res) {
  try {
    const { content } = req.body;
    if (!content || typeof content !== 'string' || content.trim().length === 0)
      return res.status(400).json({ success: false, message: 'Contenu requis' });
    if (content.trim().length > 5000)
      return res.status(400).json({ success: false, message: 'Post trop long (max 5000 caractères)' });
    const post = await prisma.forumPost.create({
      data: { user_id: req.user.id, content: content.trim() },
      include: { user: { select: USER_SELECT } },
    });
    return res.status(201).json({ success: true, post: {
      id: post.id, content: post.content, created_at: post.created_at,
      author: formatUser(post.user), likes_count: 0, comments_count: 0, liked_by_me: false,
    }});
  } catch (err) {
    console.error('createPost error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

export async function deletePost(req, res) {
  try {
    const post = await prisma.forumPost.findUnique({ where: { id: req.params.id } });
    if (!post) return res.status(404).json({ success: false, message: 'Post introuvable' });
    if (post.user_id !== req.user.id && req.user.role !== 'ADMIN')
      return res.status(403).json({ success: false, message: 'Non autorisé' });
    await prisma.forumPost.delete({ where: { id: req.params.id } });
    return res.json({ success: true, message: 'Post supprimé' });
  } catch (err) {
    console.error('deletePost error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

export async function getComments(req, res) {
  try {
    const comments = await prisma.forumComment.findMany({
      where: { post_id: req.params.id },
      orderBy: { created_at: 'asc' },
      include: { user: { select: USER_SELECT } },
    });
    return res.json({ success: true, comments: comments.map((c) => ({
      id: c.id, content: c.content, created_at: c.created_at, author: formatUser(c.user),
    }))});
  } catch (err) {
    console.error('getComments error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

export async function createComment(req, res) {
  try {
    const { content } = req.body;
    if (!content || typeof content !== 'string' || content.trim().length === 0)
      return res.status(400).json({ success: false, message: 'Contenu requis' });
    if (content.trim().length > 1000)
      return res.status(400).json({ success: false, message: 'Commentaire trop long (max 1000 caractères)' });
    const postExists = await prisma.forumPost.findUnique({ where: { id: req.params.id } });
    if (!postExists) return res.status(404).json({ success: false, message: 'Post introuvable' });
    const comment = await prisma.forumComment.create({
      data: { post_id: req.params.id, user_id: req.user.id, content: content.trim() },
      include: { user: { select: USER_SELECT } },
    });
    return res.status(201).json({ success: true, comment: {
      id: comment.id, content: comment.content, created_at: comment.created_at, author: formatUser(comment.user),
    }});
  } catch (err) {
    console.error('createComment error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

export async function deleteComment(req, res) {
  try {
    const comment = await prisma.forumComment.findUnique({ where: { id: req.params.id } });
    if (!comment) return res.status(404).json({ success: false, message: 'Commentaire introuvable' });
    if (comment.user_id !== req.user.id && req.user.role !== 'ADMIN')
      return res.status(403).json({ success: false, message: 'Non autorisé' });
    await prisma.forumComment.delete({ where: { id: req.params.id } });
    return res.json({ success: true, message: 'Commentaire supprimé' });
  } catch (err) {
    console.error('deleteComment error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

export async function toggleLike(req, res) {
  try {
    const postExists = await prisma.forumPost.findUnique({ where: { id: req.params.id } });
    if (!postExists) return res.status(404).json({ success: false, message: 'Post introuvable' });
    const existing = await prisma.forumLike.findUnique({
      where: { post_id_user_id: { post_id: req.params.id, user_id: req.user.id } },
    });
    if (existing) {
      await prisma.forumLike.delete({ where: { id: existing.id } });
      const count = await prisma.forumLike.count({ where: { post_id: req.params.id } });
      return res.json({ success: true, liked: false, likes_count: count });
    } else {
      await prisma.forumLike.create({ data: { post_id: req.params.id, user_id: req.user.id } });
      const count = await prisma.forumLike.count({ where: { post_id: req.params.id } });
      return res.json({ success: true, liked: true, likes_count: count });
    }
  } catch (err) {
    console.error('toggleLike error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

export async function reportPost(req, res) {
  try {
    const postExists = await prisma.forumPost.findUnique({ where: { id: req.params.id } });
    if (!postExists) return res.status(404).json({ success: false, message: 'Post introuvable' });
    await prisma.forumReport.upsert({
      where: { post_id_user_id: { post_id: req.params.id, user_id: req.user.id } },
      update: { reason: req.body.reason || null },
      create: { post_id: req.params.id, user_id: req.user.id, reason: req.body.reason || null },
    });
    return res.json({ success: true, message: 'Post signalé' });
  } catch (err) {
    console.error('reportPost error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

export async function getReports(req, res) {
  try {
    if (req.user.role !== 'ADMIN')
      return res.status(403).json({ success: false, message: 'Admin requis' });
    const reports = await prisma.forumReport.findMany({
      orderBy: { created_at: 'desc' },
      include: {
        post: { include: { user: { select: USER_SELECT } } },
        user: { select: USER_SELECT },
      },
    });
    return res.json({ success: true, reports: reports.map((r) => ({
      id: r.id, reason: r.reason, created_at: r.created_at,
      reported_by: formatUser(r.user),
      post: { id: r.post.id, content: r.post.content, author: formatUser(r.post.user) },
    }))});
  } catch (err) {
    console.error('getReports error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}
