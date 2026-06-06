const ANSWERS_TE05 = {
  1:  { correct: 1, expl: "Red = écrire le test qui échoue. Green = écrire le minimum de code pour le faire passer. Refactor = améliorer le code sans changer le comportement. Les tests restent verts." },
  2:  { correct: 1, expl: "Commencer par un test rouge PROUVE que le test est valide. Si le test passe d'emblée, soit le code existe déjà, soit le test ne teste rien de réel." },
  3:  { correct: 1, expl: "En phase Green, on écrit SEULEMENT ce qui fait passer le test. Pas d'anticipation, pas de généralisation prématurée. C'est la phase Refactor qui améliore le design." },
  4:  { correct: 1, expl: "Pour tester une unité, elle doit être testable — donc avec peu de dépendances, bien délimitée. Le TDD force un design modulaire et découplé naturellement." },
  5:  { correct: 1, expl: "Refactor = améliorer la structure interne (nommage, extraction, patterns) sans changer le comportement observable. Les tests verts garantissent qu'on ne casse rien." },
  6:  { correct: 1, expl: "Outside-In (London school) commence par les tests d'acceptance/intégration, puis descend vers les unitaires. Utilise beaucoup de mocks. L'opposé de Inside-Out (Detroit)." },
  7:  { correct: 1, expl: "Le style BDD nomme les tests comme spécifications : 'should apply 10% discount when cart exceeds 100€'. Ces noms deviennent la documentation vivante du système." },
  8:  { correct: 1, expl: "Un kata (FizzBuzz, Roman Numerals, String Calculator) est un exercice pratiqué régulièrement pour maîtriser le cycle TDD. Répéter le même kata améliore la fluidité." },
  9:  { correct: 1, expl: "Écrire le code d'abord conduit à des tests écrits pour faire passer un code existant. Les tests écrits en premier définissent le contrat et guident le design." },
  10: { correct: 1, expl: "Le TDD produit beaucoup de tests mais ne garantit pas 100% de coverage. Certains edge cases peuvent manquer. La coverage est un outil séparé pour identifier les manques." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'te05';
  const ans = ANSWERS_TE05[exNum];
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
