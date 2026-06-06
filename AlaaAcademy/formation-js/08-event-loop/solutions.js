// ============================================================
// MODULE 08 — SOLUTIONS
// ============================================================

// SOLUTION 1 — Ordre d'exécution
// A G C E F B D
// Explication :
//   - A et G : synchrone, s'exécutent en premier
//   - C, E, F : microtasks (Promises) — avant les macrotasks
//   - F vient après E car c'est un .then() chaîné (nouvelle microtask)
//   - B : macrotask setTimeout(0)
//   - D : macrotask setTimeout(100) — le plus tard


// SOLUTION 2 — Generator Fibonacci
function* fibonacci() {
  let a = 0, b = 1;
  while (true) {
    yield a;
    [a, b] = [b, a + b]; // swap avec destructuring
  }
}

const fib = fibonacci();
const dix = [];
for (let i = 0; i < 10; i++) dix.push(fib.next().value);
console.log(dix); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]


// SOLUTION 3 — Bug microtask/macrotask
// Le bug : charger() crée une Promise qui résout via setTimeout (macrotask)
// console.log("traitement") est synchrone → s'affiche avant
// Correction : await la Promise

async function charger() {
  return new Promise(resolve => {
    setTimeout(() => resolve("données chargées"), 0);
  });
}

async function traiterCorrige() {
  const msg = await charger(); // on ATTEND la résolution
  console.log(msg);            // "données chargées" en premier
  console.log("traitement");   // ensuite
}

traiterCorrige();


// SOLUTION 4 — Proxy de validation
const handler = {
  set(cible, prop, valeur) {
    if (prop === 'age') {
      if (typeof valeur !== 'number' || valeur < 0 || valeur > 150) {
        throw new TypeError("Âge invalide (0-150)");
      }
    }
    if (prop === 'email') {
      if (typeof valeur !== 'string' || !valeur.includes('@')) {
        throw new TypeError("Email invalide");
      }
    }
    cible[prop] = valeur;
    return true;
  }
};

const user = new Proxy({}, handler);
user.nom   = "Alice";
user.email = "alice@example.com";
user.age   = 25;
console.log(user); // { nom: 'Alice', email: '...', age: 25 }

try { user.email = "pas-un-email"; } catch (e) { console.log(e.message); }
try { user.age = 200; }             catch (e) { console.log(e.message); }


// SOLUTION 5 — Async Generator
async function* paginerPosts(limite = 5) {
  let start = 0;
  while (true) {
    const res  = await fetch(`https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${limite}`);
    const data = await res.json();
    if (data.length === 0) return; // plus rien → stoppe le generator
    yield data;
    start += limite;
  }
}

(async () => {
  let page = 0;
  for await (const posts of paginerPosts(5)) {
    console.log(`Page ${++page} (${posts.length} posts) : ${posts[0].title}...`);
    if (page >= 3) break;
  }
})();
