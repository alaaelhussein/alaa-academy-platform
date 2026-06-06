// ============================================================
// MODULE 01 — EXERCICES : Les Bases
// Ouvre ce fichier dans VS Code, copie dans la console Chrome,
// ou utilise un fichier HTML avec <script src="exercices.js">
// ============================================================

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — Variables & types
// ---------------------------------------------------------
// Déclare 3 variables :
//   - ton prénom (string)
//   - ton âge (number)
//   - tu es étudiant ? (boolean)
// Affiche chaque valeur ET son type avec console.log

// TODO: déclare tes variables ici
const prenom = // TODO: ta valeur
const age    = // TODO: ta valeur
const estEtudiant = // TODO: ta valeur

// TODO: affiche les types avec typeof
console.log(typeof prenom, prenom);
// ... continue pour les autres


// ---------------------------------------------------------
// EXERCICE 2 🟢 Facile — Pair ou impair
// ---------------------------------------------------------
// Écris une fonction qui prend un nombre en paramètre
// et affiche "X est pair" ou "X est impair"

// TODO: complète la fonction
function pariteNombre(n) {
  // TODO: utilise % et if/else
}

pariteNombre(4);   // doit afficher "4 est pair"
pariteNombre(7);   // doit afficher "7 est impair"
pariteNombre(0);   // doit afficher "0 est pair"


// ---------------------------------------------------------
// EXERCICE 3 🟢 Facile — Multiples
// ---------------------------------------------------------
// Affiche les 10 premiers multiples d'un nombre donné
// Ex: multiples(3) → 3, 6, 9, 12, ... 30

// TODO: complète la fonction
function multiples(n) {
  // TODO: boucle for qui affiche n*1, n*2, ..., n*10
}

multiples(3);
multiples(7);


// ---------------------------------------------------------
// EXERCICE 4 🟡 Moyen — Note en lettre
// ---------------------------------------------------------
// Écris une fonction noteLettree(note) qui retourne :
//   "A" si note >= 90
//   "B" si note >= 80
//   "C" si note >= 70
//   "D" si note >= 60
//   "F" sinon

// TODO: complète la fonction
function noteLettre(note) {
  // TODO: if/else if/else
}

console.log(noteLettre(95));  // A
console.log(noteLettre(83));  // B
console.log(noteLettre(71));  // C
console.log(noteLettre(65));  // D
console.log(noteLettre(40));  // F


// ---------------------------------------------------------
// EXERCICE 5 🔴 Difficile — FizzBuzz classique
// ---------------------------------------------------------
// Affiche les nombres de 1 à 100
// MAIS :
//   - si divisible par 3 → affiche "Fizz"
//   - si divisible par 5 → affiche "Buzz"
//   - si divisible par 3 ET 5 → affiche "FizzBuzz"
//   - sinon → affiche le nombre

// TODO: écris la boucle ici
// (indice : teste FizzBuzz EN PREMIER avec &&)
