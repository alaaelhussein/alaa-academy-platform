// ═══════════════════════════════════════════════════════════════════════════
//  article.controller.js — Articles newsletter + commentaires + abonnés
// ═══════════════════════════════════════════════════════════════════════════

import prisma from '../lib/prisma.js';

// Échappe le HTML pour les commentaires (contenu utilisateur non fiable)
function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─── GET /api/articles ────────────────────────────────────────────────────────
// Liste paginée des articles publiés (du plus récent au plus ancien)
export async function listArticles(req, res) {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 10);
    const skip  = (page - 1) * limit;

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where: { published: true },
        orderBy: { created_at: 'desc' },
        skip,
        take: limit,
        select: {
          id: true, title: true, slug: true, description: true,
          created_at: true,
          author: { select: { name: true } },
          _count: { select: { comments: true } },
        },
      }),
      prisma.article.count({ where: { published: true } }),
    ]);

    return res.json({ success: true, articles, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error('listArticles error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/articles/:slug ──────────────────────────────────────────────────
export async function getArticle(req, res) {
  try {
    const article = await prisma.article.findUnique({
      where: { slug: req.params.slug },
      include: { author: { select: { name: true } } },
    });

    if (!article || !article.published) {
      return res.status(404).json({ success: false, message: 'Article introuvable' });
    }

    return res.json({ success: true, article });
  } catch (err) {
    console.error('getArticle error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/articles — admin only ─────────────────────────────────────────
export async function createArticle(req, res) {
  try {
    const { title, slug, description, content } = req.body;

    if (!title?.trim() || !slug?.trim() || !description?.trim() || !content?.trim()) {
      return res.status(400).json({ success: false, message: 'Tous les champs sont requis' });
    }

    if (!/^[a-z0-9-]{3,80}$/.test(slug)) {
      return res.status(400).json({
        success: false,
        message: 'Slug invalide (3-80 caractères, minuscules, chiffres et tirets uniquement)',
      });
    }

    if (description.length > 300) {
      return res.status(400).json({ success: false, message: 'Description max 300 caractères' });
    }

    const article = await prisma.article.create({
      data: {
        title:       title.trim(),
        slug:        slug.trim(),
        description: description.trim(),
        content,
        author_id:   req.user.id,
      },
    });

    return res.status(201).json({ success: true, article });
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(409).json({ success: false, message: 'Ce slug est déjà utilisé' });
    }
    console.error('createArticle error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── DELETE /api/articles/:slug — admin only ──────────────────────────────────
export async function deleteArticle(req, res) {
  try {
    const article = await prisma.article.findUnique({ where: { slug: req.params.slug } });
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article introuvable' });
    }

    await prisma.article.delete({ where: { slug: req.params.slug } });
    return res.json({ success: true, message: 'Article supprimé' });
  } catch (err) {
    console.error('deleteArticle error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/articles/:slug/comments ─────────────────────────────────────────
export async function getComments(req, res) {
  try {
    const article = await prisma.article.findUnique({ where: { slug: req.params.slug } });
    if (!article) return res.status(404).json({ success: false, message: 'Article introuvable' });

    const comments = await prisma.articleComment.findMany({
      where: { article_id: article.id },
      orderBy: { created_at: 'asc' },
      include: { user: { select: { name: true } } },
    });

    return res.json({ success: true, comments });
  } catch (err) {
    console.error('getComments error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/articles/:slug/comments — auth required ───────────────────────
export async function addComment(req, res) {
  try {
    const article = await prisma.article.findUnique({ where: { slug: req.params.slug } });
    if (!article || !article.published) {
      return res.status(404).json({ success: false, message: 'Article introuvable' });
    }

    const body = req.body.body?.trim();
    if (!body) return res.status(400).json({ success: false, message: 'Commentaire vide' });
    if (body.length > 1000) {
      return res.status(400).json({ success: false, message: 'Commentaire trop long (max 1000 caractères)' });
    }

    const comment = await prisma.articleComment.create({
      data: {
        article_id: article.id,
        user_id:    req.user.id,
        body:       esc(body), // échappe le HTML côté serveur
      },
      include: { user: { select: { name: true } } },
    });

    return res.status(201).json({ success: true, comment });
  } catch (err) {
    console.error('addComment error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── GET /api/newsletter/status — auth required ───────────────────────────────
export async function newsletterStatus(req, res) {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: { email: true } });
    if (!user) return res.json({ success: true, subscribed: false });
    const sub = await prisma.newsletterSubscriber.findUnique({ where: { email: user.email } });
    return res.json({ success: true, subscribed: !!sub });
  } catch (err) {
    console.error('newsletterStatus error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}

// ─── POST /api/newsletter/subscribe — public ──────────────────────────────────
export async function subscribe(req, res) {
  try {
    const email = req.body.email?.trim()?.toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Email invalide' });
    }

    // Upsert : ne plante pas si déjà inscrit
    await prisma.newsletterSubscriber.upsert({
      where:  { email },
      update: {},
      create: { email },
    });

    return res.json({ success: true, message: 'Inscription confirmée !' });
  } catch (err) {
    console.error('subscribe error:', err);
    return res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
}
