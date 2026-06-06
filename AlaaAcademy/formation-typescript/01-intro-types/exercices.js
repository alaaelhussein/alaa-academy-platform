const ANSWERS_T01 = {
  1:  { correct: 1, expl: "TypeScript est un sur-ensemble de JavaScript : tout code JS valide est du TS valide. Il ajoute des types statiques et se compile vers du JS." },
  2:  { correct: 2, expl: "unknown est plus sûr que any : vous devez vérifier le type avant d'utiliser la valeur (narrowing). any désactive toutes les vérifications." },
  3:  { correct: 0, expl: "never représente une valeur qui n'existe jamais : une fonction qui lance toujours une exception ou une boucle infinie a le type de retour never." },
  4:  { correct: 1, expl: "void est le type de retour d'une fonction qui ne retourne pas de valeur significative (ou return sans valeur). undefined est une vraie valeur." },
  5:  { correct: 2, expl: "TypeScript infère le type littéral 'active' pour une const, pas string. Avec let, il infère string car la variable peut changer." },
  6:  { correct: 0, expl: "number[] et Array<number> sont parfaitement équivalents en TypeScript. Les deux déclarent un tableau de nombres." },
  7:  { correct: 3, expl: "Un tuple [string, number] a des types positionnels fixes : position 0 = string, position 1 = number. La longueur est aussi fixe." },
  8:  { correct: 1, expl: "L'opérateur as permet l'assertion de type. getElementById retourne HTMLElement | null, donc on cast en HTMLInputElement pour accéder à .value." },
  9:  { correct: 2, expl: "tsc --init génère un fichier tsconfig.json avec toutes les options commentées et des valeurs par défaut raisonnables." },
  10: { correct: 0, expl: "noImplicitAny interdit les types any implicites — TS forcera l'annotation explicite. Cela fait partie de strict: true mais peut être activé seul." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 't01';
  const ans = ANSWERS_T01[exNum];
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
