const API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:4000/api'
  : 'https://api.alaaelhussein.fr/api';

let currentUser   = null;
let accessToken   = null;
let currentPage   = 1;
let hasMore       = true;
let isLoading     = false;

async function init() {
  await checkAuth();
  renderCreateForm();
  await loadPosts(1);
  setupInfiniteScroll();
}

async function checkAuth() {
  try {
    const res = await fetch(`${API}/auth/refresh`, { method: 'POST', credentials: 'include' });
    if (!res.ok) return;
    const data = await res.json();
    accessToken = data.accessToken;
    currentUser = data.user;
  } catch { }

  const authBar = document.getElementById('auth-bar');
  if (currentUser) {
    authBar.innerHTML = `
      <span class="auth-name">
        ${escHtml(currentUser.name)}
        ${currentUser.role === 'ADMIN'   ? '<span class="badge-admin">🛡️ Admin</span>' : ''}
        ${currentUser.is_premium         ? '<span class="badge-premium">⭐ Premium</span>' : ''}
      </span>
      <button class="btn-logout" onclick="logout()">Déconnexion</button>`;
  } else {
    authBar.innerHTML = `<a href="/login.html?next=/forum.html" class="btn-login">Se connecter</a>`;
  }
}

async function logout() {
  try { await fetch(`${API}/auth/logout`, { method: 'POST', credentials: 'include' }); } catch {}
  window.location.href = '/login.html';
}

function renderCreateForm() {
  const box = document.getElementById('create-box');
  if (!currentUser) {
    box.innerHTML = `<div class="login-cta">
      <a href="/login.html?next=/forum.html">Connecte-toi pour poster dans le forum →</a>
    </div>`;
    return;
  }
  box.innerHTML = `
    <div class="create-form">
      <div class="create-avatar">${avatarLetter(currentUser.name)}</div>
      <div class="create-right">
        <textarea id="post-input" placeholder="Partage quelque chose avec la communauté…" rows="3" maxlength="5000"></textarea>
        <div class="create-footer">
          <span class="char-count" id="char-count">0 / 5000</span>
          <button class="btn-post" id="btn-submit-post" onclick="submitPost()">Publier</button>
        </div>
      </div>
    </div>`;
  document.getElementById('post-input').addEventListener('input', (e) => {
    document.getElementById('char-count').textContent = `${e.target.value.length} / 5000`;
  });
}

async function submitPost() {
  const input = document.getElementById('post-input');
  const content = input.value.trim();
  if (!content) return;
  const btn = document.getElementById('btn-submit-post');
  btn.disabled = true; btn.textContent = 'Publication…';
  try {
    const res = await authFetch('POST', '/forum/posts', { content });
    if (!res.success) throw new Error(res.message);
    input.value = '';
    document.getElementById('char-count').textContent = '0 / 5000';
    prependPost(res.post);
  } catch (err) {
    alert(err.message || 'Erreur lors de la publication');
  } finally {
    btn.disabled = false; btn.textContent = 'Publier';
  }
}

async function loadPosts(page) {
  if (isLoading || !hasMore) return;
  isLoading = true;
  const feed = document.getElementById('feed');
  if (page === 1) feed.innerHTML = '<div class="loading">Chargement…</div>';
  try {
    const res = await authFetch('GET', `/forum/posts?page=${page}`);
    if (!res.success) throw new Error();
    if (page === 1) feed.innerHTML = '';
    if (res.posts.length === 0 && page === 1) {
      feed.innerHTML = '<div class="empty">Aucun post pour l\'instant. Sois le premier à publier !</div>';
      return;
    }
    res.posts.forEach((p) => appendPost(p));
    hasMore = page < res.pagination.pages;
    currentPage = page;
  } catch {
    if (page === 1) feed.innerHTML = '<div class="empty">Erreur de chargement.</div>';
  } finally {
    isLoading = false;
  }
}

