// ============================================================
// MODULE 04 — SOLUTIONS
// ============================================================

// SOLUTION 1
const couleurAleatoire = () =>
  '#' + [0,0,0].map(() => Math.floor(Math.random()*256).toString(16).padStart(2,'0')).join('').toUpperCase();

document.querySelector('#btn-couleur')?.addEventListener('click', () => {
  document.querySelector('#carre').style.backgroundColor = couleurAleatoire();
});

// SOLUTION 2
const films = [
  { titre: "Inception", annee: 2010 },
  { titre: "Interstellar", annee: 2014 },
  { titre: "The Dark Knight", annee: 2008 },
];
const listeFilms = document.querySelector('#liste-films');
if (listeFilms) {
  listeFilms.innerHTML = '';
  films.forEach(({ titre, annee }) => {
    const li = document.createElement('li');
    li.textContent = `${titre} (${annee})`;
    listeFilms.appendChild(li);
  });
}

// SOLUTION 3
let compteur = parseInt(localStorage.getItem('compteur') || '0');
const spanCompteur = document.querySelector('#valeur-compteur');

function afficherCompteur() {
  if (spanCompteur) spanCompteur.textContent = compteur;
}
function sauvegarderCompteur() {
  localStorage.setItem('compteur', String(compteur));
}

afficherCompteur();

document.querySelector('#btn-plus')?.addEventListener('click', () => {
  compteur++; sauvegarderCompteur(); afficherCompteur();
});
document.querySelector('#btn-moins')?.addEventListener('click', () => {
  compteur--; sauvegarderCompteur(); afficherCompteur();
});
document.querySelector('#btn-reset')?.addEventListener('click', () => {
  compteur = 0; sauvegarderCompteur(); afficherCompteur();
});

// SOLUTION 4
document.querySelector('#form-message')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.querySelector('#input-msg');
  const valeur = input.value.trim();
  if (!valeur) return;
  const p = document.createElement('p');
  p.textContent = valeur;
  document.querySelector('#messages').appendChild(p);
  input.value = '';
});

// SOLUTION 5
const zoneNote = document.querySelector('#zone-note');
const nbCaracteres = document.querySelector('#nb-caracteres');
if (zoneNote) {
  zoneNote.value = localStorage.getItem('note-mod04') || '';
  if (nbCaracteres) nbCaracteres.textContent = zoneNote.value.length;
  zoneNote.addEventListener('input', () => {
    if (nbCaracteres) nbCaracteres.textContent = zoneNote.value.length;
    localStorage.setItem('note-mod04', zoneNote.value);
  });
}
