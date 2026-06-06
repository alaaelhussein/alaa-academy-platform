// N02 — Mini-projet : CLI Utilitaire Système
// Lancer avec : node app.js [commande]
// Commandes : info, hash <texte>, path <seg1> <seg2> ..., help

const os     = require('os');
const crypto = require('crypto');
const path   = require('path');

const command = process.argv[2];

// ── Commandes disponibles ──────────────────────────────────────────────────

const commands = {

  info() {
    const cpus = os.cpus();
    console.log('\n🖥️  Informations système :');
    console.log('  OS          :', os.type(), os.release());
    console.log('  Plateforme  :', os.platform());
    console.log('  Architecture:', os.arch());
    console.log('  Hostname    :', os.hostname());
    console.log('  CPU         :', cpus[0].model, '(' + cpus.length + ' coeur(s))');
    console.log('  RAM totale  :', (os.totalmem() / 1024 / 1024 / 1024).toFixed(1) + ' Go');
    console.log('  RAM libre   :', (os.freemem()  / 1024 / 1024 / 1024).toFixed(1) + ' Go');
    console.log('  Dossier home:', os.homedir());
    console.log('  Node.js     :', process.version);
    console.log('  PID         :', process.pid);
    console.log('');
  },

  hash() {
    const input = process.argv.slice(3).join(' ');
    if (!input) {
      console.log('❌ Usage: node app.js hash <texte>');
      console.log('   Ex   : node app.js hash "mon texte secret"');
      return;
    }
    const sha256 = crypto.createHash('sha256').update(input).digest('hex');
    const md5    = crypto.createHash('md5').update(input).digest('hex');
    console.log('\n🔐 Hachage de "' + input + '" :');
    console.log('  SHA-256 :', sha256);
    console.log('  MD5     :', md5);
    console.log('');
  },

  uuid() {
    const uuid = crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex');
    console.log('\n🆔 UUID généré :');
    console.log(' ', uuid);
    console.log('');
  },

  ['path']() {
    const parts = process.argv.slice(3);
    if (!parts.length) {
      console.log('❌ Usage: node app.js path <seg1> <seg2> ...');
      console.log('   Ex   : node app.js path home user documents');
      return;
    }
    const joined   = path.join(...parts);
    const resolved = path.resolve(...parts);
    console.log('\n📁 Manipulation de chemin :');
    console.log('  Segments :', parts.join(' + '));
    console.log('  join()   :', joined);
    console.log('  resolve():', resolved);
    if (parts.length === 1) {
      console.log('  basename :', path.basename(parts[0]));
      console.log('  extname  :', path.extname(parts[0]) || '(aucune extension)');
      console.log('  dirname  :', path.dirname(parts[0]));
    }
    console.log('');
  },

  help() {
    console.log('\n🟢 CLI Utilitaire Système — N02 Formation Node.js\n');
    console.log('  node app.js info              → Informations système complètes');
    console.log('  node app.js hash <texte>      → Hash SHA-256 + MD5 du texte');
    console.log('  node app.js uuid              → Générer un UUID aléatoire');
    console.log('  node app.js path <s1> <s2>    → Joindre des segments de chemin');
    console.log('  node app.js help              → Afficher cette aide\n');
  }
};

// ── Point d'entrée ──────────────────────────────────────────────────────────
const cmd = commands[command];
if (cmd) {
  cmd();
} else {
  if (command) {
    console.log('❌ Commande inconnue : "' + command + '"');
  }
  commands.help();
}
