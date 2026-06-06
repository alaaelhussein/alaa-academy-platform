// N04 — HTTP Natif — Exercices
// Validations et solutions pour les 10 exercices

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

// ── Validations ──────────────────────────────────────────
const validations = {
  1(code) {
    if (!code.includes('createServer')) return '❌ Utilisez http.createServer()';
    if (!code.includes('listen'))       return '❌ Démarrez le serveur avec .listen()';
    return '✅ Correct ! createServer() + listen() trouvés.';
  },
  2(code) {
    if (!code.includes('application/json')) return '❌ Manque le Content-Type: application/json';
    if (!code.includes('JSON.stringify'))   return '❌ Utilisez JSON.stringify() pour sérialiser';
    return '✅ Correct ! Réponse JSON avec bon Content-Type.';
  },
  3(code) {
    if (!code.includes('req.url'))    return '❌ Vérifiez req.url pour router';
    if (!code.includes('writeHead'))  return '❌ Utilisez res.writeHead() pour définir le status';
    return '✅ Correct ! Routing par req.url avec writeHead.';
  },
  4(code) {
    const hasData = code.includes("req.on('data'") || code.includes('req.on("data"');
    if (!hasData)                    return "❌ Écoutez l'événement 'data' avec req.on('data', ...)";
    if (!code.includes('end'))       return "❌ Écoutez aussi l'événement 'end' pour finir la lecture";
    return '✅ Correct ! Body lu en chunks avec req.on(data) + end.';
  },
  5(code) {
    if (!code.includes('Access-Control-Allow-Origin')) return '❌ Manque le header Access-Control-Allow-Origin';
    return '✅ Correct ! Headers CORS présents.';
  },
  6(code) {
    if (!code.includes('readFile'))  return '❌ Utilisez fs.readFile() pour lire le fichier';
    if (!code.includes('text/html')) return '❌ Manque le Content-Type: text/html';
    return '✅ Correct ! fs.readFile + Content-Type text/html.';
  },
  7(code) {
    if (!code.includes('404'))       return '❌ Gérez le status 404';
    if (!code.includes('writeHead')) return '❌ Utilisez res.writeHead() pour définir le status';
    return '✅ Correct ! Status codes 200, 404, 500 utilisés.';
  },
  8(code) {
    const hasParams = code.includes('URLSearchParams') || code.includes('url.searchParams') || code.includes('searchParams');
    if (!hasParams) return '❌ Utilisez URLSearchParams ou url.searchParams pour parser la query string';
    return '✅ Correct ! Query string parsée avec URLSearchParams.';
  },
  9(code) {
    if (!(code.includes('class') || code.includes('function'))) return '❌ Créez une classe ou fonction Router';
    if (!code.includes('routes'))    return '❌ Stockez les routes dans un tableau nommé "routes"';
    if (code.length < 150)           return '❌ Le code est trop court — un Router complet fait au moins 150 caractères';
    return '✅ Correct ! Classe Router avec routes[] implémentée.';
  },
  10(code) {
    if (!code.includes('GET'))       return '❌ Gérez au moins une route GET';
    if (!code.includes('POST'))      return '❌ Gérez au moins une route POST';
    if (!code.includes('404'))       return '❌ Gérez le cas 404 (route non trouvée)';
    if (code.length < 200)           return '❌ Code trop court — enrichissez votre serveur (min 200 chars)';
    return '✅ Excellent ! Serveur multi-routes complet avec GET, POST et 404.';
  },
};

