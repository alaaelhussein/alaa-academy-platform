/* ═══════════════════════════════════════════════════
   Formation Outils Dev — Animations & Interactions partagées
   ═══════════════════════════════════════════════════ */

// Vérification de l'accès au module (règle 80/100 QCM)
(function () {
  const s = document.createElement('script');
  s.src = '../../js/course-lock.js';
  document.head.appendChild(s);
})();

/**
 * Échappe les caractères HTML spéciaux pour prévenir les injections XSS.
 * À utiliser systématiquement avant d'insérer des données utilisateur dans innerHTML.
 * @param {*} str
 * @returns {string}
 */
window.htmlEscape = function htmlEscape(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

(function () {
  'use strict';

  /* ── Reveal au scroll ─────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach((el, i) => {
      /* Stagger automatique pour les éléments dans un même parent grid */
      const parent = el.parentElement;
      if (parent && (parent.classList.contains('modules-grid') || parent.classList.contains('grid'))) {
        const siblings = Array.from(parent.querySelectorAll('.reveal'));
        const idx = siblings.indexOf(el);
        el.style.transitionDelay = `${idx * 0.07}s`;
      }
      io.observe(el);
    });
  } else {
    /* Pas de support IntersectionObserver → tout visible */
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ── Bouton copier le code ────────────────────────── */
  document.querySelectorAll('pre').forEach((pre) => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.setAttribute('aria-label', 'Copier le code');
    btn.setAttribute('title', 'Copier');
    btn.textContent = '⎘';

    btn.addEventListener('click', () => {
      const text = pre.querySelector('code')?.innerText ?? pre.innerText;
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = '✓';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = '⎘';
          btn.classList.remove('copied');
        }, 1600);
      });
    });

    pre.appendChild(btn);
  });

  /* ── Scroll actif sur sidebar nav ────────────────── */
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  if (sections.length > 0 && navLinks.length > 0) {
    const sio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove('active'));
            const a = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
            if (a) a.classList.add('active');
          }
        });
      },
      { rootMargin: '-15% 0px -75% 0px' }
    );
    sections.forEach((s) => sio.observe(s));

    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href.startsWith('#')) return;
        e.preventDefault();
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

})();

/* ── Bouton accueil ──────────────────────────────────── */
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const parts = window.location.pathname.split('/').filter(function(p) {
    return p && !/\.(html|htm)$/i.test(p);
  });
  const depth = parts.length;
  const rootHref = depth > 0 ? '../'.repeat(depth) + 'index.html' : './index.html';
  const btn = document.createElement('a');
  btn.href = rootHref;
  btn.className = 'site-home-btn';
  btn.title = 'Accueil';
  btn.setAttribute('aria-label', "Retour à l'accueil");
  btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>';
  header.insertBefore(btn, header.firstChild);
  header.querySelectorAll('.back-link').forEach(function(el) { el.remove(); });
})();
