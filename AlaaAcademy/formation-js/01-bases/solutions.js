// ============================================================
// MODULE 01 — SOLUTIONS
// Ne regarde qu'après avoir essayé les exercices !
// ============================================================

// ---------------------------------------------------------
// SOLUTION 1 — Variables & types
// ---------------------------------------------------------
const prenom = "Alaa";
const age = 22;
const estEtudiant = true;

console.log(typeof prenom, prenom);         // string Alaa
console.log(typeof age, age);               // number 22
console.log(typeof estEtudiant, estEtudiant); // boolean true


// ---------------------------------------------------------
// SOLUTION 2 — Pair ou impair
// ---------------------------------------------------------
function pariteNombre(n) {
  if (n % 2 === 0) {
    console.log(`${n} est pair`);
  } else {
    console.log(`${n} est impair`);
  }
}

pariteNombre(4); // 4 est pair
pariteNombre(7); // 7 est impair
pariteNombre(0); // 0 est pair


// ---------------------------------------------------------
// SOLUTION 3 — Multiples
// ---------------------------------------------------------
function multiples(n) {
  for (let i = 1; i <= 10; i++) {
    console.log(n * i);
  }
}

multiples(3); // 3 6 9 12 15 18 21 24 27 30
multiples(7); // 7 14 21 28 35 42 49 56 63 70


// ---------------------------------------------------------
// SOLUTION 4 — Note en lettre
// ---------------------------------------------------------
function noteLettre(note) {
  if (note >= 90) return "A";
  else if (note >= 80) return "B";
  else if (note >= 70) return "C";
  else if (note >= 60) return "D";
  else return "F";
}

console.log(noteLettre(95)); // A
console.log(noteLettre(83)); // B
console.log(noteLettre(71)); // C
console.log(noteLettre(65)); // D
console.log(noteLettre(40)); // F


// ---------------------------------------------------------
// SOLUTION 5 — FizzBuzz
// ---------------------------------------------------------
for (let i = 1; i <= 100; i++) {
  // IMPORTANT : tester FizzBuzz en premier (les deux conditions)
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