// ── Solutions ────────────────────────────────────────────
const solutions = {
  1: `const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Hello Node.js !');
});

server.listen(3000, () => {
  console.log('Serveur démarré sur http://localhost:3000');
});`,

  2: `const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
  });

  const data = { success: true, data: 'Hello' };
  res.end(JSON.stringify(data));
}).listen(3000, () => {
  console.log('Serveur JSON sur http://localhost:3000');
});`,

  3: `const http = require('http');

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200);
    return res.end('Accueil');
  }

  if (req.method === 'GET' && req.url === '/ping') {
    res.writeHead(200);
    return res.end('pong');
  }

  res.writeHead(404);
  res.end('404 - Route non trouvée');
}).listen(3000);`,

  4: `const http = require('http');

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'POST' && req.url === '/echo') {
    let rawBody = '';

    req.on('data', (chunk) => {
      rawBody += chunk.toString();
    });

    req.on('end', () => {
      try {
        const body = JSON.parse(rawBody);
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, received: body }));
      } catch {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'JSON invalide' }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Route non trouvée' }));
}).listen(3000);`,

  5: `const http = require('http');

http.createServer((req, res) => {
  // Headers CORS sur toutes les réponses
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Preflight OPTIONS
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'CORS configuré !' }));
}).listen(3000);`,

  6: `const http = require('http');
const fs   = require('fs');
const path = require('path');

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    const filePath = path.join(__dirname, 'index.html');

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('Fichier non trouvé');
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('404 - Non trouvé');
}).listen(3000);`,

  7: `const http = require('http');

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/ok') {
    res.writeHead(200);
    return res.end(JSON.stringify({ status: 200, message: 'OK' }));
  }

  if (req.url === '/introuvable') {
    res.writeHead(404);
    return res.end(JSON.stringify({ status: 404, message: 'Non trouvé' }));
  }

  if (req.url === '/erreur') {
    res.writeHead(500);
    return res.end(JSON.stringify({ status: 500, message: 'Erreur interne' }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ status: 404, message: 'Route inconnue' }));
}).listen(3000);`,

  8: `const http = require('http');

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/search') {
    const q     = url.searchParams.get('q')     ?? '';
    const limit = url.searchParams.get('limit') ?? '10';

    res.writeHead(200);
    res.end(JSON.stringify({
      query: q,
      limit: parseInt(limit),
      results: \`Résultats pour "\${q}" (max \${limit})\`,
    }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Route non trouvée' }));
}).listen(3000);`,

  9: `const http = require('http');

class Router {
  constructor() {
    this.routes = [];
  }
  get(path, handler)    { this.routes.push({ method: 'GET',    path, handler }); }
  post(path, handler)   { this.routes.push({ method: 'POST',   path, handler }); }
  put(path, handler)    { this.routes.push({ method: 'PUT',    path, handler }); }
  delete(path, handler) { this.routes.push({ method: 'DELETE', path, handler }); }

  dispatch(req, res) {
    const url = new URL(req.url, 'http://localhost');
    for (const route of this.routes) {
      if (route.method !== req.method) continue;
      if (route.path instanceof RegExp) {
        const m = url.pathname.match(route.path);
        if (m) { req.params = m.groups ?? {}; return route.handler(req, res); }
      } else if (route.path === url.pathname) {
        return route.handler(req, res);
      }
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route non trouvée' }));
  }
}

const router = new Router();
router.get('/', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Accueil via Router !' }));
});
router.get('/about', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ page: 'À propos' }));
});

http.createServer((req, res) => router.dispatch(req, res)).listen(3000, () => {
  console.log('Router sur http://localhost:3000');
});`,

  10: `const http = require('http');

let items = [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }];
let nextId = 3;

function json(res, code, data) {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch (e) { reject(e); }
    });
  });
}

http.createServer(async (req, res) => {
  // GET /items
  if (req.method === 'GET' && req.url === '/items') {
    return json(res, 200, { success: true, data: items });
  }

  // POST /items
  if (req.method === 'POST' && req.url === '/items') {
    try {
      const body = await readBody(req);
      if (!body.name) return json(res, 400, { error: 'name requis' });
      const item = { id: nextId++, name: body.name };
      items.push(item);
      return json(res, 201, { success: true, data: item });
    } catch (e) {
      return json(res, 400, { error: e.message });
    }
  }

  // 404
  json(res, 404, { success: false, error: 'Route introuvable', url: req.url });
}).listen(3000, () => {
  console.log('API Items: GET /items | POST /items');
});`,
};

// ── Fonctions UI ─────────────────────────────────────────
function valider(num) {
  const code = document.getElementById('ed' + num).value.trim();
  if (!code) { show(num, '❌ Écrivez du code avant de valider !', false); return; }
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — comprenez chaque ligne !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'n04-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
