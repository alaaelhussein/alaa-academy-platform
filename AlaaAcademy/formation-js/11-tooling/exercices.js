// ============================================================
// MODULE 11 — EXERCICES : Tooling Moderne
// Ces exercices sont pratiques — tu dois les faire dans un terminal
// ============================================================

// EXERCICE 1 🟢 Facile — Créer un projet Vite
// ─────────────────────────────────────────────
// Dans ton terminal :
//   npm create vite@latest exo-vite -- --template vanilla
//   cd exo-vite
//   npm install
//   npm run dev
// → Ouvre http://localhost:5173 dans Chrome
// → Modifie main.js : change le compteur pour afficher le carré du nombre
// → Observe le HMR (Hot Module Replacement) — la page se met à jour sans recharger


// EXERCICE 2 🟢 Facile — ESLint : trouver les bugs
// ─────────────────────────────────────────────────
// Ce code a 5 problèmes qu'ESLint trouverait.
// Identifie-les SANS exécuter le code, puis vérifie avec ESLint.

var x = 10                  // problème 1 : ?
let inutilise = "jamais utilisé"  // problème 2 : ?

function comparer(a, b) {
  if (a == b) {             // problème 3 : ?
    console.log("égaux")
  }
  return a
}

const arr = [1, 2, 3]
arr.push(4)                 // problème 4 : la variable arr devrait être... ?

// Problème 5 : qu'est-ce qui manque à la fin de chaque ligne ?

// TODO: liste les 5 problèmes et comment les corriger


// EXERCICE 3 🟡 Moyen — Créer une config ESLint + Prettier
// ──────────────────────────────────────────────────────────
// Dans le projet exo-vite créé en exercice 1 :
//   npm install -D eslint @eslint/js prettier
// Crée eslint.config.js avec ces règles :
//   - no-unused-vars : error
//   - eqeqeq : error
//   - prefer-const : error
//   - no-var : error
// Crée .prettierrc avec :
//   - singleQuote: true
//   - semi: true
//   - tabWidth: 2
// Lance : npx eslint src/ --fix && npx prettier --write src/


// EXERCICE 4 🟡 Moyen — Variables d'environnement
// ─────────────────────────────────────────────────
// Dans le projet Vite :
// 1. Crée un fichier .env avec : VITE_NOM_APP=MonApp VITE_VERSION=1.0.0
// 2. Dans main.js, affiche ces variables dans la page
// 3. Crée un fichier .env.production avec des valeurs différentes
// 4. Lance npm run build et vérifie que les valeurs de prod sont utilisées


// EXERCICE 5 🔴 Difficile — Setup complet d'un projet
// ─────────────────────────────────────────────────────
// Suis le guide dans mini-projet/setup.md
// Crée un projet avec :
//   - Vite (vanilla)
//   - ESLint configuré
//   - Prettier configuré
//   - Vitest avec 5 tests qui passent
//   - Un build qui fonctionne
// Et pousse-le sur GitHub
