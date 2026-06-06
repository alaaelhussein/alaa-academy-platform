// N03 — Système de Fichiers — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('readFile'))
      return '❌ Utilisez fs.readFile() pour lire un fichier de façon asynchrone';
    if (!code.includes('callback') && !code.includes('function') && !code.includes('=>'))
      return '❌ Passez un callback (function ou =>) comme dernier argument de readFile';
    return '✅ fs.readFile avec callback — lecture asynchrone correcte !';
  },
  2(code) {
    if (!code.includes('readFile'))
      return '❌ Utilisez readFile (via fs.promises ou fs/promises)';
    if (!code.includes('fs.promises') && !code.includes('fs/promises') && !code.includes('.then') && !code.includes('async'))
      return '❌ Utilisez fs.promises ou fs/promises avec async/await ou .then()';
    return '✅ Lecture avec Promises / async-await — moderne et propre !';
  },
  3(code) {
    if (!code.includes('writeFile'))
      return '❌ Utilisez fs.writeFile() pour écrire un fichier';
    if (!code.includes('JSON.stringify') && !code.includes('json') && !code.includes('JSON'))
      return '❌ Écrivez des données JSON avec JSON.stringify()';
    return '✅ writeFile avec données JSON — écriture réussie !';
  },
  4(code) {
    if (!code.includes('readdir'))
      return '❌ Utilisez fs.readdir() pour lister les fichiers d\'un dossier';
    return '✅ fs.readdir() pour lister les fichiers du dossier !';
  },
  5(code) {
    if (!code.includes('stat'))
      return '❌ Utilisez fs.stat() pour obtenir les infos d\'un fichier';
    return '✅ fs.stat() — informations sur le fichier récupérées !';
  },
  6(code) {
    if (!code.includes('mkdir'))
      return '❌ Utilisez fs.mkdir() pour créer un dossier';
    return '✅ fs.mkdir() — création de dossier !';
  },
  7(code) {
    if (!code.includes('unlink'))
      return '❌ Utilisez fs.unlink() pour supprimer un fichier';
    return '✅ fs.unlink() — suppression de fichier !';
  },
  8(code) {
    if (!code.includes('path.join'))
      return '❌ Utilisez path.join() pour construire le chemin';
    if (!code.includes('__dirname'))
      return '❌ Utilisez __dirname comme base du chemin (chemin absolu sûr)';
    return '✅ path.join(__dirname, ...) — chemin absolu et portable !';
  },
  9(code) {
    if (!code.includes('createReadStream'))
      return '❌ Utilisez fs.createReadStream() pour lire le fichier en stream';
    if (!code.includes('pipe'))
      return '❌ Connectez le stream avec .pipe() vers une destination';
    return '✅ createReadStream + pipe — lecture en stream efficace !';
  },
  10(code) {
    if (!code.includes('async'))
      return '❌ Utilisez async/await pour la gestion asynchrone';
    if (!code.includes('await'))
      return '❌ Utilisez await devant les opérations fs.promises';
    if (!code.includes('readFile'))
      return '❌ Lisez un fichier avec await fs.readFile()';
    if (!code.includes('writeFile'))
      return '❌ Écrivez un fichier avec await fs.writeFile()';
    if (code.length < 150)
      return '❌ Code trop court — créez un gestionnaire complet (readFile + writeFile + try/catch)';
    return '✅ Gestionnaire async/await complet avec readFile et writeFile — excellent !';
  }
};

