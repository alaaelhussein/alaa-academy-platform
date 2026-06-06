// N01 — Mini-projet : Serveur HTTP Hello World
// Lancer avec : node server.js
// Puis ouvrir : http://localhost:3000

const http = require('http');
const port = process.env.PORT || 3000;

// Table de routage statique
const routes = {
  '/': {
    message: 'Bienvenue sur mon serveur Node.js !',
    description: 'Serveur HTTP construit avec le module natif http',
    status: 200
  },
  '/api/hello': {
    message: 'Hello World depuis Node.js !',
    status: 200
  }
};

const server = http.createServer((req, res) => {
  // En-têtes communs
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('X-Powered-By', 'Node.js/' + process.version);

  // Route dynamique : infos Node.js
  if (req.url === '/api/info') {
    res.writeHead(200);
    res.end(JSON.stringify({
      success: true,
      node: process.version,
      platform: process.platform,
      arch: process.arch,
      uptime: Math.floor(process.uptime()) + 's',
      memory: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + 'MB',
      pid: process.pid
    }, null, 2));
    return;
  }

  // Routes statiques
  const route = routes[req.url];
  if (route) {
    res.writeHead(route.status);
    res.end(JSON.stringify({ success: true, ...route }, null, 2));
    return;
  }

  // 404 — Route inconnue
  res.writeHead(404);
  res.end(JSON.stringify({
    success: false,
    error: 'Route introuvable',
    url: req.url,
    routesDisponibles: Object.keys(routes).concat(['/api/info'])
  }, null, 2));
});

server.listen(port, () => {
  console.log('');
  console.log('🟢 Serveur démarré sur http://localhost:' + port);
  console.log('');
  console.log('Routes disponibles :');
  console.log('  GET /           → Message de bienvenue');
  console.log('  GET /api/hello  → Hello World');
  console.log('  GET /api/info   → Infos Node.js (version, mémoire, uptime...)');
  console.log('');
  console.log('Appuyez sur Ctrl+C pour arrêter.');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error('❌ Port ' + port + ' déjà utilisé. Essayez : PORT=3001 node server.js');
  } else {
    console.error('❌ Erreur serveur :', err.message);
  }
  process.exit(1);
});
