/**
 * API REST — Boutique en Ligne (Node.js + mysql2)
 * Formation MySQL — Projet Final
 *
 * Endpoints :
 *   GET    /api/produits          Liste paginée (?page=1&limit=10&cat=ID&q=search)
 *   GET    /api/produits/:id      Détail
 *   POST   /api/produits          Créer
 *   PUT    /api/produits/:id      Mettre à jour
 *   DELETE /api/produits/:id      Soft delete (actif=0)
 *   GET    /api/categories        Liste
 *   POST   /api/categories        Créer
 *   GET    /api/stats             KPIs globaux
 *
 * Installation : npm install mysql2
 * Lancer      : node app.js
 * Tester      : curl http://localhost:3000/api/produits
 */

const http  = require('http');
const url   = require('url');
const mysql = require('mysql2/promise');

// ---------------------------------------------------------------------------
// Pool de connexions
// ---------------------------------------------------------------------------
const pool = mysql.createPool({
  host     : '127.0.0.1',
  port     : 3306,
  database : 'formation_mysql',
  user     : 'root',
  password : '',
  charset  : 'utf8mb4',
  waitForConnections : true,
  connectionLimit    : 10,
  queueLimit         : 0,
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

function sendError(res, status, message) {
  send(res, status, { error: message });
}

async function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); }
      catch (e) { reject(new Error('Corps JSON invalide')); }
    });
    req.on('error', reject);
  });
}

function parseQuery(rawQuery) {
  const q = {};
  if (!rawQuery) return q;
  rawQuery.split('&').forEach(pair => {
    const [k, v] = pair.split('=');
    if (k) q[decodeURIComponent(k)] = decodeURIComponent(v || '');
  });
  return q;
}

// ---------------------------------------------------------------------------
// Routeur
// ---------------------------------------------------------------------------
const server = http.createServer(async (req, res) => {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  const parsed   = url.parse(req.url);
  const pathname = parsed.pathname.replace(/\/$/, '') || '/';
  const query    = parseQuery(parsed.query);
  const segments = pathname.split('/').filter(Boolean); // ['api', 'produits', '5']
  const resource = segments[1] || '';
  const id       = segments[2] ? parseInt(segments[2], 10) : null;
  const method   = req.method;

  try {
    // Produits
    if (resource === 'produits' && method === 'GET'    && id === null)  return await getProduits(req, res, query);
    if (resource === 'produits' && method === 'GET'    && id !== null)  return await getProduit(req, res, id);
    if (resource === 'produits' && method === 'POST')                   return await postProduit(req, res);
    if (resource === 'produits' && method === 'PUT'    && id !== null)  return await putProduit(req, res, id);
    if (resource === 'produits' && method === 'DELETE' && id !== null)  return await deleteProduit(req, res, id);
    // Catégories
    if (resource === 'categories' && method === 'GET')                  return await getCategories(req, res);
    if (resource === 'categories' && method === 'POST')                 return await postCategorie(req, res);
    // Stats
    if (resource === 'stats' && method === 'GET')                       return await getStats(req, res);

    sendError(res, 404, 'Route introuvable');
  } catch (err) {
    console.error(err);
    sendError(res, 500, err.message || 'Erreur serveur');
  }
});

// ===========================================================================
// HANDLERS — Produits
// ===========================================================================

