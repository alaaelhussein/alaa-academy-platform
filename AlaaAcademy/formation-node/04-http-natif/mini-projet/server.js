const http = require('http');
const port = 3000;

// Base de données en mémoire
let todos = [
  { id: 1, text: 'Apprendre Node.js', done: false },
  { id: 2, text: 'Créer une API REST', done: false },
];
let nextId = 3;

function jsonResponse(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch (e) { reject(new Error('JSON invalide')); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') { jsonResponse(res, 204, {}); return; }

  // GET /todos
  if (req.method === 'GET' && req.url === '/todos') {
    return jsonResponse(res, 200, { success: true, count: todos.length, data: todos });
  }

  // GET /todos/:id
  const matchGet = req.url.match(/^\/todos\/(\d+)$/);
  if (req.method === 'GET' && matchGet) {
    const todo = todos.find(t => t.id === parseInt(matchGet[1]));
    return todo
      ? jsonResponse(res, 200, { success: true, data: todo })
      : jsonResponse(res, 404, { success: false, error: 'Todo introuvable' });
  }

  // POST /todos
  if (req.method === 'POST' && req.url === '/todos') {
    try {
      const body = await readBody(req);
      if (!body.text) return jsonResponse(res, 400, { success: false, error: 'Le champ "text" est requis' });
      const todo = { id: nextId++, text: body.text, done: false };
      todos.push(todo);
      return jsonResponse(res, 201, { success: true, data: todo });
    } catch (e) { return jsonResponse(res, 400, { success: false, error: e.message }); }
  }

  // DELETE /todos/:id
  const matchDel = req.url.match(/^\/todos\/(\d+)$/);
  if (req.method === 'DELETE' && matchDel) {
    const idx = todos.findIndex(t => t.id === parseInt(matchDel[1]));
    if (idx === -1) return jsonResponse(res, 404, { success: false, error: 'Todo introuvable' });
    todos.splice(idx, 1);
    return jsonResponse(res, 200, { success: true, message: 'Todo supprimé' });
  }

  jsonResponse(res, 404, { success: false, error: 'Route introuvable', url: req.url });
});

server.listen(port, () => {
  console.log(`\u{1F7E2} API To-Do sur http://localhost:${port}`);
  console.log('  GET    /todos       → Lister tous les todos');
  console.log('  GET    /todos/:id   → Obtenir un todo');
  console.log('  POST   /todos       → Créer un todo');
  console.log('  DELETE /todos/:id   → Supprimer un todo');
});