function buildPostEl(post) {
  const el = document.createElement('article');
  el.className = 'post-card';
  el.dataset.id = post.id;
  const canDelete = currentUser && (currentUser.id === post.author.id || currentUser.role === 'ADMIN');
  const canReport = currentUser && currentUser.id !== post.author.id;
  el.innerHTML = `
    <div class="post-header">
      <div class="post-avatar">${avatarLetter(post.author.name)}</div>
      <div class="post-meta">
        <div class="post-author">
          ${escHtml(post.author.name)}
          ${post.author.is_admin   ? '<span class="badge-admin">🛡️ Admin</span>'   : ''}
          ${post.author.is_premium ? '<span class="badge-premium">⭐ Premium</span>' : ''}
        </div>
        <div class="post-date">${formatDate(post.created_at)}</div>
      </div>
      ${canDelete ? `<button class="btn-more" onclick="deletePost('${post.id}', this)" title="Supprimer">🗑</button>` : ''}
    </div>
    <div class="post-content">${escHtml(post.content)}</div>
    <div class="post-actions">
      <button class="btn-action btn-like ${post.liked_by_me ? 'liked' : ''}" onclick="toggleLike('${post.id}', this)">
        <span class="like-icon">♥</span>
        <span class="like-count">${post.likes_count}</span>
      </button>
      <button class="btn-action btn-comment" onclick="toggleComments('${post.id}', this)">
        💬 <span>${post.comments_count}</span>
      </button>
      ${canReport ? `<button class="btn-action btn-report" onclick="reportPost('${post.id}')">🚩 Signaler</button>` : ''}
    </div>
    <div class="comments-section" id="comments-${post.id}" style="display:none">
      <div class="comments-list" id="comments-list-${post.id}"></div>
      ${currentUser ? `
        <div class="comment-form">
          <div class="create-avatar small">${avatarLetter(currentUser.name)}</div>
          <input type="text" class="comment-input" id="comment-input-${post.id}"
            placeholder="Écrire un commentaire…" maxlength="1000"
            onkeydown="if(event.key==='Enter')submitComment('${post.id}')">
          <button class="btn-comment-send" onclick="submitComment('${post.id}')">↵</button>
        </div>` : ''}
    </div>`;
  return el;
}

function appendPost(post)  { document.getElementById('feed').appendChild(buildPostEl(post)); }
function prependPost(post) {
  const feed = document.getElementById('feed');
  const empty = feed.querySelector('.empty');
  if (empty) empty.remove();
  feed.insertBefore(buildPostEl(post), feed.firstChild);
}

async function toggleLike(postId, btn) {
  if (!currentUser) { window.location.href = `/login.html?next=/forum.html`; return; }
  try {
    const res = await authFetch('POST', `/forum/posts/${postId}/like`);
    if (!res.success) return;
    btn.classList.toggle('liked', res.liked);
    btn.querySelector('.like-count').textContent = res.likes_count;
  } catch {}
}

async function toggleComments(postId, btn) {
  const section = document.getElementById(`comments-${postId}`);
  const isOpen = section.style.display !== 'none';
  if (isOpen) { section.style.display = 'none'; return; }
  section.style.display = 'block';
  const list = document.getElementById(`comments-list-${postId}`);
  list.innerHTML = '<div class="loading-sm">Chargement…</div>';
  try {
    const res = await authFetch('GET', `/forum/posts/${postId}/comments`);
    list.innerHTML = '';
    if (!res.comments.length) {
      list.innerHTML = '<div class="no-comments">Aucun commentaire. Sois le premier !</div>';
      return;
    }
    res.comments.forEach((c) => list.appendChild(buildCommentEl(c, postId)));
  } catch {
    list.innerHTML = '<div class="no-comments">Erreur de chargement.</div>';
  }
}

