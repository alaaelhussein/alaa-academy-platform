const ANSWERS_T02 = {
  1:  { correct: 2, expl: "La différence principale : interface supporte le declaration merging (on peut ajouter des propriétés à une interface existante dans plusieurs fichiers). type ne le supporte pas." },
  2:  { correct: 0, expl: "L'opérateur | crée une union : la valeur peut être de l'un OU l'autre des types. string | number accepte les deux." },
  3:  { correct: 1, expl: "L'opérateur & crée une intersection : toutes les propriétés des deux types sont combinées. { name } & { age } donne { name, age }." },
  4:  { correct: 3, expl: "readonly dans une interface empêche la réassignation après création de l'objet. Toute tentative d'écriture produit une erreur TypeScript." },
  5:  { correct: 2, expl: "Le ? rend la propriété optionnelle. Elle peut être absente ou avoir la valeur undefined. Sans ?, elle est obligatoire." },
  6:  { correct: 1, expl: "Une discriminated union utilise un champ discriminant commun (ici 'kind') pour que TypeScript puisse narrower le type dans chaque branche du switch/if." },
  7:  { correct: 0, expl: "Record<K, V> est l'équivalent de { [key in K]: V } — un objet dont les clés sont de type K et les valeurs de type V. Très pratique pour les maps typées." },
  8:  { correct: 2, expl: "interface peut être étendue avec extends. On peut hériter de plusieurs interfaces : interface C extends A, B. type utilise l'intersection & à la place." },
  9:  { correct: 3, expl: "Les index signatures permettent les clés dynamiques : [key: string]: string signifie que n'importe quelle clé string mappe vers une valeur string." },
  10: { correct: 1, expl: "Les literal types restreignent à des valeurs exactes. 'north' | 'south' | 'east' | 'west' n'accepte que ces 4 chaînes précises — toute autre valeur est une erreur." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 't02';
  const ans = ANSWERS_T02[exNum];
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
