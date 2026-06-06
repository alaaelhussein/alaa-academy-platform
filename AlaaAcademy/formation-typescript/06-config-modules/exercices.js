const ANSWERS_T06 = {
  1:  { correct: 3, expl: "strict: true active en une seule option : strictNullChecks, noImplicitAny, strictFunctionTypes, strictPropertyInitialization et plus encore. C'est le raccourci recommandé." },
  2:  { correct: 0, expl: "strictNullChecks fait que null et undefined ne sont plus assignables à d'autres types. Sans lui, null: string est valide — source de nombreux bugs en prod." },
  3:  { correct: 2, expl: "outDir spécifie le dossier de sortie des fichiers .js compilés. rootDir est le dossier source. Sans outDir, les .js sont générés à côté des .ts." },
  4:  { correct: 1, expl: "'import type' importe uniquement les types TypeScript. Ces imports sont complètement effacés à la compilation et n'apparaissent pas dans le JS généré." },
  5:  { correct: 0, expl: "Les fichiers .d.ts contiennent uniquement des déclarations de types (pas de code runtime). Ils typent les librairies JS pour TypeScript sans les modifier." },
  6:  { correct: 3, expl: "paths dans tsconfig configure des alias de chemins. @/components/* peut pointer vers ./src/components/*. Les bundlers (Vite, Webpack) doivent aussi être configurés." },
  7:  { correct: 2, expl: "@types/nom-paquet est le paquet npm contenant les types pour une librairie JS. @types/express, @types/node, @types/lodash etc. s'installent en devDependencies." },
  8:  { correct: 1, expl: "declaration: true dans tsconfig génère automatiquement les .d.ts à côté des .js compilés. Obligatoire si votre package TypeScript est utilisé par d'autres projets." },
  9:  { correct: 0, expl: "declare module 'nom-lib' permet d'ajouter des types pour une librairie sans types. On peut aussi augmenter les types existants (ex: ajouter user à Express.Request)." },
  10: { correct: 2, expl: "target: 'ES2022' contrôle la syntaxe JS générée. ES5 = compatible IE, ES2022 = moderne. lib contrôle les types disponibles (DOM, Promise, etc)." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 't06';
  const ans = ANSWERS_T06[exNum];
  if (!ans) return;
  const card = document.getElementById(`${prefix}-ex${exNum}`);
  const fb   = document.getElementById(`${prefix}-fb${exNum}`);
  if (!card || !fb) return;
  const opts = card.querySelectorAll('.qcm-opt');
  opts.forEach((opt, i) => {
    opt.classList.remove('selected-correct','selected-wrong','show-correct','disabled');
    opt.classList.add('disabled');
    if (i === ans.correct) opt.classList.add('show-correct');
    if (i === chosenIdx && chosenIdx !== ans.correct) opt.classList.add('selected-wrong');
    if (i === chosenIdx && chosenIdx === ans.correct) opt.classList.add('selected-correct');
  });
  const ok = chosenIdx === ans.correct;
  card.classList.add(ok ? 'correct' : 'wrong');
  fb.className = `qcm-feedback ${ok ? 'ok' : 'ko'}`;
  fb.textContent = (ok ? '✓ ' : '✗ ') + ans.expl;
}
