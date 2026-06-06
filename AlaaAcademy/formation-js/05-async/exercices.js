// ============================================================
// MODULE 05 — EXERCICES : Asynchrone
// Colle ce code dans la console Chrome ou un fichier HTML
// ============================================================

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — Simuler un chargement
// ---------------------------------------------------------
// Écris une fonction simulerChargement(ms) qui :
//   - affiche "Chargement..."
//   - attend ms millisecondes (avec setTimeout + Promise)
//   - affiche "Terminé !"

// TODO: complète la fonction
function simulerChargement(ms) {
  console.log("Chargement...");
  return new Promise(resolve => {
    // TODO: setTimeout qui resolve après ms millisecondes
  });
}

// TODO: appelle simulerChargement(2000) et .then() pour afficher "Terminé !"


// ---------------------------------------------------------
// EXERCICE 2 🟢 Facile — Promise aléatoire
// ---------------------------------------------------------
// Crée une fonction lancerDe() qui :
//   - retourne une Promise
//   - génère un nombre aléatoire entre 1 et 6
//   - resolve avec le nombre si > 3 ("tu gagnes : X")
//   - reject avec le nombre si <= 3 ("tu perds : X")

// TODO: écris lancerDe
function lancerDe() {
  return new Promise((resolve, reject) => {
    const resultat = Math.floor(Math.random() * 6) + 1;
    // TODO: si resultat > 3 → resolve, sinon → reject
  });
}

// TODO: appelle lancerDe() avec .then() et .catch()


// ---------------------------------------------------------
// EXERCICE 3 🟡 Moyen — Fetch users JSONPlaceholder
// ---------------------------------------------------------
// Fetche les utilisateurs depuis :
// https://jsonplaceholder.typicode.com/users
// Affiche pour chaque user : "1. Leanne Graham — leanne@example.com"

// TODO: écris getUsers avec async/await + try/catch
async function getUsers() {
  try {
    // TODO: fetch + response.ok + .json()
    // TODO: boucle sur les users, console.log formaté
  } catch (err) {
    console.error("Erreur :", err.message);
  }
}

getUsers();


// ---------------------------------------------------------
// EXERCICE 4 🟡 Moyen — async/await + affichage DOM
// ---------------------------------------------------------
// HTML requis :
//   <button id="btn-charger">Charger les posts</button>
//   <div id="zone-posts"></div>
//
// Au clic : fetche les 5 premiers posts de jsonplaceholder
// Affiche chaque post dans un div avec titre + corps

async function chargerPosts() {
  const zone = document.querySelector('#zone-posts');
  if (!zone) return;

  // TODO: affiche un message de chargement dans zone
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    // TODO: vérifie response.ok
    const posts = await response.json();

    // TODO: génère le HTML pour chaque post avec .map().join('')
    zone.innerHTML = // TODO
  } catch (err) {
    if (zone) zone.textContent = "Erreur de chargement.";
  }
}

document.querySelector('#btn-charger')?.addEventListener('click', chargerPosts);


// ---------------------------------------------------------
// EXERCICE 5 🔴 Difficile — Promise.all
// ---------------------------------------------------------
// Fetche EN PARALLÈLE (Promise.all) :
//   - https://jsonplaceholder.typicode.com/users/1
//   - https://jsonplaceholder.typicode.com/posts?userId=1
// Affiche le nom de l'user ET le nombre de ses posts

// TODO: écris getUserWithPosts avec Promise.all
async function getUserWithPosts(userId) {
  try {
    // TODO: Promise.all sur les deux fetch
    const [user, posts] = await Promise.all([
      // TODO
    ]);
    console.log(`${user.name} a ${posts.length} posts`);
  } catch (err) {
    console.error(err);
  }
}

getUserWithPosts(1);
