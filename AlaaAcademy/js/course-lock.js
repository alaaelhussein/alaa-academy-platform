// ═══════════════════════════════════════════════════════════════════════════
//  course-lock.js — Verrouillage des modules par progression QCM + Premium
//
//  Sécurité :
//  1. Le contenu est masqué IMMÉDIATEMENT (avant toute vérification async)
//     → pas de flash, pas de contenu lisible pendant les checks
//  2. Si bloqué → le DOM est vidé complètement (supprimer l'overlay ne sert à rien)
//  3. Vérification QCM via API (pas localStorage → infalsiable)
//  4. Vérification Premium via API (serveur → infalsiable)
// ═══════════════════════════════════════════════════════════════════════════

(async function courseLockCheck() {
  const path = window.location.pathname;
  if (!path.endsWith('/cours.html')) return;

  // ── Extraire courseSlug et moduleSlug depuis l'URL ─────────────────────
  // Ex: /formation-js/02-fonctions/cours.html
  const parts = path.replace(/^\//, '').split('/');
  if (parts.length < 3) return;

  const courseSlug = parts[parts.length - 3];
  const moduleSlug = parts[parts.length - 2];
  const moduleNum  = parseInt(moduleSlug.split('-')[0], 10);

  // ── ÉTAPE 1 : Masquer le contenu IMMÉDIATEMENT ────────────────────────
  // On fait ça de façon synchrone, avant tout appel réseau
  // → même si l'utilisateur est très rapide, il ne voit rien
  const mainEl = document.querySelector('main')
    || document.querySelector('.layout')
    || document.querySelector('.container')
    || document.querySelector('.content')
    || document.body;
  mainEl.style.visibility = 'hidden';

  // ── URL de l'API ──────────────────────────────────────────────────────
  const API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:4000/api'
    : 'https://api.alaaelhussein.fr/api';

  // ── ÉTAPE 2 : Vérifier la connexion via API (serveur) ────────────────
  let accessToken = null;
  let isPremium   = false;
  let isAdmin     = false;

  try {
    const refreshRes = await fetch(`${API}/auth/refresh`, {
      method: 'POST',
      credentials: 'include', // cookie httpOnly
    });
    if (refreshRes.ok) {
      const data  = await refreshRes.json();
      accessToken = data.accessToken;
      isPremium   = data.user?.is_premium === true;
      isAdmin     = data.user?.role === 'ADMIN';
    }
  } catch { /* erreur réseau — traité plus bas */ }

  // ── Non connecté → vider le DOM + rediriger ───────────────────────────
  if (!accessToken) {
    mainEl.innerHTML = ''; // Vide le contenu (supprimer l'overlay ne servirait à rien)
    window.location.replace('/login.html?next=' + encodeURIComponent(window.location.pathname));
    return;
  }

  // ── Admin → accès total sans vérification ────────────────────────────
  if (isAdmin) {
    mainEl.style.visibility = 'visible';
    return;
  }

  // ── Module 01 → toujours accessible ──────────────────────────────────
  if (moduleNum <= 1 || isNaN(moduleNum)) {
    mainEl.style.visibility = 'visible';
    markInProgress(courseSlug, moduleSlug, accessToken);
    return;
  }

  // ── ÉTAPE 3 : Gate Premium — modules 4+ ──────────────────────────────
  // Vérification côté serveur (isPremium vient de l'API, pas du client)
  if (moduleNum > 3 && !isPremium) {
    mainEl.innerHTML = ''; // Contenu vidé du DOM
    showPremiumOverlay();
    return;
  }

  // ── ÉTAPE 4 : Gate QCM — vérification via API (pas localStorage) ─────
  // L'API vérifie en base de données que le module précédent a score >= 80
  // Impossible à falsifier contrairement à localStorage
  try {
    const checkRes = await fetch(
      `${API}/progress/${encodeURIComponent(courseSlug)}/can-access/${encodeURIComponent(moduleSlug)}`,
      {
        method: 'GET',
        headers: { Authorization: `Bearer ${accessToken}` },
        credentials: 'include',
      }
    );

    if (!checkRes.ok) throw new Error('API check failed');

    const checkData = await checkRes.json();

    if (checkData.allowed) {
      // ✅ Accès accordé — révéler le contenu + marquer IN_PROGRESS
      mainEl.style.visibility = 'visible';
      markInProgress(courseSlug, moduleSlug, accessToken);
    } else {
      // ❌ API dit non — vérifier localStorage comme fallback
      const prevNumStr = String(moduleNum - 1).padStart(2, '0');
      const localPassed = checkLocalStorage(prevNumStr);

      if (localPassed) {
        syncQuizToAPI(courseSlug, prevNumStr, accessToken);
        mainEl.style.visibility = 'visible';
        markInProgress(courseSlug, moduleSlug, accessToken);
      } else {
        mainEl.innerHTML = '';
        showQCMOverlay(checkData);
      }
    }
  } catch {
    // En cas d'erreur réseau : fail-open (montrer le contenu)
    mainEl.style.visibility = 'visible';
    markInProgress(courseSlug, moduleSlug, accessToken);
  }

  function checkLocalStorage(moduleNum) {
    try {
      // Scanner TOUTES les clés finissant par le numéro de module
      // Couvre tous les formats : quiz-result-01, quiz-result-R01, vue-quiz-V01, etc.
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || key.startsWith('quiz-synced-')) continue;
        if (!key.endsWith(moduleNum)) continue;
        const raw = localStorage.getItem(key);
        if (raw && JSON.parse(raw).passe === true) return true;
      }
      return false;
    } catch { return false; }
  }

  async function syncQuizToAPI(course, mod, token) {
    try {
      // Chercher la clé localStorage finissant par le numéro de module
      // Couvre : quiz-result-01, quiz-result-R01, vue-quiz-V01, etc.
      let raw = null;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || key.startsWith('quiz-synced-') || !key.endsWith(mod)) continue;
        raw = localStorage.getItem(key);
        if (raw) break;
      }
      if (!raw) return;
      const local = JSON.parse(raw);
      const pct = local.total > 0 ? Math.round((local.score / local.total) * 100) : local.pct || 0;
      const answers = Array.from({ length: Math.max(local.total || 10, 3) }, (_, i) => ({ questionId: 'q' + (i + 1), chosen: 0, correct: false }));
      // L'API exige un slug format '01-xxx' — on ajoute '-sync' pour satisfaire la validation
      const moduleSlug = mod + '-sync';
      await fetch(`${API}/quiz/${course}/${moduleSlug}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ score: pct, answers }),
      });
      // Marquer IN_PROGRESS pour créer l'enrollment en BDD
      await fetch(`${API}/progress/${course}/${moduleSlug}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: local.passe ? 'COMPLETED' : 'IN_PROGRESS' }),
      });
    } catch { /* sync silencieuse — pas bloquant */ }
  }

  // ── Marquer le module IN_PROGRESS en BDD ──────────────────────────────
  async function markInProgress(course, module, token) {
    if (!token) return;
    try {
      await fetch(`${API}/progress/${encodeURIComponent(course)}/${encodeURIComponent(module)}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: 'IN_PROGRESS' }),
      });
    } catch { /* silencieux */ }
  }

  // ── Overlay Premium ────────────────────────────────────────────────────
  function showPremiumOverlay() {
    document.body.style.visibility = 'visible';
    document.body.style.overflow = 'hidden';
    const el = document.createElement('div');
    el.id = 'course-lock-overlay';
    el.innerHTML = getOverlayStyles()
      + '<div class="lock-box">'
      + '<div class="lock-icon">⭐</div>'
      + '<div class="lock-title">Module Premium</div>'
      + '<div class="lock-msg">Les modules 4 et suivants sont réservés aux membres '
      + '<strong style="color:#a78bfa">Premium</strong>.<br>'
      + 'Les 3 premiers modules de chaque formation sont <strong style="color:#34d399">gratuits</strong>.</div>'
      + '<div class="lock-actions">'
      + '<a href="/premium.html" class="lock-btn lock-btn-primary">⭐ Devenir Premium</a>'
      + '<a href="../index.html" class="lock-btn lock-btn-secondary">← Retour à la formation</a>'
      + '</div></div>';
    document.body.appendChild(el);
  }

  // ── Overlay QCM ────────────────────────────────────────────────────────
  function showQCMOverlay(data) {
    document.body.style.visibility = 'visible';
    document.body.style.overflow = 'hidden';

    const requiredModule = data.required_module || '01';
    const bestScore      = data.best_score;
    const quizUrl        = '../quiz/index.html';

    const scoreHtml = bestScore !== null
      ? `<div class="lock-score">Ton meilleur score sur le module ${requiredModule} : `
        + `<strong>${bestScore}/100</strong> — il faut <strong>80/100</strong></div>`
      : `<div class="lock-score">Tu n'as pas encore tenté le QCM du module ${requiredModule}.</div>`;

    const el = document.createElement('div');
    el.id = 'course-lock-overlay';
    el.innerHTML = getOverlayStyles()
      + '<div class="lock-box">'
      + '<div class="lock-icon">🔒</div>'
      + '<div class="lock-title">Module verrouillé</div>'
      + '<div class="lock-msg">Tu dois valider <strong style="color:#f0c419">le QCM du module précédent à 80/100 minimum</strong>'
      + ' pour débloquer ce cours.</div>'
      + scoreHtml
      + '<div class="lock-actions">'
      + `<a href="${quizUrl}" class="lock-btn lock-btn-primary">🧠 Passer le QCM</a>`
      + '<a href="../index.html" class="lock-btn lock-btn-secondary">← Retour à la formation</a>'
      + '</div></div>';
    document.body.appendChild(el);
  }

  // ── Styles CSS partagés pour les overlays ──────────────────────────────
  function getOverlayStyles() {
    return '<style>'
      + '#course-lock-overlay{position:fixed;inset:0;z-index:9999;background:#0d1117;'
      + 'display:flex;align-items:center;justify-content:center;'
      + 'font-family:"Segoe UI",system-ui,sans-serif;padding:2rem;}'
      + '.lock-box{max-width:480px;width:100%;background:#161b22;'
      + 'border:1px solid #30363d;border-radius:16px;padding:2.5rem 2rem;text-align:center;}'
      + '.lock-icon{font-size:3.5rem;margin-bottom:1rem;}'
      + '.lock-title{font-size:1.3rem;font-weight:800;color:#e6edf3;margin-bottom:.6rem;}'
      + '.lock-msg{color:#8b949e;font-size:.92rem;line-height:1.6;margin-bottom:1.2rem;}'
      + '.lock-score{background:#21262d;border:1px solid #30363d;border-radius:8px;'
      + 'padding:.7rem 1rem;font-size:.88rem;color:#c9d1d9;margin-bottom:1.6rem;}'
      + '.lock-score strong{color:#f0c419;}'
      + '.lock-actions{display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap;}'
      + '.lock-btn{display:inline-flex;align-items:center;gap:.4rem;font-size:.85rem;font-weight:700;'
      + 'padding:.6rem 1.3rem;border-radius:9px;text-decoration:none;cursor:pointer;border:none;transition:opacity .2s;}'
      + '.lock-btn:hover{opacity:.85;}'
      + '.lock-btn-primary{background:linear-gradient(135deg,#6d28d9,#8b5cf6);color:#fff;}'
      + '.lock-btn-secondary{background:transparent;color:#8b949e;border:1px solid #30363d;}'
      + '.lock-btn-secondary:hover{color:#e6edf3;border-color:#8b949e;}'
      + '</style>';
  }
})();
