// N06 — Middleware Express — Exercices
// Validations et solutions pour les 10 exercices

// ── Helpers ──────────────────────────────────────────────────
function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderResults(id, results) {
  const el = document.getElementById('result-' + id);
  if (!el) return;
  const allOk = results.every(r => r.ok);
  el.className = 'output-area show' + (allOk ? '' : ' error');
  el.innerHTML = results.map(r =>
    `<div style="margin:2px 0">${r.ok ? '✅' : '❌'} ${esc(r.label)}</div>`
  ).join('') + (allOk
    ? '<div style="margin-top:6px;color:#68a063;font-weight:700">✓ Exercice validé !</div>'
    : '<div style="margin-top:6px;color:#e06c75">Corrigez les points indiqués.</div>'
  );
}

// ══════════════════════════════════════════════════════════════
// EX 1 — Middleware logger
// ══════════════════════════════════════════════════════════════
const validations1 = (code) => {
  code = code.trim();
  return [
    { label: 'Déclare une fonction logger',         ok: /function\s+logger|const\s+logger\s*=/.test(code) },
    { label: 'Trois paramètres (req, res, next)',   ok: /\(.*req.*,\s*res.*,\s*next.*\)/.test(code) },
    { label: 'Appelle next()',                      ok: /next\(\)/.test(code) },
    { label: 'Utilise console.log',                 ok: /console\.log/.test(code) },
    { label: 'Affiche la méthode (req.method)',     ok: /req\.method/.test(code) },
    { label: 'Affiche le chemin (req.path ou req.url)', ok: /req\.(path|url)/.test(code) },
  ];
};

const solutions1 = `function logger(req, res, next) {
  console.log(\`[\${req.method}] \${req.path}\`);
  next();
}

// Usage :
// app.use(logger);`;

// ══════════════════════════════════════════════════════════════
// EX 2 — Middleware auth (Bearer token)
// ══════════════════════════════════════════════════════════════
const validations2 = (code) => {
  code = code.trim();
  return [
    { label: 'Déclare une fonction auth',                   ok: /function\s+auth|const\s+auth\s*=/.test(code) },
    { label: 'Lit req.headers.authorization',               ok: /req\.headers\.authorization/.test(code) },
    { label: 'Retourne un statut 401 si absent/invalide',   ok: /\.status\(401\)/.test(code) },
    { label: 'Appelle next() si le token est valide',       ok: /next\(\)/.test(code) },
  ];
};

const solutions2 = `function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token || token !== 'Bearer secret123') {
    return res.status(401).json({ error: 'Non autorisé' });
  }
  next();
}

// Usage :
// app.use(auth);`;

// ══════════════════════════════════════════════════════════════
// EX 3 — Middleware validateBody
// ══════════════════════════════════════════════════════════════
const validations3 = (code) => {
  code = code.trim();
  return [
    { label: 'Déclare une fonction validateBody',         ok: /function\s+validateBody|const\s+validateBody\s*=/.test(code) },
    { label: 'Vérifie req.body.name',                     ok: /req\.body\.name/.test(code) },
    { label: 'Retourne un statut 400 si manquant',        ok: /\.status\(400\)/.test(code) },
    { label: 'Appelle next() si valide',                  ok: /next\(\)/.test(code) },
  ];
};

const solutions3 = `function validateBody(req, res, next) {
  if (!req.body || !req.body.name) {
    return res.status(400).json({ error: 'Le champ "name" est requis' });
  }
  next();
}

// Usage :
// app.post('/users', validateBody, (req, res) => { ... });`;

