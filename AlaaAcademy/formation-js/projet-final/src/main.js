// ============================================================
// main.js — Point d'entrée de l'application
// Orchestre : store, api, ui
// MODULE 11 : ce fichier est le entry point Vite
// ============================================================
import { store } from './store.js';
import { fetchActifs } from './api.js';
import { renderGrid, renderStats } from './ui.js';

// ─── Abonnements au store (MODULE 09 : Observer) ─────────────
// Chaque fois que l'état change → re-rendre
store.on('change', () => {
  renderGrid();
  renderStats();
});

// ─── Chargement des données (MODULE 05 : async/await) ────────
async function chargerActifs() {
  store.setChargement(true);

  const btn = document.getElementById('btn-refresh');
  if (btn) { btn.textContent = '⏳'; btn.disabled = true; }

  try {
    const actifs = await fetchActifs();
    store.setActifs(actifs);
  } catch (err) {
    store.setErreur(err.message);
    console.error('[API]', err);
  } finally {
    store.setChargement(false);
    if (btn) { btn.textContent = '↻'; btn.disabled = false; }
  }
}

// ─── Événements DOM (MODULE 04) ──────────────────────────────
document.getElementById('btn-refresh')?.addEventListener('click', chargerActifs);

document.getElementById('search')?.addEventListener('input', (e) => {
  store.setRecherche(e.target.value);
});

document.querySelectorAll('[data-filtre]').forEach((btn) => {
  btn.addEventListener('click', () => {
    store.setFiltre(btn.dataset.filtre);
    document.querySelectorAll('[data-filtre]').forEach((b) => b.classList.remove('actif'));
    btn.classList.add('actif');
  });
});

// ─── Auto-refresh (MODULE 05 : setInterval + closure) ────────
let timerRefresh = setInterval(chargerActifs, 60_000);

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearInterval(timerRefresh); // pause quand l'onglet est caché
  } else {
    chargerActifs();
    timerRefresh = setInterval(chargerActifs, 60_000);
  }
});

// ─── Init ─────────────────────────────────────────────────────
chargerActifs();
