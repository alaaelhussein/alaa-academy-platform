// ═══════════════════════════════════════════════════════════════════════════
//  api.js — Client HTTP vers l'API AlaaAcademy
//  Toutes les requêtes passent par fetch() avec gestion auto des tokens
// ═══════════════════════════════════════════════════════════════════════════

// ── URL de base de l'API ─────────────────────────────────────────────────
// En dev : http://localhost:4000
// En prod : ton domaine Railway (ex: https://api.alaaelhussein.fr)
// TODO: remplace cette URL par ton URL Railway une fois déployé
const API_BASE =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:4000/api'
    : 'https://api.alaaelhussein.fr/api';

// ── Stockage du token d'accès en mémoire ─────────────────────────────────
// On n'utilise PAS localStorage pour éviter les attaques XSS
// Le refresh token est dans un cookie httpOnly (géré automatiquement par le navigateur)
let _accessToken = null;

export function setAccessToken(token) { _accessToken = token; }
export function getAccessToken()       { return _accessToken; }
export function clearAccessToken()     { _accessToken = null; }

// ── Rafraîchir l'access token via le cookie httpOnly ─────────────────────
// Appelé automatiquement quand une requête reçoit 401
let _isRefreshing = false;
let _refreshQueue = []; // File d'attente si plusieurs requêtes simultanées

async function refreshAccessToken() {
  // Si un refresh est déjà en cours, attendre son résultat
  if (_isRefreshing) {
    return new Promise((resolve, reject) => {
      _refreshQueue.push({ resolve, reject });
    });
  }

  _isRefreshing = true;

  try {
    const res = await fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      credentials: 'include', // Envoie le cookie httpOnly
    });

    if (!res.ok) throw new Error('Session expirée');

    const data = await res.json();
    setAccessToken(data.accessToken);

    // Résoudre toutes les requêtes en attente avec le nouveau token
    _refreshQueue.forEach(({ resolve }) => resolve(data.accessToken));
    _refreshQueue = [];

    return data.accessToken;
  } catch (err) {
    // Refresh échoué → déconnecter l'utilisateur
    _refreshQueue.forEach(({ reject }) => reject(err));
    _refreshQueue = [];
    clearAccessToken();
    throw err;
  } finally {
    _isRefreshing = false;
  }
}

// ── Fonction principale de requête ────────────────────────────────────────
// Gère automatiquement : Bearer token, refresh auto sur 401, JSON parsing
export async function apiRequest(path, options = {}) {
  const token = getAccessToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include', // Toujours inclure les cookies
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  // Token expiré → tentative de refresh automatique
  if (res.status === 401) {
    try {
      const newToken = await refreshAccessToken();
      // Rejouer la requête originale avec le nouveau token
      const retryRes = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers: {
          ...headers,
          Authorization: `Bearer ${newToken}`,
        },
        credentials: 'include',
        body: options.body ? JSON.stringify(options.body) : undefined,
      });
      return retryRes.json();
    } catch {
      // Redirect vers login si le refresh échoue aussi
      window.location.href = '/login.html?session=expired';
      return null;
    }
  }

  // Réponse vide (204 No Content)
  if (res.status === 204) return null;

  return res.json();
}

// ── Raccourcis HTTP ───────────────────────────────────────────────────────
export const api = {
  get:    (path)         => apiRequest(path, { method: 'GET' }),
  post:   (path, body)   => apiRequest(path, { method: 'POST',   body }),
  put:    (path, body)   => apiRequest(path, { method: 'PUT',    body }),
  patch:  (path, body)   => apiRequest(path, { method: 'PATCH',  body }),
  delete: (path)         => apiRequest(path, { method: 'DELETE' }),
};
