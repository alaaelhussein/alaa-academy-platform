// ============================================================
// MODULE 04 — EXERCICES : DOM & Browser
// Pour tester : crée un fichier HTML, ajoute les éléments
// nécessaires et inclus ce script.
// ============================================================

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — Changer une couleur au clic
// ---------------------------------------------------------
// HTML requis : <button id="btn-couleur">Changer couleur</button>
//               <div id="carre" style="width:100px;height:100px;background:red;"></div>
//
// Au clic sur le bouton, change la couleur du carré de manière aléatoire

// TODO: sélectionne le bouton et le carré
const btnCouleur = document.querySelector('#btn-couleur');
const carre      = document.querySelector('#carre');

// TODO: génère une couleur hex aléatoire (tu l'as déjà fait en mod02 !)
const couleurAleatoire = () => {
  // TODO
};

// TODO: ajoute un addEventListener 'click' qui change carre.style.backgroundColor
// TODO


// ---------------------------------------------------------
// EXERCICE 2 🟢 Facile — Afficher une liste depuis un tableau
// ---------------------------------------------------------
// HTML requis : <ul id="liste-films"></ul>
//
// Affiche chaque film dans un <li> dans la liste

const films = [
  { titre: "Inception", annee: 2010 },
  { titre: "Interstellar", annee: 2014 },
  { titre: "The Dark Knight", annee: 2008 },
];

// TODO: sélectionne la liste
const listeFilms = document.querySelector('#liste-films');

// TODO: vide la liste d'abord (innerHTML = '')
// TODO: boucle sur films, crée un <li> pour chaque, appende-le
films.forEach(film => {
  // TODO: crée un li, mets le texte, appende à listeFilms
});


// ---------------------------------------------------------
// EXERCICE 3 🟡 Moyen — Compteur avec localStorage
// ---------------------------------------------------------
// HTML requis : <button id="btn-plus">+</button>
//               <span id="valeur-compteur">0</span>
//               <button id="btn-moins">-</button>
//               <button id="btn-reset">Reset</button>
//
// Le compteur doit persister même après rechargement de la page

// TODO: récupère la valeur depuis localStorage (ou 0 si absent)
let compteur = // TODO: parseInt(localStorage.getItem('compteur') || '0')

// TODO: affiche la valeur initiale dans le span

// TODO: addEventListener sur btn-plus : compteur++, save, affiche
// TODO: addEventListener sur btn-moins : compteur--, save, affiche
// TODO: addEventListener sur btn-reset : compteur = 0, save, affiche

function afficherCompteur() {
  // TODO: met à jour le span
}

function sauvegarderCompteur() {
  // TODO: localStorage.setItem
}


// ---------------------------------------------------------
// EXERCICE 4 🟡 Moyen — Formulaire sans rechargement
// ---------------------------------------------------------
// HTML requis : <form id="form-message">
//                 <input type="text" id="input-msg" placeholder="Ton message">
//                 <button type="submit">Envoyer</button>
//               </form>
//               <div id="messages"></div>
//
// À chaque soumission : ajoute le message dans #messages (sans recharger)

const form = document.querySelector('#form-message');

form.addEventListener('submit', (e) => {
  // TODO: e.preventDefault()
  // TODO: récupère la valeur de #input-msg
  // TODO: si vide, ne rien faire
  // TODO: crée un <p> avec le message, appende à #messages
  // TODO: vide l'input
});


// ---------------------------------------------------------
// EXERCICE 5 🔴 Difficile — Sauvegarde de notes
// ---------------------------------------------------------
// HTML requis : <textarea id="zone-note" placeholder="Écris ta note..."></textarea>
//               <span id="nb-caracteres">0</span> caractères
//
// - Sauvegarde automatiquement dans localStorage à chaque frappe
// - Restaure le contenu au chargement
// - Affiche le nombre de caractères en temps réel

const zoneNote = document.querySelector('#zone-note');
const nbCaracteres = document.querySelector('#nb-caracteres');

// TODO: restaure le contenu depuis localStorage au chargement

zoneNote.addEventListener('input', () => {
  // TODO: affiche le nombre de caractères (zoneNote.value.length)
  // TODO: sauvegarde dans localStorage
});
