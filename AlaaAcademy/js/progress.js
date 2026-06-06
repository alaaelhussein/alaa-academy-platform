// ═══════════════════════════════════════════════════════════════════════════
//  progress.js — Chargement et affichage de la progression
//  Utilisé par les pages de cours pour marquer les modules comme vus
// ═══════════════════════════════════════════════════════════════════════════

import { api } from './api.js';

// Cache local pour éviter des appels API répétés sur la même page
let _progressCache = null;

// ── Charger toute la progression de l'utilisateur ────────────────────────
export async function loadAllProgress() {
  if (_progressCache) return _progressCache;

  const res = await api.get('/progress');
  if (res?.success) {
    _progressCache = res.progress; // { courseSlug: [{ module_slug, status }] }
  }
  return _progressCache;
}

// ── Récupérer la progression sur une formation ────────────────────────────
export async function getCourseProgress(courseSlug) {
  const res = await api.get(`/progress/${courseSlug}`);
  return res?.success ? res : null;
}

// ── Vérifier si un module est terminé ────────────────────────────────────
export async function isModuleCompleted(courseSlug, moduleSlug) {
  const all = await loadAllProgress();
  if (!all) return false;
  const modules = all[courseSlug] || [];
  return modules.some(m => m.module_slug === moduleSlug && m.status === 'COMPLETED');
}

// ── Marquer un module comme terminé ──────────────────────────────────────
export async function markModuleCompleted(courseSlug, moduleSlug) {
  const res = await api.post(`/progress/${courseSlug}/${moduleSlug}`, {
    status: 'COMPLETED',
  });

  if (res?.success) {
    // Mettre à jour le cache local
    _progressCache = null; // Invalider pour prochain chargement
    return true;
  }
  return false;
}

// ── Marquer un module comme en cours ─────────────────────────────────────
export async function markModuleInProgress(courseSlug, moduleSlug) {
  const res = await api.post(`/progress/${courseSlug}/${moduleSlug}`, {
    status: 'IN_PROGRESS',
  });
  if (res?.success) {
    _progressCache = null;
    return true;
  }
  return false;
}

// ── Réinitialiser la progression d'un module ─────────────────────────────
export async function resetModule(courseSlug, moduleSlug) {
  const res = await api.delete(`/progress/${courseSlug}/${moduleSlug}`);
  if (res?.success) {
    _progressCache = null;
    return true;
  }
  return false;
}

// ── Injecter des badges de statut dans le DOM ────────────────────────────
// Cherche les éléments [data-module-slug] et ajoute une classe selon le statut
// Usage dans un cours.html : <li data-module-slug="01-variables">
export async function renderProgressBadges(courseSlug) {
  const all = await loadAllProgress();
  if (!all) return;

  const modules = all[courseSlug] || [];
  const statusMap = Object.fromEntries(modules.map(m => [m.module_slug, m.status]));

  document.querySelectorAll('[data-module-slug]').forEach(el => {
    const slug = el.dataset.moduleSlug;
    const status = statusMap[slug];

    el.classList.remove('progress-done', 'progress-started');
    if (status === 'COMPLETED')  el.classList.add('progress-done');
    if (status === 'IN_PROGRESS') el.classList.add('progress-started');
  });
}

// ── Afficher une barre de progression pour une formation ─────────────────
// Usage : renderProgressBar('progress-bar-id', courseSlug)
export async function renderProgressBar(elementId, courseSlug) {
  const data = await getCourseProgress(courseSlug);
  if (!data) return;

  const { percent, completed_modules, total_modules } = data;

  const barEl = document.getElementById(elementId);
  if (barEl) {
    barEl.style.width = `${percent}%`;
    barEl.setAttribute('aria-valuenow', percent);
  }

  const textEl = document.getElementById(`${elementId}-text`);
  if (textEl) {
    textEl.textContent = `${completed_modules} / ${total_modules} modules (${percent}%)`;
  }
}
