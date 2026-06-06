// ============================================================
// MODULE 02 — EXERCICES : Fonctions Avancées
// ============================================================

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — Arrow function
// ---------------------------------------------------------
// Réécris ces 3 fonctions classiques en arrow function

function additionner(a, b) {
  return a + b;
}

function estMajeur(age) {
  return age >= 18;
}

function direBonjour(prenom) {
  return "Bonjour " + prenom + " !";
}

// TODO: réécris les 3 en arrow function
const additionnerArrow   = // TODO
const estMajeurArrow     = // TODO
const direBonjourArrow   = // TODO

// Test
console.log(additionnerArrow(3, 5));   // 8
console.log(estMajeurArrow(17));        // false
console.log(direBonjourArrow("Alaa")); // Bonjour Alaa !


// ---------------------------------------------------------
// EXERCICE 2 🟡 Moyen — Closure compteur de clics
// ---------------------------------------------------------
// Crée une fonction creerCompteurClics() qui retourne
// une fonction. Chaque appel à cette fonction retourne
// le nombre de fois qu'elle a été appelée.

// TODO: crée creerCompteurClics
function creerCompteurClics() {
  // TODO: variable interne
  // TODO: retourne une fonction qui incrémente et retourne le count
}

const clic = creerCompteurClics();
console.log(clic()); // 1
console.log(clic()); // 2
console.log(clic()); // 3

// Un deuxième compteur doit être INDÉPENDANT du premier
const clic2 = creerCompteurClics();
console.log(clic2()); // 1 (pas 4 !)


// ---------------------------------------------------------
// EXERCICE 3 🟡 Moyen — Fonction d'ordre supérieur
// ---------------------------------------------------------
// Écris une fonction appliquerSurTous(tableau, fn)
// qui applique fn sur chaque élément et retourne le nouveau tableau
// (sans utiliser .map() — tu l'implémentes toi-même)

// TODO: écris appliquerSurTous
function appliquerSurTous(tableau, fn) {
  // TODO: boucle + tableau de résultats
}

const nombres = [1, 2, 3, 4, 5];
console.log(appliquerSurTous(nombres, n => n * n));     // [1, 4, 9, 16, 25]
console.log(appliquerSurTous(nombres, n => n + " ⭐")); // ["1 ⭐", "2 ⭐", ...]


// ---------------------------------------------------------
// EXERCICE 4 🔴 Difficile — Mémoïsation
// ---------------------------------------------------------
// Crée une fonction memoize(fn) qui :
//   - garde en cache les résultats déjà calculés
//   - retourne le résultat du cache si déjà calculé
//   - sinon calcule, stocke dans le cache, et retourne
// (C'est une closure + objet cache)

// TODO: écris memoize
function memoize(fn) {
  // TODO: objet cache
  // TODO: retourne une fonction qui vérifie le cache avant d'appeler fn
}

// Fonction lente simulée
const lentDoubler = n => {
  let somme = 0;
  for (let i = 0; i < 1000000; i++) somme += n;
  return somme;
};

const doubleRapide = memoize(lentDoubler);
console.log(doubleRapide(5)); // calcule pour la 1ère fois
console.log(doubleRapide(5)); // retourné depuis le cache (instantané)
console.log(doubleRapide(8)); // calcule pour 8
