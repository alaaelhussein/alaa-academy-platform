/* Formation TypeScript — JS Partagé */

/* ── Reveal on scroll ── */

// Vérification de l'accès au module (règle 80/100 QCM)
(function () {
  var s = document.createElement('script');
  s.src = '../../js/course-lock.js';
  document.head.appendChild(s);
})();
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }),
    { threshold: 0.08 }
  );
  els.forEach(el => io.observe(el));
})();

/* ── Copy-code buttons ── */
(function () {
  document.querySelectorAll('.code-block').forEach(block => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = '⎘';
    btn.title = 'Copier';
    Object.assign(btn.style, {
      position:'absolute', top:'0.55rem', right:'0.6rem',
      background:'rgba(49,120,198,0.12)', border:'1px solid rgba(49,120,198,0.25)',
      borderRadius:'5px', color:'#60a5fa', fontSize:'0.78rem',
      padding:'0.15rem 0.45rem', cursor:'pointer'
    });
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(block.innerText);
      btn.textContent = '✓'; setTimeout(() => (btn.textContent = '⎘'), 1400);
    });
    block.appendChild(btn);
  });
})();

/* ── Sidebar scroll tracking ── */
(function () {
  const links = document.querySelectorAll('.sidebar-link');
  if (!links.length) return;
  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      const id = e.target.id;
      const link = document.querySelector(`.sidebar-link[href="#${id}"]`);
      if (link) link.classList.toggle('active', e.isIntersecting);
    }),
    { threshold: 0.3 }
  );
  document.querySelectorAll('h2[id], h3[id]').forEach(h => io.observe(h));
})();

/* ── Home button ── */
(function () {
  const footer = document.querySelector('.site-footer');
  if (!footer) return;
  if (!document.querySelector('.home-fab')) {
    const fab = document.createElement('a');
    fab.className = 'home-fab';
    fab.href = '../index.html';
    fab.textContent = '⌂';
    fab.title = 'Accueil TypeScript';
    Object.assign(fab.style, {
      position:'fixed', bottom:'1.5rem', right:'1.5rem',
      width:'42px', height:'42px',
      background:'rgba(49,120,198,0.15)', border:'1px solid rgba(49,120,198,0.30)',
      borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
      fontSize:'1.1rem', color:'#60a5fa', zIndex:'50',
      transition:'background 0.2s', textDecoration:'none'
    });
    fab.addEventListener('mouseenter', () => fab.style.background = 'rgba(49,120,198,0.28)');
    fab.addEventListener('mouseleave', () => fab.style.background = 'rgba(49,120,198,0.15)');
    document.body.appendChild(fab);
  }
})();
