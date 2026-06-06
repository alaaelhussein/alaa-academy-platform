// ═══════════════════════════════════════════════════════════════════════════
//  auth.js — Gestion de session, login, logout, garde de page
//  Importé par toutes les pages qui nécessitent une connexion
// ═══════════════════════════════════════════════════════════════════════════

import { api, setAccessToken, clearAccessToken } from './api.js';

// ── État utilisateur courant ──────────────────────────────────────────────
let _currentUser = null;

export function getCurrentUser() { return _currentUser; }

// ── Initialisation de session au chargement de page ──────────────────────
// Tente un refresh silencieux pour récupérer l'access token depuis le cookie
// → si succès : utilisateur toujours connecté
// → si échec  : utilisateur non connecté (cookie absent ou expiré)
export async function initSession() {
  try {
    const res = await fetch(
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:4000/api'
        : 'https://api.alaaelhussein.fr/api') + '/auth/refresh',
      { method: 'POST', credentials: 'include' }
    );

    if (!res.ok) return false;

    const data = await res.json();
    setAccessToken(data.accessToken);
    _currentUser = data.user || null;
    return true;
  } catch {
    return false;
  }
}

// ── Garde de page — redirige vers login si non connecté ──────────────────
// Usage : await requireLogin(); en haut de chaque page protégée
export async function requireLogin(redirectTo = '/login.html') {
  const loggedIn = await initSession();
  if (!loggedIn) {
    const current = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.href = `${redirectTo}?next=${current}`;
    // Bloquer l'exécution de la suite du script
    throw new Error('Redirection vers login');
  }
  return _currentUser;
}

// ── Connexion ─────────────────────────────────────────────────────────────
export async function login(email, password) {
  const res = await api.post('/auth/login', { email, password });

  if (!res?.success) {
    throw new Error(res?.message || 'Email ou mot de passe incorrect');
  }

  setAccessToken(res.accessToken);
  _currentUser = res.user;
  return res.user;
}

// ── Inscription ───────────────────────────────────────────────────────────
export async function register(name, email, password) {
  const res = await api.post('/auth/register', { name, email, password });

  if (!res?.success) {
    throw new Error(res?.message || 'Erreur lors de l\'inscription');
  }

  return res;
}

// ── Déconnexion ───────────────────────────────────────────────────────────
export async function logout() {
  try {
    await api.post('/auth/logout');
  } catch {
    // On continue la déconnexion même si la requête échoue
  }
  clearAccessToken();
  _currentUser = null;
  window.location.href = '/login.html';
}

// ── Afficher les infos de l'utilisateur dans le header ───────────────────
// Cherche un élément [data-user-name] et [data-user-email] dans la page
export function renderUserInfo(user) {
  const u = user || _currentUser;
  if (!u) return;

  document.querySelectorAll('[data-user-name]').forEach(el => { el.textContent = u.name; });
  document.querySelectorAll('[data-user-email]').forEach(el => { el.textContent = u.email; });
  document.querySelectorAll('[data-user-role]').forEach(el => {
    el.textContent = u.role === 'ADMIN' ? 'Admin' : 'Étudiant';
  });
  // Masquer/afficher les éléments réservés aux admins
  document.querySelectorAll('[data-admin-only]').forEach(el => {
    el.style.display = u.role === 'ADMIN' ? '' : 'none';
  });
}

// ── Afficher un message d'erreur dans un formulaire ──────────────────────
export function showError(containerId, message) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.textContent = message;
  el.style.display = 'block';
}

// ── Masquer un message d'erreur ───────────────────────────────────────────
export function hideError(containerId) {
  const el = document.getElementById(containerId);
  if (el) el.style.display = 'none';
}

// ── Activer/désactiver un bouton submit ───────────────────────────────────
export function setSubmitLoading(btnId, loading, defaultText = 'Envoyer') {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = loading ? 'Chargement…' : defaultText;
}