// ══════════════════════════════════════════════════════════════
// EX 4 — Middleware notFound (404)
// ══════════════════════════════════════════════════════════════
const validations4 = (code) => {
  code = code.trim();
  return [
    { label: 'Déclare une fonction notFound',          ok: /function\s+notFound|const\s+notFound\s*=/.test(code) },
    { label: 'Retourne un statut 404',                 ok: /\.status\(404\)/.test(code) },
    { label: 'Envoie une réponse (json ou send)',      ok: /res\.(json|send)\(/.test(code) },
    { label: 'Utilise req.path dans le message',       ok: /req\.(path|url|originalUrl)/.test(code) },
  ];
};

const solutions4 = `function notFound(req, res) {
  res.status(404).json({
    error: 'Route introuvable',
    path: req.path,
    method: req.method,
  });
}

// Usage (TOUJOURS après toutes les routes) :
// app.use(notFound);`;

// ══════════════════════════════════════════════════════════════
// EX 5 — Middleware errorHandler (4 params)
// ══════════════════════════════════════════════════════════════
const validations5 = (code) => {
  code = code.trim();
  return [
    { label: 'Déclare une fonction errorHandler',         ok: /function\s+errorHandler|const\s+errorHandler\s*=/.test(code) },
    { label: 'Exactement 4 paramètres (err, req, res, next)', ok: /\(\s*err\s*,\s*req\s*,\s*res\s*,\s*next\s*\)/.test(code) },
    { label: 'Utilise err.message ou err.stack',          ok: /err\.(message|stack)/.test(code) },
    { label: 'Retourne un statut 500 (ou err.status)',    ok: /status\(.*500|status\(.*err\.status/.test(code) },
    { label: 'Envoie une réponse JSON',                   ok: /res\.json\(/.test(code) },
  ];
};

const solutions5 = `function errorHandler(err, req, res, next) {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: 'Erreur serveur',
    message: err.message,
  });
}

// Usage (DERNIER middleware, après 404) :
// app.use(errorHandler);`;

// ══════════════════════════════════════════════════════════════
// EX 6 — Middleware corsHeaders
// ══════════════════════════════════════════════════════════════
const validations6 = (code) => {
  code = code.trim();
  return [
    { label: 'Déclare une fonction corsHeaders',            ok: /function\s+corsHeaders|const\s+corsHeaders\s*=/.test(code) },
    { label: "Définit Access-Control-Allow-Origin: *",      ok: /Access-Control-Allow-Origin/.test(code) },
    { label: 'Utilise res.setHeader ou res.set',            ok: /res\.(setHeader|set)\(/.test(code) },
    { label: 'Appelle next()',                               ok: /next\(\)/.test(code) },
  ];
};

const solutions6 = `function corsHeaders(req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Pré-vol OPTIONS
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  next();
}

// Usage :
// app.use(corsHeaders);`;

// ══════════════════════════════════════════════════════════════
// EX 7 — Middleware timer (X-Response-Time)
// ══════════════════════════════════════════════════════════════
const validations7 = (code) => {
  code = code.trim();
  return [
    { label: 'Déclare une fonction timer',              ok: /function\s+timer|const\s+timer\s*=/.test(code) },
    { label: 'Enregistre le départ avec Date.now()',    ok: /Date\.now\(\)/.test(code) },
    { label: "Utilise l'événement 'finish' sur res",    ok: /res\.on\(['"](finish|close)/.test(code) },
    { label: 'Définit le header X-Response-Time',       ok: /X-Response-Time/.test(code) },
    { label: 'Appelle next()',                           ok: /next\(\)/.test(code) },
  ];
};

const solutions7 = `function timer(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    res.setHeader('X-Response-Time', ms + 'ms');
    console.log(\`\${req.method} \${req.path} — \${ms}ms\`);
  });
  next();
}

// Usage :
// app.use(timer);`;

// ══════════════════════════════════════════════════════════════
// EX 8 — Middleware sanitize (trim string fields)
// ══════════════════════════════════════════════════════════════
const validations8 = (code) => {
  code = code.trim();
  return [
    { label: 'Déclare une fonction sanitize',         ok: /function\s+sanitize|const\s+sanitize\s*=/.test(code) },
    { label: 'Parcourt les clés de req.body',         ok: /Object\.(keys|entries)\(req\.body\)|for.*req\.body/.test(code) },
    { label: 'Appelle .trim() sur les strings',       ok: /\.trim\(\)/.test(code) },
    { label: 'Vérifie le type string',                ok: /typeof.*string|=== ?['"]string['"]/.test(code) },
    { label: 'Appelle next()',                         ok: /next\(\)/.test(code) },
  ];
};

const solutions8 = `function sanitize(req, res, next) {
  if (req.body && typeof req.body === 'object') {
    Object.keys(req.body).forEach(key => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = req.body[key].trim();
      }
    });
  }
  next();
}

// Usage :
// app.use(express.json());
// app.use(sanitize);  // APRÈS express.json()`;

// ══════════════════════════════════════════════════════════════
// EX 9 — Middleware rate limiter (Map par IP)
// ══════════════════════════════════════════════════════════════
const validations9 = (code) => {
  code = code.trim();
  return [
    { label: 'Utilise un Map pour stocker les compteurs', ok: /new Map\(\)/.test(code) },
    { label: 'Lit l\'IP depuis req.ip ou req.socket',     ok: /req\.(ip|socket\.remoteAddress|connection\.remoteAddress)/.test(code) },
    { label: 'Incrémente le compteur',                    ok: /\+\+|get\(.*\)\s*\+\s*1|\+= ?1/.test(code) },
    { label: 'Retourne 429 si la limite est dépassée',    ok: /\.status\(429\)/.test(code) },
    { label: 'Appelle next() sous la limite',             ok: /next\(\)/.test(code) },
  ];
};

const solutions9 = `// Compteur de requêtes par IP
const compteurs = new Map();
const LIMITE    = 100; // requêtes max
const FENETRE   = 60 * 1000; // 1 minute en ms

function rateLimiter(req, res, next) {
  const ip  = req.ip || req.socket.remoteAddress;
  const now = Date.now();

  if (!compteurs.has(ip)) {
    compteurs.set(ip, { count: 0, debut: now });
  }

  const info = compteurs.get(ip);

  // Réinitialise la fenêtre si expirée
  if (now - info.debut > FENETRE) {
    info.count = 0;
    info.debut = now;
  }

  info.count++;

  if (info.count > LIMITE) {
    return res.status(429).json({
      error: 'Trop de requêtes',
      retryAfter: Math.ceil((info.debut + FENETRE - now) / 1000) + 's',
    });
  }

  next();
}

// Usage :
// app.use(rateLimiter);`;

// ══════════════════════════════════════════════════════════════
// EX 10 — Câblage complet : app.use(logger), app.use(auth)
// ══════════════════════════════════════════════════════════════
const validations10 = (code) => {
  code = code.trim();
  return [
    { label: 'Importe express',                              ok: /require\(['"]express['"]\)/.test(code) },
    { label: 'Déclare ou importe logger',                    ok: /function\s+logger|const\s+logger/.test(code) },
    { label: 'Déclare ou importe auth',                      ok: /function\s+auth|const\s+auth/.test(code) },
    { label: 'Enregistre app.use(logger) EN PREMIER',        ok: /app\.use\(.*logger/.test(code) },
    { label: 'Enregistre app.use(auth) APRÈS logger',        ok: /app\.use\(.*logger[\s\S]+app\.use\(.*auth/.test(code) },
    { label: 'Définit au moins une route',                   ok: /app\.(get|post|put|delete)\(/.test(code) },
    { label: 'Appelle app.listen()',                         ok: /app\.listen\(/.test(code) },
  ];
};

const solutions10 = `const express = require('express');
const app     = express();

// ── Middleware 1 : logger ──────────────
function logger(req, res, next) {
  console.log(\`[\${req.method}] \${req.path}\`);
  next();
}

// ── Middleware 2 : auth ────────────────
function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token || token !== 'Bearer secret123') {
    return res.status(401).json({ error: 'Non autorisé' });
  }
  next();
}

// ── Ordre : LOGGER avant AUTH ──────────
// L'ordre d'app.use() détermine l'ordre d'exécution !
app.use(express.json());
app.use(logger);   // ← log toutes les requêtes
app.use(auth);     // ← bloque les non-authentifiés

// ── Route protégée par les 2 middleware ─
app.get('/data', (req, res) => {
  res.json({ secret: 'données protégées' });
});

// ── 404 ────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable' });
});

app.listen(3006, () => console.log('http://localhost:3006'));

// Test :
// curl http://localhost:3006/data                          → 401
// curl -H "Authorization: Bearer secret123" localhost:3006/data → 200`;

// ══════════════════════════════════════════════════════════════
// Fonctions UI
// ══════════════════════════════════════════════════════════════
window.valider = function(n) {
  const code = (document.getElementById('code-' + n) || {}).value;
  if (code === undefined) return;
  if (!code.trim()) {
    const el = document.getElementById('result-' + n);
    if (el) { el.className = 'output-area show error'; el.textContent = '❌ Écrivez du code avant de valider !'; }
    return;
  }
  const validationsFn = [null, validations1, validations2, validations3, validations4, validations5,
                               validations6, validations7, validations8, validations9, validations10][n];
  if (!validationsFn) return;
  renderResults(n, validationsFn(code));
};

window.solution = function(n) {
  const solutions = [null, solutions1, solutions2, solutions3, solutions4, solutions5,
                           solutions6, solutions7, solutions8, solutions9, solutions10];
  const el = document.getElementById('code-' + n);
  if (el && solutions[n] !== undefined) {
    el.value = solutions[n];
    const out = document.getElementById('result-' + n);
    if (out) { out.className = 'output-area show'; out.textContent = '💡 Solution affichée — comprenez chaque ligne !'; }
  }
};

window.telecharger = function() {
  const allSolutions = [solutions1, solutions2, solutions3, solutions4, solutions5,
                        solutions6, solutions7, solutions8, solutions9, solutions10];
  const labels = [
    'EX1 — Logger middleware',
    'EX2 — Auth middleware (Bearer token)',
    'EX3 — validateBody middleware',
    'EX4 — notFound middleware (404)',
    'EX5 — errorHandler middleware (4 params)',
    'EX6 — corsHeaders middleware',
    'EX7 — timer middleware (X-Response-Time)',
    'EX8 — sanitize middleware (trim)',
    'EX9 — rateLimiter middleware',
    'EX10 — Câblage complet app.use(logger) + app.use(auth)',
  ];
  const content = allSolutions.map((sol, i) =>
    `// ${'═'.repeat(60)}\n// ${labels[i]}\n// ${'═'.repeat(60)}\n${sol}\n`
  ).join('\n\n');
  const header = `// N06 — Middleware Express — Solutions complètes\n// Formation Node.js\n${'='.repeat(62)}\n\n`;
  const blob = new Blob([header + content], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'n06-middleware-solutions.js';
  a.click();
  URL.revokeObjectURL(a.href);
};

// Exports window (accessibles depuis exercices.html)
window.validations1  = validations1;
window.validations2  = validations2;
window.validations3  = validations3;
window.validations4  = validations4;
window.validations5  = validations5;
window.validations6  = validations6;
window.validations7  = validations7;
window.validations8  = validations8;
window.validations9  = validations9;
window.validations10 = validations10;
window.solutions1    = solutions1;
window.solutions2    = solutions2;
window.solutions3    = solutions3;
window.solutions4    = solutions4;
window.solutions5    = solutions5;
window.solutions6    = solutions6;
window.solutions7    = solutions7;
window.solutions8    = solutions8;
window.solutions9    = solutions9;
window.solutions10   = solutions10;
