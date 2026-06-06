// ============================================================
// MODULE 11 — SOLUTIONS
// ============================================================

// SOLUTION 2 — Les 5 problèmes ESLint :

// 1. `var x` → préférer `const` ou `let` (règle no-var + prefer-const)
const x = 10;

// 2. `inutilise` → variable déclarée mais jamais utilisée (no-unused-vars)
// → Supprimer la ligne ou préfixer avec _ : `const _inutilise = ...`

// 3. `a == b` → utiliser === (règle eqeqeq)
function comparer(a, b) {
  if (a === b) {
    console.log("égaux");
  }
  return a;
}

// 4. `arr.push(4)` → arr est modifié mais déclaré const (cohérent pour les tableaux,
//    mais si on voulait réassigner : let arr = [...])
//    En réalité const + push est OK — const protège la référence, pas le contenu.
//    Le vrai problème : `arr` non utilisé après → no-unused-vars

// 5. Fin de ligne : pas de point-virgule → Prettier les ajoute automatiquement

// SOLUTION 3 — eslint.config.js :
/*
import js from '@eslint/js';

export default [
  js.configs.recommended,
  {
    rules: {
      'no-unused-vars':  'error',
      'eqeqeq':          'error',
      'prefer-const':    'error',
      'no-var':          'error',
    },
  },
];
*/

// SOLUTION 4 — Variables d'environnement dans main.js :
/*
// Fichier .env
// VITE_NOM_APP=MonApp
// VITE_VERSION=1.0.0

// Dans main.js
document.querySelector('#app').innerHTML = `
  <h1>${import.meta.env.VITE_NOM_APP}</h1>
  <p>Version ${import.meta.env.VITE_VERSION}</p>
  <p>Mode : ${import.meta.env.MODE}</p>
`;
*/

// SOLUTION 5 — Voir mini-projet/setup.md pour le guide complet
