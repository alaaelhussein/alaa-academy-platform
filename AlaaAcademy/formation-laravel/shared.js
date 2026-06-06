/* ═══════════════════════════════════════════════════
   Formation Laravel Backend — Animations & Interactions
   ═══════════════════════════════════════════════════ */

// Vérification de l'accès au module (règle 80/100 QCM)
(function () {
  var s = document.createElement('script');
  s.src = '../../js/course-lock.js';
  document.head.appendChild(s);
})();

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
  var revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach(function(el) {
      var parent = el.parentElement;
      if (parent && (parent.classList.contains('modules-grid') || parent.classList.contains('grid'))) {
        var siblings = Array.prototype.slice.call(parent.querySelectorAll('.reveal'));
        var idx = siblings.indexOf(el);
        el.style.transitionDelay = (idx * 0.07) + 's';
      }
      io.observe(el);
    });
  } else {
    revealEls.forEach(function(el) { el.classList.add('visible'); });
  }

  /* ── Bouton copier le code ────────────────────────── */
  document.querySelectorAll('pre').forEach(function(pre) {
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.setAttribute('aria-label', 'Copier le code');
    btn.setAttribute('title', 'Copier');
    btn.textContent = '⎘';

    btn.addEventListener('click', function() {
      var codeEl = pre.querySelector('code');
      var text = codeEl ? codeEl.innerText : pre.innerText;
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function() {
        btn.textContent = '✓';
        btn.classList.add('copied');
        setTimeout(function() {
          btn.textContent = '⎘';
          btn.classList.remove('copied');
        }, 1600);
      });
    });

    pre.appendChild(btn);
  });

  /* ── Scroll actif sur sidebar nav ────────────────── */
  var sections = document.querySelectorAll('.section[id]');
  var navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  if (sections.length > 0 && navLinks.length > 0) {
    var sio = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function(l) { l.classList.remove('active'); });
            var a = document.querySelector('.nav-link[href="#' + entry.target.id + '"]');
            if (a) a.classList.add('active');
          }
        });
      },
      { rootMargin: '-15% 0px -75% 0px' }
    );
    sections.forEach(function(s) { sio.observe(s); });

    navLinks.forEach(function(link) {
      link.addEventListener('click', function(e) {
        var href = link.getAttribute('href');
        if (!href || href.charAt(0) !== '#') return;
        e.preventDefault();
        var target = document.getElementById(href.slice(1));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

})();

/* ── Bouton accueil ──────────────────────────────────── */
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var parts = window.location.pathname.split('/').filter(function(p) {
    return p && !/\.(html|htm)$/i.test(p);
  });
  var depth = parts.length;
  var rootHref = depth > 0 ? '../'.repeat(depth) + 'index.html' : './index.html';
  var btn = document.createElement('a');
  btn.href = rootHref;
  btn.className = 'site-home-btn';
  btn.title = 'Accueil';
  btn.setAttribute('aria-label', "Retour à l'accueil");
  btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>';
  header.insertBefore(btn, header.firstChild);
  header.querySelectorAll('.back-link').forEach(function(el) { el.remove(); });
})();
