// N09 — Bases de Données — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('constructor'))
      return '❌ Définissez un constructor(filename) dans la classe';
    if (!code.includes('this.filepath') && !code.includes('this.path'))
      return '❌ Stockez le chemin du fichier dans this.filepath';
    if (!code.includes('this.data') && !code.includes('_load'))
      return '❌ Initialisez this.data depuis _load() ou readFileSync';
    if (!code.includes('class JsonDB') && !code.includes('class Db') && !code.includes('class DB'))
      return '❌ Créez une classe (JsonDB, DB, etc.) avec constructor';
    return '✅ Classe JsonDB avec constructor(filename) et this.data initialisé !';
  },
  2(code) {
    if (!code.includes('findAll'))
      return '❌ Nommez la méthode findAll()';
    if (!code.includes('return'))
      return '❌ La méthode doit retourner les données';
    if (!code.includes('this.data'))
      return '❌ Retournez depuis this.data (ex: this.data.items)';
    return '✅ findAll() retourne toutes les données depuis this.data !';
  },
  3(code) {
    if (!code.includes('findById'))
      return '❌ Nommez la méthode findById(id)';
    if (!code.includes('find(') && !code.includes('filter('))
      return '❌ Utilisez .find() pour chercher par ID';
    if (!code.includes('id') || (!code.includes('parseInt') && !code.includes('===')))
      return '❌ Comparez les IDs avec parseInt() ou === pour la correspondance';
    return '✅ findById(id) utilise .find() avec comparaison d\'ID !';
  },
  4(code) {
    if (!code.includes('insert'))
      return '❌ Nommez la méthode insert(data) ou insert(item)';
    if (!code.includes('push'))
      return '❌ Utilisez .push() pour ajouter l\'élément au tableau';
    if (!code.includes('id') || (!code.includes('Math.max') && !code.includes('nextId') && !code.includes('length')))
      return '❌ Assignez un ID auto-increment (Math.max ou length+1)';
    if (!code.includes('_save') && !code.includes('writeFileSync'))
      return '❌ Appelez this._save() ou writeFileSync pour persister';
    return '✅ insert() : auto-increment ID, push() et _save() — parfait !';
  },
  5(code) {
    if (!code.includes('update'))
      return '❌ Nommez la méthode update(id, data)';
    if (!code.includes('findIndex'))
      return '❌ Utilisez .findIndex() pour trouver la position de l\'élément';
    if (!code.includes('...') && !code.includes('Object.assign'))
      return '❌ Fusionnez les données avec spread (...) ou Object.assign()';
    if (!code.includes('_save') && !code.includes('writeFileSync'))
      return '❌ Appelez _save() après la mise à jour';
    return '✅ update() : findIndex, spread merge et _save — correct !';
  },
  6(code) {
    if (!code.includes('delete'))
      return '❌ Nommez la méthode delete(id)';
    if (!code.includes('filter'))
      return '❌ Utilisez .filter() pour retirer l\'élément';
    if (!code.includes('_save') && !code.includes('writeFileSync'))
      return '❌ Appelez _save() après la suppression';
    return '✅ delete() : filter pour retirer + _save pour persister !';
  },
  7(code) {
    if (!code.includes('writeFileSync'))
      return '❌ Utilisez fs.writeFileSync() dans _save()';
    if (!code.includes('JSON.stringify'))
      return '❌ Sérialisez avec JSON.stringify() avant d\'écrire';
    if (!code.includes('_save'))
      return '❌ Nommez la méthode _save() (convention privée)';
    return '✅ _save() avec fs.writeFileSync + JSON.stringify !';
  },
  8(code) {
    const hasDb = code.includes('new JsonDB') || code.includes('new Db(') || code.includes('new DB(');
    if (!hasDb)
      return '❌ Instanciez JsonDB : const db = new JsonDB(\'fichier.json\')';
    if (!code.includes('app.get') && !code.includes('router.get'))
      return '❌ Créez une route GET avec app.get() ou router.get()';
    if (!code.includes('db.findAll') && !code.includes('db.getAll'))
      return '❌ Utilisez db.findAll() dans le handler de la route GET';
    if (!code.includes('res.json'))
      return '❌ Répondez avec res.json()';
    return '✅ JsonDB intégré à Express : GET /articles retourne db.findAll() !';
  },
  9(code) {
    if (!code.includes('req.query'))
      return '❌ Lisez page et limit depuis req.query';
    if (!code.includes('page') || !code.includes('limit'))
      return '❌ Extrayez les paramètres page et limit';
    if (!code.includes('parseInt'))
      return '❌ Convertissez page/limit avec parseInt()';
    if (!code.includes('start') && !code.includes('skip') && !code.includes('offset'))
      return '❌ Calculez le décalage : const start = (page-1) * limit';
    return '✅ Pagination : req.query, parseInt, calcul du start — excellent !';
  },
  10(code) {
    if (!code.includes('try') || !code.includes('catch'))
      return '❌ Utilisez try/catch autour des opérations fichier';
    if (!code.includes('readFileSync') && !code.includes('writeFileSync'))
      return '❌ Les opérations fichier (readFileSync/writeFileSync) doivent être dans le try/catch';
    const hasEmptyReturn = code.includes('return []') || code.includes("return { articles: [] }") || code.includes("return {}");
    if (!hasEmptyReturn)
      return '❌ Retournez une valeur par défaut dans le catch (ex: return [])';
    return '✅ Gestion d\'erreurs JsonDB : try/catch avec retour d\'un tableau vide !';
  }
};

