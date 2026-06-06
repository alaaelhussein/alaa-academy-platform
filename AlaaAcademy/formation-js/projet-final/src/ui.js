// ============================================================
// ui.js — Fonctions de rendu DOM
// MODULE 04 : querySelector, innerHTML, classList
// MODULE 03 : map, filter, reduce
// ============================================================
import { store } from './store.js';

// ─── Sparkline Canvas ────────────────────────────────────────
export function dessinerSparkline(canvas, prix, variation) {
  if (!canvas || !prix || prix.length < 2) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.parentElement?.clientWidth || 260;
  const H = 50;
  canvas.width = W;
  canvas.height = H;

  const min   = Math.min(...prix);
  const max   = Math.max(...prix);
  const range = max - min || 1;
  const couleur = variation >= 0 ? '#3fb950' : '#f85149';

  ctx.clearRect(0, 0, W, H);

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, couleur + '40');
  grad.addColorStop(1, couleur + '00');

  ctx.beginPath();
  prix.forEach((p, i) => {
    const x = (i / (prix.length - 1)) * W;
    const y = H - ((p - min) / range) * (H - 4) - 2;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = couleur;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
}

/** Échappe les caractères HTML pour prévenir les injections XSS. */
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ─── Carte d'un actif ────────────────────────────────────────
export function htmlCarteActif(actif) {
  const favori = store.estFavori(actif.id);
  return `
    <div class="actif-card ${favori ? 'favori' : ''}" data-id="${esc(actif.id)}">
      <span class="actif-badge">${esc(actif.categorie)}</span>
      <div class="actif-header">
        <div class="actif-identite">
          <img class="actif-logo" src="${esc(actif.logo)}" alt="${esc(actif.nom)}">
          <div>
            <div class="actif-nom">${esc(actif.nom)}</div>
            <div class="actif-sym">${esc(actif.symbole)}</div>
          </div>
        </div>
        <button class="btn-favori ${favori ? 'actif' : ''}"
                data-favori="${esc(actif.id)}" title="Favori">⭐</button>
      </div>
      <div class="actif-prix">${esc(actif.prixFormate)}</div>
      <div class="actif-variation ${esc(actif.variationClass)}">${esc(actif.variationTexte)} (24h)</div>
      <div class="sparkline-container">
        <canvas class="sparkline" id="spark-${actif.id}"></canvas>
      </div>
      <div class="actif-stats">
        <div class="actif-stat-item">
          <div class="actif-stat-label">24h Haut</div>
          <div class="actif-stat-val">
            ${actif.high24h?.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} $
          </div>
        </div>
        <div class="actif-stat-item">
          <div class="actif-stat-label">24h Bas</div>
          <div class="actif-stat-val">
            ${actif.low24h?.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} $
          </div>
        </div>
        <div class="actif-stat-item">
          <div class="actif-stat-label">Market Cap</div>
          <div class="actif-stat-val">${actif.marketCapFormate}</div>
        </div>
        <div class="actif-stat-item">
          <div class="actif-stat-label">Volume 24h</div>
          <div class="actif-stat-val">${(actif.volume / 1e9).toFixed(2)} B$</div>
        </div>
      </div>
    </div>
  `;
}

// ─── Rendu de la grille ──────────────────────────────────────
export function renderGrid() {
  const grid    = document.getElementById('actifs-grid');
  const actifs  = store.actifsFiltres;

  if (store.getState().chargement) {
    grid.innerHTML = '<div class="placeholder"><div class="spinner"></div><span>Chargement...</span></div>';
    return;
  }

  if (store.getState().erreur) {
    grid.innerHTML = `<div class="placeholder erreur">⚠️ ${store.getState().erreur}</div>`;
    return;
  }

  if (actifs.length === 0) {
    grid.innerHTML = '<div class="placeholder"><span>🔍 Aucun actif trouvé.</span></div>';
    return;
  }

  // MODULE 03 : map + join
  grid.innerHTML = actifs.map(htmlCarteActif).join('');

  // Dessiner les sparklines après insertion
  actifs.forEach((a) => {
    const canvas = document.getElementById(`spark-${a.id}`);
    dessinerSparkline(canvas, a.derniersPrix(30), a.variation);
  });

  // Délégation d'événements sur les boutons favori
  grid.querySelectorAll('[data-favori]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.toggleFavori(btn.dataset.favori);
    });
  });
}

// ─── Rendu des stats globales ─────────────────────────────────
export function renderStats() {
  const { actifs, favoris, derniereMaj } = store.getState();
  const meilleur = store.meilleurActif;

  const el = (id) => document.getElementById(id);
  if (el('stat-actifs'))    el('stat-actifs').textContent    = actifs.length;
  if (el('stat-favoris'))   el('stat-favoris').textContent   = favoris.size;
  if (el('derniere-maj'))   el('derniere-maj').textContent   = derniereMaj ? `Mis à jour : ${derniereMaj}` : '—';
  if (el('stat-best') && meilleur) {
    el('stat-best').textContent    = meilleur.variationTexte;
    el('stat-best-nom').textContent = meilleur.nom;
  }
}