function buildCommentEl(comment, postId) {
  const el = document.createElement('div');
  el.className = 'comment';
  el.dataset.id = comment.id;
  const canDelete = currentUser && (currentUser.id === comment.author.id || currentUser.role === 'ADMIN');
  el.innerHTML = `
    <div class="comment-avatar">${avatarLetter(comment.author.name)}</div>
    <div class="comment-body">
      <div class="comment-author">
        ${escHtml(comment.author.name)}
        ${comment.author.is_admin   ? '<span class="badge-admin">🛡️</span>'   : ''}
        ${comment.author.is_premium ? '<span class="badge-premium">⭐</span>' : ''}
        <span class="comment-date">${formatDate(comment.created_at)}</span>
      </div>
      <div class="comment-text">${escHtml(comment.content)}</div>
    </div>
    ${canDelete ? `<button class="btn-del-comment" onclick="deleteComment('${comment.id}', '${postId}', this)" title="Supprimer">×</button>` : ''}`;
  return el;
}

async function submitComment(postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  const content = input.value.trim();
  if (!content) return;
  try {
    const res = await authFetch('POST', `/forum/posts/${postId}/comments`, { content });
    if (!res.success) throw new Error(res.message);
    input.value = '';
    const list = document.getElementById(`comments-list-${postId}`);
    const noComment = list.querySelector('.no-comments');
    if (noComment) noComment.remove();
    list.appendChild(buildCommentEl(res.comment, postId));
    const card = document.querySelector(`[data-id="${postId}"]`);
    const btnComment = card?.querySelector('.btn-comment span');
    if (btnComment) btnComment.textContent = parseInt(btnComment.textContent || 0) + 1;
  } catch (err) { alert(err.message || 'Erreur'); }
}

async function deleteComment(commentId, postId, btn) {
  if (!confirm('Supprimer ce commentaire ?')) return;
  try {
    const res = await authFetch('DELETE', `/forum/comments/${commentId}`);
    if (!res.success) throw new Error(res.message);
    btn.closest('.comment').remove();
    const card = document.querySelector(`[data-id="${postId}"]`);
    const btnComment = card?.querySelector('.btn-comment span');
    if (btnComment) btnComment.textContent = Math.max(0, parseInt(btnComment.textContent || 1) - 1);
  } catch (err) { alert(err.message || 'Erreur'); }
}

async function deletePost(postId, btn) {
  if (!confirm('Supprimer ce post ? Cette action est irréversible.')) return;
  try {
    const res = await authFetch('DELETE', `/forum/posts/${postId}`);
    if (!res.success) throw new Error(res.message);
    btn.closest('.post-card').remove();
    if (!document.querySelector('.post-card')) {
      document.getElementById('feed').innerHTML = '<div class="empty">Aucun post pour l\'instant.</div>';
    }
  } catch (err) { alert(err.message || 'Erreur'); }
}

async function reportPost(postId) {
  const reason = prompt('Raison du signalement (optionnel) :');
  if (reason === null) return;
  try {
    const res = await authFetch('POST', `/forum/posts/${postId}/report`, { reason });
    if (res.success) alert('Post signalé à l\'administrateur. Merci !');
  } catch { alert('Erreur lors du signalement.'); }
}

function setupInfiniteScroll() {
  const sentinel = document.getElementById('sentinel');
  const observer = new IntersectionObserver(async (entries) => {
    if (entries[0].isIntersecting && hasMore && !isLoading) {
      await loadPosts(currentPage + 1);
    }
  }, { rootMargin: '200px' });
  observer.observe(sentinel);
}

async function authFetch(method, path, body) {
  const opts = {
    method, credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
  };
  if (accessToken) opts.headers['Authorization'] = `Bearer ${accessToken}`;
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${API}${path}`, opts);
  return res.json();
}

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
    .replace(/\n/g, '<br>');
}
function avatarLetter(name) { return (name || '?')[0].toUpperCase(); }
function formatDate(iso) {
  const d = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now - d) / 1000);
  if (diff < 60)    return 'À l\'instant';
  if (diff < 3600)  return `Il y a ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `Il y a ${Math.floor(diff / 3600)} h`;
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
}

document.addEventListener('DOMContentLoaded', init);
