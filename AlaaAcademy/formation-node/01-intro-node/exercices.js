// N01 — Introduction Node.js — Exercices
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
      return '❌ Utilisez require() pour charger un module';
    if (!code.includes('http'))
      return '❌ Chargez le module "http" natif de Node.js';
    return '✅ Module http chargé correctement !';
  },
  2(code) {
    if (!code.includes('module.exports'))
      return '❌ Utilisez module.exports pour exporter';
    if (!code.includes('{'))
      return '❌ Exportez un objet avec plusieurs fonctions (utiliser {})';
    const fnCount = (code.match(/function/g) || []).length + (code.match(/=>/g) || []).length;
    if (fnCount < 2)
      return '❌ Exportez au moins 2 fonctions dans l\'objet';
    return '✅ module.exports avec plusieurs fonctions — parfait !';
  },
  3(code) {
    if (!code.includes('module.exports'))
      return '❌ Utilisez module.exports pour exporter';
    if (!code.includes('function') && !code.includes('=>'))
      return '❌ Exportez une fonction (function ou flèche =>)';
    return '✅ Export de fonction réussi !';
  },
  4(code) {
    if (!code.includes('process.argv'))
      return '❌ Utilisez process.argv pour lire les arguments';
    return '✅ process.argv utilisé correctement !';
  },
  5(code) {
    if (!code.includes('console.log'))
      return '❌ Utilisez console.log pour afficher une info';
    if (!code.includes('console.error'))
      return '❌ Utilisez aussi console.error pour les erreurs';
    return '✅ console.log et console.error utilisés !';
  },
  6(code) {
    if (!code.includes('"start"') && !code.includes("'start'"))
      return '❌ Ajoutez un script "start" dans les scripts';
    if (!code.includes('node'))
      return '❌ Le script "start" doit appeler node';
    return '✅ Script npm "start" configuré correctement !';
  },
  7(code) {
    if (!code.includes("require('./") && !code.includes('require("./'))
      return '❌ Utilisez require("./nom") pour charger un fichier local';
    return '✅ Import de module local avec chemin relatif !';
  },
  8(code) {
    if (!code.includes('EventEmitter') && !code.includes("require('events')") && !code.includes('require("events")'))
      return '❌ Importez EventEmitter depuis le module "events"';
    if (!code.includes('EventEmitter'))
      return '❌ Utilisez la classe EventEmitter';
    return '✅ EventEmitter importé et utilisé !';
  },
  9(code) {
    if (!code.includes('process.env'))
      return '❌ Utilisez process.env pour accéder aux variables d\'environnement';
    return '✅ process.env utilisé correctement !';
  },
  10(code) {
    if (!code.includes('module.exports'))
      return '❌ Exportez votre module avec module.exports';
    if (!code.includes('require'))
      return '❌ Importez un module avec require()';
    if (code.length < 80)
      return '❌ Le code est trop court — créez un module complet avec export et import';
    return '✅ Module complet avec export et require — excellent !';
  }
};

const solutions = {
  1: `// EX1 — Charger le module http natif
const http = require('http');
console.log('Module http chargé :', typeof http.createServer);`,

  2: `// EX2 — module.exports avec plusieurs fonctions
function saluer(nom) {
  return 'Bonjour ' + nom + ' !';
}
function calculerAge(anneeNaissance) {
  return new Date().getFullYear() - anneeNaissance;
}
module.exports = { saluer, calculerAge };`,

  3: `// EX3 — module.exports d'une seule fonction
module.exports = function multiplier(a, b) {
  return a * b;
};
// Ou avec une flèche :
// module.exports = (a, b) => a * b;`,

  4: `// EX4 — Lire les arguments avec process.argv
const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('Aucun argument fourni');
} else {
  console.log('Arguments reçus :', args);
  console.log('Premier argument :', args[0]);
}
// Lancer avec : node script.js Alice 25`,

  5: `// EX5 — Les méthodes console
const nom = 'Alice';
const age = 30;
console.log('Informations utilisateur :', { nom, age });
console.warn('⚠️  Attention : vérifier les données');
console.error('❌ Erreur simulée pour la démo');
console.info('ℹ️  Script terminé avec succès');`,

  6: `// EX6 — package.json avec script "start"
{
  "name": "mon-projet",
  "version": "1.0.0",
  "description": "Mon premier projet Node.js",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {}
}`,

  7: `// EX7 — Importer un fichier local
const math = require('./math');
// Ou avec destructuration :
const { additionner, soustraire } = require('./utils');

// Exemple avec un module fictif
const config = require('./config');
console.log('Config chargée :', config);`,

  8: `// EX8 — EventEmitter basique
const EventEmitter = require('events');

const emetteur = new EventEmitter();

// Écouter un événement
emetteur.on('message', (data) => {
  console.log('Événement reçu :', data);
});

// Émettre un événement
emetteur.emit('message', { texte: 'Hello !', date: new Date() });
emetteur.emit('message', 'Simple string');`,

  9: `// EX9 — Variables d'environnement
const env = process.env.NODE_ENV || 'development';
const port = process.env.PORT || 3000;
const dbUrl = process.env.DATABASE_URL || 'mongodb://localhost/dev';

console.log('Environnement :', env);
console.log('Port :', port);
console.log('BDD :', dbUrl);

// Lancer avec : NODE_ENV=production PORT=8080 node script.js`,

  10: `// EX10 — Module complet : définition ET utilisation
// --- Partie 1 : définir le module (math.js) ---
// function addition(a, b) { return a + b; }
// function soustraction(a, b) { return a - b; }
// module.exports = { addition, soustraction };

// --- Partie 2 : utiliser le module (main.js) ---
// const { addition, soustraction } = require('./math');
// console.log('5 + 3 =', addition(5, 3));
// console.log('9 - 4 =', soustraction(9, 4));

// Version tout-en-un pour la démo :
const moduleLocal = (() => {
  function addition(a, b) { return a + b; }
  function soustraction(a, b) { return a - b; }
  return { addition, soustraction };
})();
// Simuler module.exports
const moduleExports = moduleLocal;
const { addition, soustraction } = moduleExports;
console.log('5 + 3 =', addition(5, 3));
console.log('9 - 4 =', soustraction(9, 4));`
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
  a.download = 'n01-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