const solutions = {
  1: `// EX1 — Constructeur de la classe JsonDB
const fs   = require('fs');
const path = require('path');

class JsonDB {
  constructor(filename) {
    // Chemin absolu vers le fichier JSON
    this.filepath = path.join(__dirname, filename);
    // Charger les données en mémoire au démarrage
    this.data = this._load();
  }

  _load() {
    try {
      return JSON.parse(fs.readFileSync(this.filepath, 'utf-8'));
    } catch {
      // Fichier inexistant ou JSON invalide → structure vide
      return { items: [] };
    }
  }

  _save() {
    fs.writeFileSync(this.filepath, JSON.stringify(this.data, null, 2));
  }
}

// Utilisation
const db = new JsonDB('articles.json');
console.log(db.data); // { items: [] }`,

  2: `// EX2 — Méthode findAll()
class JsonDB {
  constructor(filename) {
    const fs   = require('fs');
    const path = require('path');
    this.filepath = path.join(__dirname, filename);
    this.data = this._load();
  }
  _load() {
    try { return JSON.parse(require('fs').readFileSync(this.filepath,'utf-8')); }
    catch { return { items: [] }; }
  }
  _save() {
    require('fs').writeFileSync(this.filepath, JSON.stringify(this.data, null, 2));
  }

  // Retourne tous les éléments
  findAll() {
    return this.data.items || [];
  }
}

const db = new JsonDB('db.json');
console.log(db.findAll()); // []`,

  3: `// EX3 — Méthode findById(id)
class JsonDB {
  // ...constructeur, _load, _save...
  findAll() { return this.data.items || []; }

  // Trouver un élément par son ID (parseInt pour comparer int/string)
  findById(id) {
    return this.findAll().find(item => item.id === parseInt(id));
  }
}

const db = new JsonDB('db.json');
const item = db.findById('3'); // Cherche id === 3
if (item) console.log('Trouvé :', item);
else      console.log('Non trouvé');`,

  4: `// EX4 — Méthode insert(data)
class JsonDB {
  // ...
  findAll() { return this.data.items || []; }
  _save()   { require('fs').writeFileSync(this.filepath, JSON.stringify(this.data, null, 2)); }

  // Auto-increment ID, push et sauvegarde
  insert(item) {
    const all = this.findAll();
    const ids = all.map(i => i.id);
    // ID = max existant + 1, ou 1 si tableau vide
    item.id        = ids.length ? Math.max(...ids) + 1 : 1;
    item.createdAt = new Date().toISOString();
    all.push(item);
    this.data.items = all;
    this._save();
    return item; // Retourner l'item avec son ID
  }
}`,

  5: `// EX5 — Méthode update(id, data)
class JsonDB {
  // ...
  findAll() { return this.data.items || []; }
  _save()   { require('fs').writeFileSync(this.filepath, JSON.stringify(this.data, null, 2)); }

  // Trouver + fusionner + sauvegarder
  update(id, data) {
    const all = this.findAll();
    const idx = all.findIndex(item => item.id === parseInt(id));
    if (idx === -1) return null; // Non trouvé

    // Spread : garde les anciennes valeurs, écrase avec les nouvelles
    all[idx] = { ...all[idx], ...data, id: parseInt(id) };
    this.data.items = all;
    this._save();
    return all[idx]; // Retourner l'item mis à jour
  }
}`,

  6: `// EX6 — Méthode delete(id)
class JsonDB {
  // ...
  findAll() { return this.data.items || []; }
  _save()   { require('fs').writeFileSync(this.filepath, JSON.stringify(this.data, null, 2)); }

  // Filter pour retirer l'item, puis sauvegarder
  delete(id) {
    const all  = this.findAll();
    const next = all.filter(item => item.id !== parseInt(id));
    // Si longueur identique, l'ID n'existait pas
    if (next.length === all.length) return false;
    this.data.items = next;
    this._save();
    return true;
  }
}`,

  7: `// EX7 — Méthode _save() avec fs.writeFileSync
const fs   = require('fs');
const path = require('path');

class JsonDB {
  constructor(filename) {
    this.filepath = path.join(__dirname, filename);
    this.data     = this._load();
  }
  _load() {
    try { return JSON.parse(fs.readFileSync(this.filepath, 'utf-8')); }
    catch { return { items: [] }; }
  }

  // Sérialiser et écrire sur le disque
  _save() {
    // JSON.stringify(data, null, 2) : indentation de 2 espaces pour lisibilité
    fs.writeFileSync(this.filepath, JSON.stringify(this.data, null, 2));
  }
}`,

  8: `// EX8 — Wirer JsonDB avec Express
const express = require('express');
const fs      = require('fs');
const path    = require('path');
const app     = express();
app.use(express.json());

class JsonDB {
  constructor(filename) {
    this.filepath = path.join(__dirname, filename);
    this.data     = this._load();
  }
  _load() {
    try { return JSON.parse(fs.readFileSync(this.filepath, 'utf-8')); }
    catch { return { articles: [] }; }
  }
  _save() { fs.writeFileSync(this.filepath, JSON.stringify(this.data, null, 2)); }
  findAll()   { return this.data.articles || []; }
  findById(id){ return this.findAll().find(a => a.id === parseInt(id)); }
  insert(a)   {
    const all = this.findAll();
    a.id = all.length ? Math.max(...all.map(i=>i.id))+1 : 1;
    a.createdAt = new Date().toISOString();
    all.push(a);
    this.data.articles = all;
    this._save();
    return a;
  }
}

// Instancier une seule fois
const db = new JsonDB('articles.json');

// Route GET /articles — retourner tous les articles depuis le fichier JSON
app.get('/articles', (req, res) => {
  res.json({ success: true, data: db.findAll() });
});

app.listen(3009, () => console.log('🟢 http://localhost:3009'));`,

  9: `// EX9 — Pagination dans une route Express
const express = require('express');
const app     = express();
app.use(express.json());

// Données fictives
const articles = Array.from({ length: 50 }, (_, i) => ({
  id:    i + 1,
  titre: \`Article \${i + 1}\`,
}));

app.get('/articles', (req, res) => {
  // Lire page et limit depuis req.query
  const page  = parseInt(req.query.page)  || 1;
  const limit = parseInt(req.query.limit) || 10;

  // Calculer le début avec l'offset
  const start = (page - 1) * limit;
  const data  = articles.slice(start, start + limit);

  res.json({
    success: true,
    data,
    total:      articles.length,
    page,
    limit,
    totalPages: Math.ceil(articles.length / limit)
  });
});
// Test : GET /articles?page=2&limit=5`,

  10: `// EX10 — Gestion d'erreurs pour JsonDB
const fs   = require('fs');
const path = require('path');

class JsonDB {
  constructor(filename) {
    this.filepath = path.join(__dirname, filename);
    this.data     = this._load();
  }

  _load() {
    try {
      // Peut échouer si : fichier inexistant, permissions, JSON corrompu
      const raw = fs.readFileSync(this.filepath, 'utf-8');
      return JSON.parse(raw);
    } catch (err) {
      // Fichier inexistant (ENOENT) — normal au premier lancement
      if (err.code === 'ENOENT') {
        console.log('Fichier DB absent — initialisation avec tableau vide');
      } else {
        // JSON invalide ou autre erreur
        console.error('Erreur de lecture de la DB :', err.message);
      }
      // Toujours retourner une structure valide
      return { items: [] };
    }
  }

  _save() {
    try {
      fs.writeFileSync(this.filepath, JSON.stringify(this.data, null, 2));
    } catch (err) {
      console.error('Impossible d\'écrire la DB :', err.message);
      throw err; // Propager l'erreur vers le handler Express
    }
  }

  findAll() { return this.data.items || []; }
}`
};

function valider(num) {
  const code = document.getElementById('ed' + num).value.trim();
  if (!code) { show(num, '❌ Éditeur vide — écrivez du code !', false); return; }
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — étudiez-la puis réessayez !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = 'n09-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
