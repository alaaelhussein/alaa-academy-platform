// Formation Web — shared.js
// htmlEscape, reveal animations, copy buttons


// Vérification de l'accès au module (règle 80/100 QCM)
(function () {
  var s = document.createElement('script');
  s.src = '../../js/course-lock.js';
  document.head.appendChild(s);
})();
// ── XSS protection ──────────────────────────────────────────────────────────
window.htmlEscape = function htmlEscape(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#39;');
};

// ── Reveal on scroll (IntersectionObserver) ──────────────────────────────────
(function initReveal() {
  function showAll() {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  // Afficher immédiatement les éléments déjà dans le viewport
  function showInViewport() {
    const vh = window.innerHeight;
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < vh + 60 && r.bottom > 0) el.classList.add('visible');
    });
  }

  // Fallback : si IntersectionObserver indisponible, tout afficher
  if (!('IntersectionObserver' in window)) {
    document.readyState === 'loading'
      ? document.addEventListener('DOMContentLoaded', showAll)
      : showAll();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const parent = el.parentElement;
      if (parent && (parent.classList.contains('modules-grid') || parent.classList.contains('stats-row'))) {
        const siblings = Array.from(parent.querySelectorAll('.reveal'));
        const i = siblings.indexOf(el);
        el.style.transitionDelay = (i * 60) + 'ms';
      }
      el.classList.add('visible');
      observer.unobserve(el);
    });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });

  function observe() {
    showInViewport();  // synchrone : visible dès le chargement
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observe);
  } else {
    observe();
  }
})();

// ── Copy buttons sur les <pre> ───────────────────────────────────────────────
(function initCopyButtons() {
  function addCopyBtn(pre) {
    if (pre.querySelector('.copy-btn')) return;
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copier';
    btn.setAttribute('aria-label', 'Copier le code');
    btn.addEventListener('click', () => {
      const code = pre.querySelector('code');
      const text = code ? code.innerText : pre.innerText;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = '✓ Copié';
        setTimeout(() => { btn.textContent = 'Copier'; }, 2000);
      }).catch(() => {
        btn.textContent = 'Erreur';
        setTimeout(() => { btn.textContent = 'Copier'; }, 2000);
      });
    });
    pre.style.position = 'relative';
    pre.appendChild(btn);
  }

  function init() {
    document.querySelectorAll('pre').forEach(addCopyBtn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// ── Sidebar active link (scroll spy) ────────────────────────────────────────
(function initScrollSpy() {
  function init() {
    const links = document.querySelectorAll('.sidebar-link[href^="#"]');
    if (!links.length) return;

    const sections = Array.from(links).map(l => {
      const id = l.getAttribute('href').slice(1);
      return { link: l, el: document.getElementById(id) };
    }).filter(s => s.el);

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
      });
    }, { rootMargin: '-60px 0px -70% 0px', threshold: 0 });

    sections.forEach(s => obs.observe(s.el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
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
