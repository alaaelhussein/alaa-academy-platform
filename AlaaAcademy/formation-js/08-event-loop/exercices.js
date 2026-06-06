// ============================================================
// MODULE 08 — EXERCICES : Event Loop & JS Approfondi
// node exercices.js  (ou console Chrome pour les 3 premiers)
// ============================================================

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — Prédire l'ordre d'exécution
// ---------------------------------------------------------
// Sans exécuter le code, écris dans les commentaires
// l'ordre d'affichage attendu. Ensuite vérifie.

console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

setTimeout(() => console.log("D"), 100);

Promise.resolve()
  .then(() => console.log("E"))
  .then(() => console.log("F"));

console.log("G");

// TODO: écris l'ordre prédit ici :
// Ordre : ?, ?, ?, ?, ?, ?, ?
// Vérifie en exécutant


// ---------------------------------------------------------
// EXERCICE 2 🟢 Facile — Generator de fibonacci
// ---------------------------------------------------------
// Crée un generator function* fibonacci() qui produit
// la suite de Fibonacci indéfiniment : 0, 1, 1, 2, 3, 5, 8, 13...

// TODO: écris fibonacci()
function* fibonacci() {
  // TODO: deux variables a et b, boucle infinie, yield a, puis swap
}

// Prendre les 10 premiers termes
const fib = fibonacci();
const dix = [];
for (let i = 0; i < 10; i++) dix.push(fib.next().value);
console.log(dix); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]


// ---------------------------------------------------------
// EXERCICE 3 🟡 Moyen — Microtask queue
// ---------------------------------------------------------
// Explique et corrige ce bug courant :
// Le développeur s'attend à ce que "données chargées" s'affiche
// AVANT "traitement" mais ce n'est pas le cas.

async function charger() {
  return new Promise(resolve => {
    setTimeout(() => resolve("données chargées"), 0);
  });
}

async function traiter() {
  charger().then(msg => console.log(msg)); // pas de await !
  console.log("traitement"); // s'affiche avant !
}

traiter();

// TODO: corrige traiter() pour que l'ordre soit correct
// TODO: explique en commentaire pourquoi l'ordre était inversé


// ---------------------------------------------------------
// EXERCICE 4 🟡 Moyen — Proxy de validation
// ---------------------------------------------------------
// Crée un Proxy qui valide un objet utilisateur :
//   - age doit être un nombre entre 0 et 150
//   - email doit contenir "@"
//   - les autres champs sont libres

// TODO: écris le handler et le Proxy
const handler = {
  set(cible, prop, valeur) {
    // TODO: validations
    cible[prop] = valeur;
    return true;
  }
};

const user = new Proxy({}, handler);
user.nom   = "Alice";    // OK
user.email = "alice@example.com"; // OK
user.age   = 25;         // OK

try {
  user.email = "pas-un-email"; // doit lancer une erreur
} catch (e) {
  console.log(e.message); // "Email invalide"
}

try {
  user.age = 200; // doit lancer une erreur
} catch (e) {
  console.log(e.message); // "Âge invalide"
}


// ---------------------------------------------------------
// EXERCICE 5 🔴 Difficile — Generator + async
// ---------------------------------------------------------
// Crée un generator paginer(url, limite) qui :
//   - fetche des données depuis jsonplaceholder par pages
//   - yield chaque page (tableau de résultats)
//   - s'arrête quand il n'y a plus de données
//
// URL pattern : https://jsonplaceholder.typicode.com/posts?_start=0&_limit=5

// TODO: écris un async generator (function* async ou utilise next())
async function* paginerPosts(limite = 5) {
  let start = 0;
  while (true) {
    // TODO: fetch avec _start et _limit
    // TODO: si résultats vides, return (arrête le generator)
    // TODO: sinon yield les résultats et incrémente start
  }
}

// Test (dans Node.js ou contexte browser avec top-level await)
// (async () => {
//   let page = 0;
//   for await (const posts of paginerPosts(5)) {
//     console.log(`Page ${++page} :`, posts.map(p => p.title));
//     if (page >= 3) break; // limiter à 3 pages pour le test
//   }
// })();
