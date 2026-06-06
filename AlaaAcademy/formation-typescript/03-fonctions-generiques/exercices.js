const ANSWERS_T03 = {
  1:  { correct: 0, expl: "function fn(a: string, b?: number): void — b? rend le paramètre optionnel, void indique aucune valeur de retour." },
  2:  { correct: 3, expl: "Les génériques permettent de paramétrer le type : function identity<T>(val: T): T retourne exactement le même type que l'argument, sans cast." },
  3:  { correct: 2, expl: "T extends { length: number } est une contrainte : T doit avoir une propriété length de type number. Cela accepte string, array, etc., mais pas number." },
  4:  { correct: 1, expl: "Partial<T> rend toutes les propriétés optionnelles. Utile pour les objets de mise à jour où vous ne voulez modifier qu'une partie des champs." },
  5:  { correct: 0, expl: "Omit<User, 'password'> crée un nouveau type avec toutes les propriétés de User sauf 'password'. Pratique pour les réponses API publiques." },
  6:  { correct: 2, expl: "Pick<User, 'id' | 'name'> crée un nouveau type contenant uniquement id et name. L'inverse de Omit — on sélectionne ce qu'on garde." },
  7:  { correct: 1, expl: "ReturnType<typeof fn> infère le type de retour de la fonction fn. Très utile pour typer des valeurs sans dupliquer les annotations." },
  8:  { correct: 3, expl: "keyof T retourne l'union de toutes les clés de T. keyof { name: string; age: number } donne 'name' | 'age'." },
  9:  { correct: 0, expl: "La surcharge de fonctions permet d'avoir plusieurs signatures pour différents types d'arguments, avec une seule implémentation qui gère tous les cas." },
  10: { correct: 2, expl: "Parameters<typeof fn> retourne un tuple des types des paramètres de la fonction. Utile pour wrapper ou décorer des fonctions existantes." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 't03';
  const ans = ANSWERS_T03[exNum];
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