const solutions = {
  1: `// EX1 — fs.readFile avec callback
const fs = require('fs');

fs.readFile('data.txt', 'utf8', function(err, contenu) {
  if (err) {
    console.error('❌ Erreur :', err.message);
    return;
  }
  console.log('Contenu du fichier :', contenu);
});

// Avec une fonction fléchée :
fs.readFile('config.json', 'utf8', (err, data) => {
  if (err) { console.error(err.message); return; }
  console.log('Config :', JSON.parse(data));
});`,

  2: `// EX2 — fs.readFile avec Promises et async/await
const fs = require('fs/promises');
const path = require('path');

async function lireFichier(nomFichier) {
  try {
    const contenu = await fs.readFile(nomFichier, 'utf8');
    console.log('Contenu :', contenu.slice(0, 100));
    return contenu;
  } catch (err) {
    console.error('❌ Fichier introuvable :', err.message);
    return null;
  }
}

lireFichier('package.json');

// Avec .then() :
// require('fs').promises.readFile('data.json', 'utf8')
//   .then(data => console.log(data))
//   .catch(err => console.error(err));`,

  3: `// EX3 — fs.writeFile avec données JSON
const fs = require('fs/promises');

async function sauvegarderDonnees(fichier, donnees) {
  const json = JSON.stringify(donnees, null, 2);
  await fs.writeFile(fichier, json, 'utf8');
  console.log('✅ Données JSON sauvegardées dans', fichier);
}

const utilisateurs = [
  { id: 1, nom: 'Alice', age: 30 },
  { id: 2, nom: 'Bob',   age: 25 }
];

sauvegarderDonnees('users.json', utilisateurs).catch(console.error);`,

  4: `// EX4 — fs.readdir pour lister les fichiers
const fs = require('fs/promises');
const path = require('path');

async function listerContenu(dossier) {
  try {
    const entrees = await fs.readdir(dossier, { withFileTypes: true });
    console.log('Contenu de', dossier + ' :');
    for (const entree of entrees) {
      const type = entree.isDirectory() ? '📁' : '📄';
      console.log(' ', type, entree.name);
    }
  } catch (err) {
    console.error('❌ Erreur :', err.message);
  }
}

listerContenu('.');  // Lister le dossier courant`,

  5: `// EX5 — fs.stat pour les infos d'un fichier
const fs = require('fs/promises');

async function infoFichier(chemin) {
  try {
    const stat = await fs.stat(chemin);
    console.log('Chemin      :', chemin);
    console.log('Taille      :', stat.size, 'octets');
    console.log('Est dossier :', stat.isDirectory());
    console.log('Est fichier :', stat.isFile());
    console.log('Modifié le  :', stat.mtime.toLocaleString('fr-FR'));
  } catch (err) {
    console.error('❌ Fichier/dossier introuvable :', err.message);
  }
}

infoFichier('package.json');`,

  6: `// EX6 — fs.mkdir pour créer un dossier
const fs = require('fs/promises');
const path = require('path');

async function creerArborescence() {
  try {
    // recursive: true crée les dossiers parents si nécessaire
    await fs.mkdir(path.join(__dirname, 'data', 'uploads', '2024'), {
      recursive: true
    });
    console.log('✅ Dossier créé : data/uploads/2024');
  } catch (err) {
    console.error('❌ Erreur :', err.message);
  }
}

creerArborescence();`,

  7: `// EX7 — fs.unlink pour supprimer un fichier
const fs = require('fs/promises');
const path = require('path');

async function supprimerFichier(chemin) {
  try {
    await fs.unlink(chemin);
    console.log('✅ Fichier supprimé :', chemin);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.log('⚠️  Fichier déjà absent :', chemin);
    } else {
      console.error('❌ Erreur suppression :', err.message);
    }
  }
}

// Créer un fichier temporaire puis le supprimer
async function demo() {
  const tmp = path.join(__dirname, 'temp-demo.txt');
  await fs.writeFile(tmp, 'Fichier temporaire');
  await supprimerFichier(tmp);
}

demo();`,

  8: `// EX8 — path.join avec __dirname
const fs   = require('fs/promises');
const path = require('path');

// __dirname = dossier du fichier courant (absolu)
const CONFIG_FILE = path.join(__dirname, 'config', 'settings.json');
const DATA_DIR    = path.join(__dirname, 'data');
const LOG_FILE    = path.join(__dirname, '..', 'logs', 'app.log');

console.log('Config :', CONFIG_FILE);
console.log('Data   :', DATA_DIR);
console.log('Log    :', LOG_FILE);

// Lire un fichier avec __dirname
async function chargerConfig() {
  const fichier = path.join(__dirname, 'package.json');
  const contenu = await fs.readFile(fichier, 'utf8');
  return JSON.parse(contenu);
}

chargerConfig().then(cfg => console.log('Config chargée :', cfg.name)).catch(console.error);`,

  9: `// EX9 — createReadStream + pipe
const fs   = require('fs');
const path = require('path');

// Copier un fichier avec des streams
const source      = path.join(__dirname, 'package.json');
const destination = path.join(__dirname, 'package.json.bak');

const readStream  = fs.createReadStream(source, { encoding: 'utf8' });
const writeStream = fs.createWriteStream(destination);

readStream
  .pipe(writeStream)
  .on('finish', () => console.log('✅ Fichier copié via stream !'))
  .on('error', (err) => console.error('❌ Erreur :', err.message));

// Afficher les chunks
readStream.on('data', (chunk) => {
  console.log('Chunk reçu :', chunk.length, 'caractères');
});`,

  10: `// EX10 — Gestionnaire de fichiers complet avec async/await
const fs   = require('fs/promises');
const path = require('path');

const DB_FILE = path.join(__dirname, 'base.json');

async function lire() {
  try {
    const contenu = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(contenu);
  } catch {
    return { version: '1.0', items: [], createdAt: new Date().toISOString() };
  }
}

async function sauvegarder(data) {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

async function ajouterItem(texte) {
  const db = await lire();
  db.items.push({ id: db.items.length + 1, texte, date: new Date().toISOString() });
  await sauvegarder(db);
  console.log('✅ Item ajouté :', texte);
}

async function main() {
  await ajouterItem('Premier élément');
  await ajouterItem('Deuxième élément');
  const db = await lire();
  console.log('Base de données :', JSON.stringify(db, null, 2));
}

main().catch(console.error);`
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
  a.download = 'n03-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
