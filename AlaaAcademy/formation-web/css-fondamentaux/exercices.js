// H02 — Exercices CSS : validation et solutions

function esc(s) {
  return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    const checks = [
      [/\*/,                            'Sélecteur universel * manquant'],
      [/box-sizing\s*:\s*border-box/,   'box-sizing: border-box manquant'],
      [/body\s*\{/,                     'Règle pour body manquante'],
      [/font-family/,                   'font-family manquant'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Reset CSS correct !';
  },
  2(code) {
    const checks = [
      [/\.card/,                        '.card manquant'],
      [/background/,                    'background manquant'],
      [/border-radius/,                 'border-radius manquant'],
      [/box-shadow/,                    'box-shadow manquant'],
      [/:hover/,                        'Pseudo-classe :hover manquante'],
      [/transition/,                    'transition manquante'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Carte stylisée avec hover !';
  },
  3(code) {
    const checks = [
      [/display\s*:\s*flex/,            'display: flex manquant'],
      [/justify-content/,               'justify-content manquant'],
      [/align-items/,                   'align-items manquant'],
      [/gap/,                           'gap manquant'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Navbar Flexbox complète !';
  },
  4(code) {
    const checks = [
      [/display\s*:\s*flex/,            'display: flex manquant'],
      [/flex-wrap\s*:\s*wrap/,          'flex-wrap: wrap manquant'],
      [/flex\s*:\s*1/,                  'flex: 1 manquant sur les items'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Layout Flexbox responsive !';
  },
  5(code) {
    const checks = [
      [/display\s*:\s*grid/,            'display: grid manquant'],
      [/grid-template-columns/,         'grid-template-columns manquant'],
      [/gap/,                           'gap manquant'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Grid de cartes correct !';
  },
  6(code) {
    const checks = [
      [/grid-template-areas/,           'grid-template-areas manquant'],
      [/grid-area/,                     'grid-area manquant sur les items'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Layout Grid avec template areas !';
  },
  7(code) {
    const checks = [
      [/--[\w-]+\s*:/,                   'Variable CSS --nom: valeur manquante'],
      [/var\(--/,                        'Utilisation var(--...) manquante'],
      [/:root\s*\{/,                     ':root { } manquant'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Variables CSS correctement définies et utilisées !';
  },
  8(code) {
    const checks = [
      [/@media/,                         '@media manquant'],
      [/min-width\s*:\s*\d+px/,          'breakpoint min-width manquant'],
      [/max-width\s*:\s*100%/,           'max-width: 100% manquant sur les images'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ CSS responsive avec media queries !';
  },
  9(code) {
    const checks = [
      [/position\s*:\s*(sticky|fixed)/,  'position sticky ou fixed manquant'],
      [/z-index/,                         'z-index manquant'],
      [/@keyframes/,                      '@keyframes manquant'],
      [/animation/,                       'animation manquante'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Position, z-index et animation corrects !';
  },
  10(code) {
    const checks = [
      [/display\s*:\s*grid/,             'display: grid manquant'],
      [/grid-template-areas/,            'grid-template-areas manquant'],
      [/@media/,                          '@media responsive manquant'],
      [/--[\w-]+\s*:/,                    'Variables CSS manquantes'],
      [/:hover/,                          ':hover manquant'],
    ];
    const errors = checks.filter(([re]) => !re.test(code)).map(([,m]) => m);
    return errors.length ? `❌ ${errors[0]}` : '✅ Page complète avec Grid, variables, responsive et hover !';
  },
};

function valider(num) {
  const code = document.getElementById('ed' + num).value;
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

const solutions = {
  1: `/* Reset CSS de base */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', system-ui, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #1e293b;
  background: #f8fafc;
}

img, video { max-width: 100%; height: auto; display: block; }
ul, ol { list-style: none; }
a { text-decoration: none; color: inherit; }
button { cursor: pointer; border: none; background: none; }`,

  2: `.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  border-color: #3b82f6;
}
.card h3 { font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem; }
.card p  { color: #64748b; font-size: 0.9rem; }`,

  3: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0 2rem;
  height: 60px;
  background: #1e293b;
  position: sticky;
  top: 0;
  z-index: 100;
}
.navbar .logo { font-weight: 700; color: white; font-size: 1.1rem; }
.navbar nav   { display: flex; gap: 1.5rem; align-items: center; }
.navbar nav a { color: #94a3b8; font-size: 0.9rem; transition: color 0.2s; }
.navbar nav a:hover { color: white; }`,

  4: `.cards-container {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 2rem;
}
.card {
  flex: 1 1 280px;
  background: white;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
/* Pied de carte toujours en bas */
.card-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.card-body { flex: 1; }`,

  5: `.grid-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.5rem;
  padding: 2rem;
}
.grid-item {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
  transition: box-shadow 0.2s;
}
.grid-item:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.12); }`,

  6: `.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: 60px 1fr 50px;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
  min-height: 100vh;
  gap: 0;
}
.page-header  { grid-area: header;  background: #1e293b; }
.page-sidebar { grid-area: sidebar; background: #f1f5f9; }
.page-main    { grid-area: main;    padding: 2rem; }
.page-footer  { grid-area: footer;  background: #1e293b; }`,

  7: `:root {
  --color-primary:   #3b82f6;
  --color-secondary: #64748b;
  --color-bg:        #f8fafc;
  --color-text:      #1e293b;
  --color-border:    #e2e8f0;
  --radius:          8px;
  --shadow:          0 2px 8px rgba(0,0,0,0.1);
  --transition:      0.2s ease;
  --space-sm:        0.5rem;
  --space-md:        1rem;
  --space-lg:        2rem;
}
.btn {
  background: var(--color-primary);
  color: white;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius);
  border: none;
  cursor: pointer;
  transition: opacity var(--transition);
}
.btn:hover { opacity: 0.85; }`,

  8: `/* Mobile first */
.container { padding: 1rem; }
.grid      { display: grid; gap: 1rem; }
.sidebar   { display: none; }
img        { max-width: 100%; height: auto; }

@media (min-width: 768px) {
  .container { padding: 2rem; max-width: 1100px; margin: 0 auto; }
  .grid      { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grid      { grid-template-columns: 250px 1fr; }
  .sidebar   { display: block; }
  .cards-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (prefers-color-scheme: dark) {
  :root { --color-bg: #0f172a; --color-text: #f1f5f9; }
}`,

  9: `/* En-tête sticky */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

/* Modal overlay */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Animation d'entrée */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
.animate-in {
  animation: fadeInUp 0.4s ease forwards;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
.loader {
  width: 40px; height: 40px;
  border: 3px solid #e2e8f0;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}`,

  10: `:root {
  --bg: #f8fafc; --text: #1e293b; --primary: #3b82f6;
  --border: #e2e8f0; --radius: 12px;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui; background: var(--bg); color: var(--text); }

.page {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 240px 1fr;
  grid-template-rows: 60px 1fr 50px;
  min-height: 100vh;
}
.header  { grid-area: header; background: white; display: flex; align-items: center; padding: 0 2rem; border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10; }
.sidebar { grid-area: sidebar; background: white; border-right: 1px solid var(--border); padding: 1rem; }
.main    { grid-area: main; padding: 2rem; }
.footer  { grid-area: footer; background: var(--text); color: white; display: flex; align-items: center; justify-content: center; }

.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.2rem; }
.card  { background: white; border: 1px solid var(--border); border-radius: var(--radius); padding: 1.2rem; transition: box-shadow 0.2s; }
.card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.12); }

@media (max-width: 768px) {
  .page { grid-template-areas: "header" "main" "footer"; grid-template-columns: 1fr; }
  .sidebar { display: none; }
}`
};

function solution(num) {
  const ed = document.getElementById('ed' + num);
  ed.value = solutions[num];
  show(num, '💡 Solution affichée !', true);
}
