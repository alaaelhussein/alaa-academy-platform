// N02 — Modules & NPM — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('require'))
      return '❌ Utilisez require() pour importer path';
    if (!code.includes('path'))
      return '❌ Importez le module natif "path"';
    if (!code.includes('join'))
      return '❌ Utilisez path.join() pour joindre des segments de chemin';
    return '✅ path.join() utilisé correctement !';
  },
  2(code) {
    if (!code.includes('os'))
      return '❌ Importez le module natif "os" avec require()';
    if (!code.includes('hostname') && !code.includes('platform') && !code.includes('totalmem') && !code.includes('cpus'))
      return '❌ Utilisez os.hostname(), os.platform() ou une autre méthode os';
    return '✅ Module os utilisé correctement !';
  },
  3(code) {
    if (!code.includes('crypto'))
      return '❌ Importez le module "crypto" avec require()';
    if (!code.includes('createHash'))
      return '❌ Utilisez crypto.createHash() pour créer un hash';
    return '✅ crypto.createHash() utilisé — hash sécurisé !';
  },
  4(code) {
    if (!code.includes('module.exports'))
      return '❌ Utilisez module.exports pour exporter';
    const eqCount = (code.match(/=/g) || []).length;
    if (eqCount < 3)
      return '❌ Exportez plusieurs fonctions dans l\'objet (au moins 3 propriétés)';
    return '✅ module.exports avec plusieurs fonctions exportées !';
  },
  5(code) {
    if (!code.includes('export'))
      return '❌ Utilisez la syntaxe ESM : export const/function ou export default';
    if (!code.includes('import') && !code.includes('export default') && !code.includes('export const') && !code.includes('export function'))
      return '❌ Montrez une exportation ESM complète (export + comment d\'import)';
    return '✅ Syntaxe ESM (import/export) correcte !';
  },
  6(code) {
    if (!code.includes('"scripts"') && !code.includes("'scripts'"))
      return '❌ Ajoutez la section "scripts" dans le package.json';
    if (!code.includes('"start"') && !code.includes("'start'"))
      return '❌ Ajoutez un script "start" dans la section scripts';
    return '✅ package.json avec scripts correctement configuré !';
  },
  7(code) {
    if (!code.includes('devDependencies'))
      return '❌ Ajoutez une section "devDependencies" dans package.json';
    if (!code.includes('nodemon'))
      return '❌ Ajoutez "nodemon" dans devDependencies';
    return '✅ devDependencies avec nodemon configuré !';
  },
  8(code) {
    if (!code.includes('"engines"') && !code.includes("'engines'"))
      return '❌ Ajoutez la section "engines" dans package.json';
    if (!code.includes('"node"') && !code.includes("'node'"))
      return '❌ Spécifiez la version Node.js dans engines';
    return '✅ Section "engines" avec version Node.js spécifiée !';
  },
  9(code) {
    if (!code.includes('EventEmitter'))
      return '❌ Importez EventEmitter depuis le module "events"';
    if (!code.includes('.on('))
      return '❌ Écoutez un événement avec .on("nom", handler)';
    if (!code.includes('.emit('))
      return '❌ Déclenchez un événement avec .emit("nom", données)';
    return '✅ EventEmitter avec .on() et .emit() — parfait !';
  },
  10(code) {
    if (!code.includes('module.exports'))
      return '❌ Exportez un module complet avec module.exports';
    if (!code.includes('function') && !code.includes('=>'))
      return '❌ Le module doit contenir des fonctions';
    if (code.length < 100)
      return '❌ Code trop court — créez un module réutilisable complet (> 100 caractères)';
    return '✅ Module réutilisable complet et bien structuré — excellent !';
  }
};

