// ╔══════════════════════════════════════════════════════════╗
// ║  Notes CLI — Gestionnaire de notes en ligne de commande  ║
// ║  Usage : node app.js <commande> [arguments]               ║
// ╚══════════════════════════════════════════════════════════╝
//
//  node app.js add "Penser à Node.js"    → ajoute une note
//  node app.js list                       → affiche toutes les notes
//  node app.js delete <id>               → supprime une note par ID
//  node app.js search <terme>            → recherche dans les notes

const fs   = require('fs').promises;
const path = require('path');

// ── Fichier de stockage ──────────────────────────────────────
const FICHIER = path.join(__dirname, 'notes.json');

// ── Couleurs ANSI (pas de dépendances externes) ──────────────
const c = {
  reset:  '\x1b[0m',
  vert:   '\x1b[32m',
  rouge:  '\x1b[31m',
  jaune:  '\x1b[33m',
  cyan:   '\x1b[36m',
  gris:   '\x1b[90m',
  bold:   '\x1b[1m',
};

const ok  = (msg) => console.log(`${c.vert}✓${c.reset} ${msg}`);
const err = (msg) => console.log(`${c.rouge}✗${c.reset} ${msg}`);
const tip = (msg) => console.log(`${c.jaune}➤${c.reset} ${msg}`);

// ── Chargement des notes depuis le fichier JSON ──────────────
async function chargerNotes() {
  try {
    const contenu = await fs.readFile(FICHIER, 'utf-8');
    return JSON.parse(contenu);
  } catch (e) {
    if (e.code === 'ENOENT') {
      // Le fichier n'existe pas encore → tableau vide
      return [];
    }
    throw new Error(`Impossible de lire notes.json : ${e.message}`);
  }
}

// ── Sauvegarde du tableau de notes dans le fichier JSON ──────
async function sauvegarder(notes) {
  await fs.writeFile(FICHIER, JSON.stringify(notes, null, 2), 'utf-8');
}

// ── Affichage formaté d'un tableau de notes ──────────────────
function afficherNotes(notes) {
  if (notes.length === 0) {
    tip('Aucune note à afficher.');
    return;
  }
  console.log(`\n${c.bold}${c.cyan}╔═══ Notes (${notes.length}) ═══════════════════════════════╗${c.reset}`);
  notes.forEach((note) => {
    const date = new Date(note.date).toLocaleString('fr-FR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
    console.log(`${c.cyan}║${c.reset} ${c.jaune}[${note.id}]${c.reset} ${note.texte}`);
    console.log(`${c.cyan}║${c.reset}     ${c.gris}${date}${c.reset}`);
  });
  console.log(`${c.bold}${c.cyan}╚═══════════════════════════════════════════════════╝${c.reset}\n`);
}

// ── Commande : add ───────────────────────────────────────────
async function cmdAdd(texte) {
  if (!texte || texte.trim() === '') {
    err('Fournissez le texte de la note : node app.js add "Votre note"');
    process.exit(1);
  }
  const notes = await chargerNotes();

  // Génère un ID unique basé sur le timestamp
  const id = Date.now();
  const note = { id, texte: texte.trim(), date: new Date().toISOString() };
  notes.push(note);
  await sauvegarder(notes);

  ok(`Note ajoutée (ID: ${c.jaune}${id}${c.reset})`);
  console.log(`   ${c.gris}→ "${note.texte}"${c.reset}`);
}

// ── Commande : list ──────────────────────────────────────────
async function cmdList() {
  const notes = await chargerNotes();
  afficherNotes(notes);
  if (notes.length > 0) {
    ok(`${notes.length} note(s) au total.`);
  }
}

// ── Commande : delete ────────────────────────────────────────
async function cmdDelete(idStr) {
  const id = parseInt(idStr, 10);
  if (isNaN(id)) {
    err(`ID invalide : "${idStr}". Utilisez : node app.js delete <id>`);
    process.exit(1);
  }

  const notes = await chargerNotes();
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    err(`Note introuvable (ID: ${id})`);
    tip('Utilisez "node app.js list" pour voir les IDs disponibles.');
    process.exit(1);
  }

  const [supprimee] = notes.splice(index, 1);
  await sauvegarder(notes);
  ok(`Note supprimée : "${supprimee.texte}"`);
}

// ── Commande : search ────────────────────────────────────────
async function cmdSearch(terme) {
  if (!terme || terme.trim() === '') {
    err('Fournissez un terme de recherche : node app.js search <terme>');
    process.exit(1);
  }

  const notes   = await chargerNotes();
  const termeLc = terme.toLowerCase();
  const resultats = notes.filter((n) =>
    n.texte.toLowerCase().includes(termeLc)
  );

  if (resultats.length === 0) {
    tip(`Aucun résultat pour "${terme}".`);
    return;
  }

  ok(`${resultats.length} résultat(s) pour "${c.jaune}${terme}${c.reset}" :`);
  afficherNotes(resultats);
}

// ── Aide ─────────────────────────────────────────────────────
function afficherAide() {
  console.log(`
${c.bold}${c.vert}📁 Notes CLI${c.reset} — Gestionnaire de notes Node.js

${c.bold}Usage :${c.reset}
  ${c.cyan}node app.js add "Votre note"${c.reset}    Ajouter une note
  ${c.cyan}node app.js list${c.reset}                Lister toutes les notes
  ${c.cyan}node app.js delete <id>${c.reset}         Supprimer une note par ID
  ${c.cyan}node app.js search <terme>${c.reset}      Rechercher dans les notes

${c.bold}Exemples :${c.reset}
  node app.js add "Apprendre async/await"
  node app.js add "Relire le cours N03"
  node app.js list
  node app.js search "async"
  node app.js delete 1700000000000
`);
}

// ── Point d'entrée — IIFE async ──────────────────────────────
(async () => {
  const [,, commande, ...args] = process.argv;

  try {
    switch (commande) {
      case 'add':
        await cmdAdd(args.join(' '));
        break;
      case 'list':
        await cmdList();
        break;
      case 'delete':
        await cmdDelete(args[0]);
        break;
      case 'search':
        await cmdSearch(args.join(' '));
        break;
      default:
        afficherAide();
        if (commande) {
          err(`Commande inconnue : "${commande}"`);
        }
        break;
    }
  } catch (e) {
    err(`Erreur : ${e.message}`);
    process.exit(1);
  }
})();
