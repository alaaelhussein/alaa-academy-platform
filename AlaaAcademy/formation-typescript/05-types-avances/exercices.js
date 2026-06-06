const ANSWERS_T05 = {
  1:  { correct: 1, expl: "keyof T retourne l'union des clés de T. keyof { a: number; b: string } donne 'a' | 'b'. T[K] est l'accès indexé qui retourne le type de la propriété K." },
  2:  { correct: 0, expl: "Les mapped types itèrent sur les clés de T avec [K in keyof T]. Partial<T> est implémenté comme { [K in keyof T]?: T[K] }." },
  3:  { correct: 2, expl: "Les conditional types utilisent la syntaxe T extends U ? X : Y. Si T est assignable à U, le type résultant est X, sinon Y." },
  4:  { correct: 3, expl: "infer permet d'extraire un type dans une position. T extends (infer E)[] ? E : never extrait le type des éléments du tableau." },
  5:  { correct: 1, expl: "typeof val retourne le type TypeScript d'une valeur runtime. typeof config donne le type exact de l'objet config avec toutes ses propriétés inférées." },
  6:  { correct: 0, expl: "Un custom type guard retourne 'val is SomeType'. Cela permet à TypeScript de narrower automatiquement le type dans le bloc if après l'appel." },
  7:  { correct: 2, expl: "Exclude<T, U> retire de T les types qui sont assignables à U. Exclude<string | number | boolean, boolean> donne string | number." },
  8:  { correct: 3, expl: "Les template literal types combinent des types littéraux comme des template strings JS. 'on' + 'Click' | 'Focus' donne 'onClick' | 'onFocus'." },
  9:  { correct: 1, expl: "Awaited<Promise<string>> donne string. Awaited déplie les Promises imbriquées — Awaited<Promise<Promise<number>>> donne number." },
  10: { correct: 0, expl: "NonNullable<T> retire null et undefined de T. NonNullable<string | null | undefined> donne string. C'est un conditional type : T extends null | undefined ? never : T." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 't05';
  const ans = ANSWERS_T05[exNum];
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
