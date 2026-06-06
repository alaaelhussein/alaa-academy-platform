/* shared.js — Formation Backend & BDD */
'use strict';


// Vérification de l'accès au module (règle 80/100 QCM)
(function () {
  var s = document.createElement('script');
  s.src = '../../js/course-lock.js';
  document.head.appendChild(s);
})();
/* ── htmlEscape (inline aussi dans quiz.html) ── */
window.htmlEscape = function(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

/* ── Reveal on scroll ── */
(function() {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  els.forEach(function(el) { io.observe(el); });
})();

/* ── Copy buttons ── */
(function() {
  document.querySelectorAll('pre').forEach(function(pre) {
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copier';
    pre.style.position = 'relative';
    pre.appendChild(btn);
    btn.addEventListener('click', function() {
      var code = pre.querySelector('code');
      var text = code ? code.innerText : pre.innerText.replace('Copier', '').trim();
      navigator.clipboard.writeText(text).then(function() {
        btn.textContent = '✓ Copié';
        btn.classList.add('copied');
        setTimeout(function() { btn.textContent = 'Copier'; btn.classList.remove('copied'); }, 2000);
      });
    });
  });
})();

/* ── Active nav link (sidebar) ── */
(function() {
  var links = document.querySelectorAll('.nav-link');
  if (!links.length) return;
  var sections = [];
  links.forEach(function(l) {
    var id = l.getAttribute('href');
    if (id && id.startsWith('#')) {
      var el = document.getElementById(id.slice(1));
      if (el) sections.push({ el: el, link: l });
    }
  });
  if (!sections.length) return;
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        links.forEach(function(l) { l.classList.remove('active'); });
        var found = sections.find(function(s) { return s.el === e.target; });
        if (found) found.link.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  sections.forEach(function(s) { io.observe(s.el); });
})();

/* ── Dynamic home button depth ── */
(function() {
  var depth = window.location.pathname.split('/').filter(Boolean).length;
  var base = window.location.pathname.includes('formation-bdd') ? '' : '';
  var parts = window.location.pathname.split('/');
  var bddIdx = parts.indexOf('formation-bdd');
  if (bddIdx === -1) return;
  var stepsBack = parts.length - bddIdx - 2;
  if (stepsBack < 0) stepsBack = 0;
  var prefix = stepsBack > 0 ? Array(stepsBack + 1).join('../') : './';
  var homeLinks = document.querySelectorAll('a[data-home]');
  homeLinks.forEach(function(a) { a.href = prefix + 'index.html'; });
})();

/* ── Quiz progress bar on index ── */
(function() {
  var STORAGE_PREFIX = 'bdd-quiz-result-';
  var modules = ['BD01','BD02','BD03','BD04','BD05','BD06','BD07','BD08','BD09','BD10'];
  var validated = modules.filter(function(m) {
    try { var r = JSON.parse(localStorage.getItem(STORAGE_PREFIX + m)); return r && r.passed; }
    catch(e) { return false; }
  }).length;
  var bar = document.getElementById('progress-bar-fill');
  var label = document.getElementById('progress-label');
  if (bar) bar.style.width = (validated / modules.length * 100) + '%';
  if (label) label.textContent = validated + ' / ' + modules.length + ' modules validés';
})();