const solutions = {
  1: `// EX1 — path.join pour joindre des chemins
const path = require('path');

// Joindre des segments de façon cross-platform
const fichierConfig = path.join(__dirname, 'config', 'app.json');
const fichierLog    = path.join(__dirname, 'logs', 'app.log');

console.log('Config :', fichierConfig);
console.log('Log    :', fichierLog);
console.log('Base   :', path.basename(fichierConfig)); // 'app.json'
console.log('Ext    :', path.extname(fichierConfig));  // '.json'`,

  2: `// EX2 — Module os : informations système
const os = require('os');

console.log('Hostname  :', os.hostname());
console.log('Plateforme:', os.platform());
console.log('Type OS   :', os.type());
console.log('CPU coeurs:', os.cpus().length);
console.log('RAM totale:', (os.totalmem() / 1024 ** 3).toFixed(1) + ' Go');
console.log('RAM libre :', (os.freemem()  / 1024 ** 3).toFixed(1) + ' Go');`,

  3: `// EX3 — crypto.createHash — Hash SHA-256
const crypto = require('crypto');

function hashSHA256(texte) {
  return crypto.createHash('sha256').update(texte).digest('hex');
}

const password = 'monMotDePasse123';
console.log('SHA-256 :', hashSHA256(password));

// UUID aléatoire (Node >= 14.17)
const uuid = crypto.randomUUID();
console.log('UUID    :', uuid);

// Token aléatoire 32 octets
const token = crypto.randomBytes(32).toString('hex');
console.log('Token   :', token);`,

  4: `// EX4 — module.exports avec plusieurs fonctions
function addition(a, b)       { return a + b; }
function soustraction(a, b)   { return a - b; }
function multiplication(a, b) { return a * b; }
function division(a, b) {
  if (b === 0) throw new Error('Division par zéro');
  return a / b;
}

module.exports = { addition, soustraction, multiplication, division };`,

  5: `// EX5 — Syntaxe ES Modules (ESM)
// Fichier : math.mjs (ou .js avec "type": "module" dans package.json)

export function addition(a, b) { return a + b; }
export function soustraction(a, b) { return a - b; }

export const PI = 3.14159265;

// Export par défaut
export default function multiplier(a, b) { return a * b; }

// Dans un autre fichier :
// import multiplier, { addition, PI } from './math.mjs';
// console.log(addition(2, 3));   // 5
// console.log(multiplier(4, 5)); // 20`,

  6: `// EX6 — package.json avec scripts npm
{
  "name": "mon-projet-node",
  "version": "1.0.0",
  "description": "Application Node.js",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "node tests/index.js"
  },
  "dependencies": {},
  "devDependencies": {}
}`,

  7: `// EX7 — package.json avec devDependencies (nodemon)
{
  "name": "mon-projet",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "devDependencies": {
    "nodemon": "^3.0.2",
    "eslint": "^8.56.0"
  }
}`,

  8: `// EX8 — package.json avec la section engines
{
  "name": "mon-api",
  "version": "1.0.0",
  "description": "API nécessitant Node.js >= 18",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  },
  "dependencies": {}
}`,

  9: `// EX9 — EventEmitter avec .on() et .emit()
const EventEmitter = require('events');

class MonEmetteur extends EventEmitter {}
const emetteur = new MonEmetteur();

// Écouter l'événement 'message'
emetteur.on('message', (data) => {
  console.log('Message reçu :', data);
});

// Écouter une seule fois
emetteur.once('connect', (info) => {
  console.log('Connecté :', info);
});

// Déclencher les événements
emetteur.emit('connect', { host: 'localhost', port: 3000 });
emetteur.emit('message', 'Premier message');
emetteur.emit('message', { user: 'Alice', texte: 'Hello !' });`,

  10: `// EX10 — Module réutilisable complet
// Fichier : validator.js

function validerEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validerMotDePasse(mdp) {
  return mdp.length >= 8 &&
    /[A-Z]/.test(mdp) &&
    /[0-9]/.test(mdp);
}

function validerAge(age) {
  const n = parseInt(age);
  return !isNaN(n) && n >= 0 && n <= 150;
}

module.exports = { validerEmail, validerMotDePasse, validerAge };

// Utilisation dans main.js :
// const { validerEmail } = require('./validator');
// console.log(validerEmail('alice@example.com')); // true
// console.log(validerEmail('pas-un-email'));       // false`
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
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'n02-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
