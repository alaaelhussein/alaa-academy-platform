// ═══════════════════════════════════════════════════════════════════════════
//  quiz-lock.js — Verrouillage séquentiel des QCM
//  Règle : QCM du module N accessible uniquement si QCM N-1 est validé à 80%
//  Admin → accès total, aucun verrou
// ═══════════════════════════════════════════════════════════════════════════

(async function quizLockInit() {
  // Uniquement sur les pages quiz/
  if (!window.location.pathname.includes('/quiz/')) return;

  const API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:4000/api'
    : 'https://api.alaaelhussein.fr/api';

  // Extraire le courseSlug depuis l'URL (/formation-js/quiz/...)
  const pathParts = window.location.pathname.replace(/^\//, '').split('/');
  const courseSlug = pathParts[0];

  // Vérifier auth + récupérer accessToken
  let isAdmin = false;
  let accessToken = null;
  try {
    const res = await fetch(`${API}/auth/refresh`, { method: 'POST', credentials: 'include' });
    if (res.ok) {
      const data = await res.json();
      isAdmin      = data.user?.role === 'ADMIN';
      accessToken  = data.accessToken || null;
    }
  } catch { /* réseau indisponible */ }

  // ── Sync des résultats QCM vers l'API ────────────────────────────────
  // Intercepte localStorage.setItem pour syncer automatiquement après chaque QCM
  if (accessToken && courseSlug) {
    const _origSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      _origSetItem.call(this, key, value);
      // Tous les formats quiz : quiz-result-01, vue-quiz-V02, node-quiz-N03, etc.
      // On exclut les clés 'final', 'FINAL' et les marqueurs 'quiz-synced-'
      if (this === localStorage && key.includes('quiz') && !key.startsWith('quiz-synced-')
          && !key.toLowerCase().includes('final')) {
        const moduleId = key.replace(/^.*?-quiz-result-|^.*?-quiz-|^quiz-result-/, '');
        if (moduleId && /\d{2}$/.test(moduleId)) {
          try {
            const result = JSON.parse(value);
            syncQuizResult(API, accessToken, courseSlug, moduleId, result);
          } catch { /* JSON invalide */ }
        }
      }
    };

    // Rattrapage : sync TOUTES les clés quiz de localStorage (tous formats)
    if (window.location.pathname.endsWith('/index.html') || window.location.pathname.endsWith('/quiz/')) {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || key.startsWith('quiz-synced-') || !key.includes('quiz')) continue;
        if (key.toLowerCase().includes('final')) continue;
        const moduleId = key.replace(/^.*?-quiz-result-|^.*?-quiz-|^quiz-result-/, '');
        if (!moduleId || !/\d{2}$/.test(moduleId)) continue;
        if (localStorage.getItem('quiz-synced-' + moduleId)) continue;
        try {
          const result = JSON.parse(localStorage.getItem(key));
          if (result) await syncQuizResult(API, accessToken, courseSlug, moduleId, result);
        } catch { /* invalide */ }
      }
    }
  }

  if (isAdmin) return;

  // Attendre que le DOM soit rendu (render() appelé en inline script)
  await new Promise(r => setTimeout(r, 0));

  // Récupérer toutes les cartes quiz dans l'ordre DOM (hors QCM final)
  const allCards = Array.from(document.querySelectorAll('.quiz-card:not(.final-card)'));
  if (allCards.length === 0) return;

  // Extraire les moduleIds depuis les liens btn-start
  const moduleIds = allCards.map(card => {
    const link = card.querySelector('a[href*="module="]');
    if (!link) return null;
    const m = link.getAttribute('href').match(/module=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  });

  // Vérification séquentielle — on bloque au premier QCM précédent non validé
  // lireResultat() est définie dans chaque quiz/index.html (connait le bon préfixe localStorage)
  for (let i = 1; i < moduleIds.length; i++) {
    const prevId = moduleIds[i - 1];
    if (!prevId) continue;

    const result = typeof window.lireResultat === 'function'
      ? window.lireResultat(prevId)
      : null;

    if (!result || result.passe !== true) {
      // Verrouiller ce QCM et tous les suivants
      for (let k = i; k < allCards.length; k++) {
        lockCard(allCards[k]);
      }
      break;
    }
  }
})();

// ── Synchro QCM localStorage → API ──────────────────────────────────────────
async function syncQuizResult(api, token, courseSlug, moduleId, result) {
  // QUIZ_DATA peut utiliser des IDs comme 'R01', 'V01' etc. selon la formation
  // On utilise le slug complet si dispo, sinon on construit un slug valide (doit matcher /^\d{2}-/)
  const rawSlug = window.QUIZ_DATA?.[moduleId]?.module;
  // Extraire juste le numéro (ex: 'R01' → '01', '02' → '02')
  const numPart = moduleId.replace(/^[A-Z]+/, '').padStart(2, '0');
  const moduleSlug = rawSlug || (numPart + '-sync');

  const total  = result.total || 10;
  const score  = result.score || 0;
  const pct    = total > 0 ? Math.round(score / total * 100) : 0;

  const answers = Array.from({ length: Math.max(total, 3) }, (_, i) => ({
    questionId: 'q' + (i + 1), chosen: 0, correct: false,
  }));

  try {
    await fetch(`${api}/quiz/${encodeURIComponent(courseSlug)}/${encodeURIComponent(moduleSlug)}`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ score: pct, answers }),
    });
    // Si réussi, marquer aussi le module comme COMPLETED en progress
    if (result.passe) {
      await fetch(`${api}/progress/${encodeURIComponent(courseSlug)}/${encodeURIComponent(moduleSlug)}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: 'COMPLETED' }),
      });
    }
    localStorage.setItem('quiz-synced-' + moduleId, '1');
  } catch { /* silencieux */ }
}

function lockCard(card) {
  card.style.opacity = '0.38';
  card.style.pointerEvents = 'none';
  card.style.cursor = 'default';
  card.style.filter = 'grayscale(50%)';

  const btn = card.querySelector('.btn-start');
  if (btn) {
    btn.style.cssText = [
      'background:rgba(255,255,255,0.04)',
      'color:#484f58',
      'border:1px solid rgba(255,255,255,0.07)',
      'cursor:not-allowed',
    ].join(';');
    btn.textContent = '🔒 Verrouillé';
  }
}