async function getProduits(req, res, query) {
  const page   = Math.max(1, parseInt(query.page  || '1', 10));
  const limit  = Math.min(50, Math.max(1, parseInt(query.limit || '10', 10)));
  const cat    = query.cat  ? parseInt(query.cat, 10) : null;
  const search = (query.q   || '').trim();
  const offset = (page - 1) * limit;

  const whereClauses = ['p.actif = 1'];
  const params       = [];

  if (cat) {
    whereClauses.push('p.categorie_id = ?');
    params.push(cat);
  }
  if (search) {
    whereClauses.push('(p.nom LIKE ? OR p.description LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  const whereSQL = whereClauses.join(' AND ');

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM produits p WHERE ${whereSQL}`,
    params
  );

  const [rows] = await pool.query(
    `SELECT p.id, p.nom, p.description, p.prix,
            ROUND(p.prix * 1.20, 2) AS prix_ttc,
            p.stock, p.actif,
            c.id AS categorie_id, c.nom AS categorie
     FROM produits p
     JOIN categories c ON p.categorie_id = c.id
     WHERE ${whereSQL}
     ORDER BY p.nom
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  send(res, 200, {
    data  : rows,
    total : total,
    page  : page,
    pages : Math.ceil(total / limit),
  });
}

async function getProduit(req, res, id) {
  const [rows] = await pool.query(
    `SELECT p.id, p.nom, p.description, p.prix,
            ROUND(p.prix * 1.20, 2) AS prix_ttc,
            p.stock, p.actif, p.created_at, p.updated_at,
            c.id AS categorie_id, c.nom AS categorie
     FROM produits p
     JOIN categories c ON p.categorie_id = c.id
     WHERE p.id = ?`,
    [id]
  );
  if (!rows.length) return sendError(res, 404, `Produit #${id} introuvable`);
  send(res, 200, rows[0]);
}

async function postProduit(req, res) {
  let body;
  try { body = await parseBody(req); }
  catch (e) { return sendError(res, 400, e.message); }

  const { nom, prix, categorie_id, description = '', stock = 0 } = body;
  if (!nom || prix === undefined || !categorie_id) {
    return sendError(res, 400, 'Champs requis : nom, prix, categorie_id');
  }

  const [cats] = await pool.query('SELECT id FROM categories WHERE id = ?', [categorie_id]);
  if (!cats.length) return sendError(res, 400, 'categorie_id inexistant');

  const [result] = await pool.query(
    'INSERT INTO produits (nom, description, prix, stock, categorie_id) VALUES (?, ?, ?, ?, ?)',
    [nom.trim(), description.trim(), parseFloat(prix), parseInt(stock, 10), parseInt(categorie_id, 10)]
  );

  await getProduit(req, res, result.insertId);
}

async function putProduit(req, res, id) {
  const [existing] = await pool.query('SELECT id FROM produits WHERE id = ?', [id]);
  if (!existing.length) return sendError(res, 404, `Produit #${id} introuvable`);

  let body;
  try { body = await parseBody(req); }
  catch (e) { return sendError(res, 400, e.message); }

  const allowed = ['nom', 'description', 'prix', 'stock', 'categorie_id', 'actif'];
  const sets = [];
  const params = [];

  for (const field of allowed) {
    if (body[field] !== undefined) {
      sets.push(`${field} = ?`);
      params.push(body[field]);
    }
  }

  if (!sets.length) return sendError(res, 400, 'Aucun champ à mettre à jour');

  params.push(id);
  await pool.query(`UPDATE produits SET ${sets.join(', ')} WHERE id = ?`, params);
  await getProduit(req, res, id);
}

async function deleteProduit(req, res, id) {
  const [existing] = await pool.query('SELECT id FROM produits WHERE id = ?', [id]);
  if (!existing.length) return sendError(res, 404, `Produit #${id} introuvable`);

  await pool.query('UPDATE produits SET actif = 0 WHERE id = ?', [id]);
  send(res, 200, { message: `Produit #${id} désactivé`, id });
}

// ===========================================================================
// HANDLERS — Catégories
// ===========================================================================

async function getCategories(req, res) {
  const [rows] = await pool.query(`
    SELECT c.id, c.nom, c.description,
           COUNT(p.id) AS nb_produits
    FROM categories c
    LEFT JOIN produits p ON p.categorie_id = c.id AND p.actif = 1
    GROUP BY c.id, c.nom, c.description
    ORDER BY c.nom
  `);
  send(res, 200, rows);
}

async function postCategorie(req, res) {
  let body;
  try { body = await parseBody(req); }
  catch (e) { return sendError(res, 400, e.message); }

  const { nom, description = '' } = body;
  if (!nom) return sendError(res, 400, 'Champ requis : nom');

  const [existing] = await pool.query('SELECT id FROM categories WHERE nom = ?', [nom.trim()]);
  if (existing.length) return sendError(res, 409, 'Une catégorie avec ce nom existe déjà');

  const [result] = await pool.query(
    'INSERT INTO categories (nom, description) VALUES (?, ?)',
    [nom.trim(), description.trim()]
  );

  const [rows] = await pool.query('SELECT * FROM categories WHERE id = ?', [result.insertId]);
  send(res, 201, rows[0]);
}

// ===========================================================================
// HANDLER — Stats
// ===========================================================================

async function getStats(req, res) {
  const [[kpi]] = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM clients)                                      AS nb_clients,
      (SELECT COUNT(*) FROM commandes WHERE statut != 'annulee')          AS nb_commandes,
      (SELECT ROUND(COALESCE(SUM(total),0),2)
         FROM commandes WHERE statut != 'annulee')                        AS ca_total,
      (SELECT ROUND(COALESCE(AVG(total),0),2)
         FROM commandes WHERE statut != 'annulee')                        AS panier_moyen,
      (SELECT COUNT(*) FROM produits WHERE actif = 1)                     AS nb_produits_actifs
  `);

  const [parStatut] = await pool.query(`
    SELECT statut, COUNT(*) AS nb, ROUND(SUM(total),2) AS total
    FROM commandes GROUP BY statut ORDER BY nb DESC
  `);

  const [topCategories] = await pool.query(`
    SELECT c.nom AS categorie,
           SUM(cp.quantite * cp.prix_unitaire) AS ca,
           SUM(cp.quantite) AS unites_vendues
    FROM commande_produits cp
    JOIN produits p ON cp.produit_id = p.id
    JOIN categories c ON p.categorie_id = c.id
    JOIN commandes co ON cp.commande_id = co.id
    WHERE co.statut != 'annulee'
    GROUP BY c.id, c.nom
    ORDER BY ca DESC
    LIMIT 5
  `);

  const [stockCritique] = await pool.query(`
    SELECT nom, stock, categorie FROM v_catalogue
    WHERE disponibilite IN ('Rupture', 'Stock faible')
    ORDER BY stock
  `);

  send(res, 200, { kpi, par_statut: parStatut, top_categories: topCategories, stock_critique: stockCritique });
}

// ===========================================================================
// Démarrage
// ===========================================================================
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`API Boutique en ligne démarrée sur http://localhost:${PORT}`);
  console.log('Endpoints disponibles :');
  console.log('  GET  /api/produits');
  console.log('  GET  /api/produits/:id');
  console.log('  POST /api/produits');
  console.log('  PUT  /api/produits/:id');
  console.log('  DELETE /api/produits/:id');
  console.log('  GET  /api/categories');
  console.log('  POST /api/categories');
  console.log('  GET  /api/stats');
});
