// ============================================================
// MODULE 02 — SOLUTIONS
// ============================================================

// SOLUTION 1 — Arrow functions
const additionnerArrow  = (a, b) => a + b;
const estMajeurArrow    = age => age >= 18;
const direBonjourArrow  = prenom => `Bonjour ${prenom} !`;

console.log(additionnerArrow(3, 5));    // 8
console.log(estMajeurArrow(17));         // false
console.log(direBonjourArrow("Alaa"));  // Bonjour Alaa !


// SOLUTION 2 — Closure compteur de clics
function creerCompteurClics() {
  let count = 0;        // chaque appel à creerCompteurClics crée un count séparé
  return () => ++count; // ++ avant : incrémente puis retourne
}

const clic  = creerCompteurClics();
console.log(clic()); // 1
console.log(clic()); // 2
console.log(clic()); // 3

const clic2 = creerCompteurClics();
console.log(clic2()); // 1 — indépendant


// SOLUTION 3 — Fonction d'ordre supérieur
function appliquerSurTous(tableau, fn) {
  const resultat = [];
  for (const item of tableau) {
    resultat.push(fn(item));
  }
  return resultat;
}

const nombres = [1, 2, 3, 4, 5];
console.log(appliquerSurTous(nombres, n => n * n));      // [1, 4, 9, 16, 25]
console.log(appliquerSurTous(nombres, n => n + " ⭐")); // ["1 ⭐", ...]


// SOLUTION 4 — Mémoïsation
function memoize(fn) {
  const cache = {}; // objet vide : clé = argument, valeur = résultat

  return function(n) {
    if (cache[n] !== undefined) {
      console.log(`[cache] résultat pour ${n}`);
      return cache[n];
    }
    console.log(`[calcul] calcul pour ${n}`);
    cache[n] = fn(n);
    return cache[n];
  };
}

const lentDoubler = n => {
  let somme = 0;
  for (let i = 0; i < 1000000; i++) somme += n;
  return somme;
};

const doubleRapide = memoize(lentDoubler);
console.log(doubleRapide(5)); // [calcul] → 5000000
console.log(doubleRapide(5)); // [cache]  → 5000000 (immédiat)
console.log(doubleRapide(8)); // [calcul] → 8000000
