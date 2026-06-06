/* Formation Tests & Qualité — shared.js */

// Reveal on scroll

// Vérification de l'accès au module (règle 80/100 QCM)
(function () {
  var s = document.createElement('script');
  s.src = '../../js/course-lock.js';
  document.head.appendChild(s);
})();
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Copy code buttons
document.querySelectorAll('.code-block').forEach(block => {
  const btn = document.createElement('button');
  btn.textContent = 'Copier';
  btn.style.cssText = 'position:absolute;top:8px;right:8px;font-size:.7rem;padding:3px 10px;border-radius:5px;border:1px solid rgba(110,159,24,.3);background:rgba(110,159,24,.1);color:#a3e635;cursor:pointer;';
  btn.onclick = () => {
    navigator.clipboard.writeText(block.innerText.replace(/^Copier\n?/, '')).then(() => {
      btn.textContent = '✓ Copié'; setTimeout(() => btn.textContent = 'Copier', 1800);
    });
  };
  block.style.position = 'relative';
  block.appendChild(btn);
});

// Progress tracking
const LS_KEY = 'formation-tests-progress';
function markDone(id) {
  const done = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
  if (!done.includes(id)) { done.push(id); localStorage.setItem(LS_KEY, JSON.stringify(done)); }
}

// Home FAB
const fab = document.createElement('a');
fab.href = '../index.html';
fab.title = 'Accueil';
fab.style.cssText = 'position:fixed;bottom:24px;right:24px;width:44px;height:44px;border-radius:50%;background:rgba(110,159,24,.18);border:1px solid rgba(110,159,24,.35);color:#a3e635;display:flex;align-items:center;justify-content:center;font-size:1.1rem;z-index:200;transition:all .2s;text-decoration:none;';
fab.textContent = '⌂';
fab.onmouseenter = () => fab.style.background = 'rgba(110,159,24,.35)';
fab.onmouseleave = () => fab.style.background = 'rgba(110,159,24,.18)';
document.body.appendChild(fab);
