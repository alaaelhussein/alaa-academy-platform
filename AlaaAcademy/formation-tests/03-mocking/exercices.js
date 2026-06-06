const ANSWERS_TE03 = {
  1:  { correct: 1, expl: "Les mocks isolent l'unité testée de ses dépendances (API, DB, modules tiers). Tests rapides, déterministes, indépendants de l'environnement extérieur." },
  2:  { correct: 1, expl: "vi.fn() crée une fonction mock qui enregistre ses appels. On peut lui donner une implémentation : vi.fn(() => 42) ou configurer le retour avec mockReturnValue." },
  3:  { correct: 1, expl: "vi.mock('chemin/module') intercepte l'import et remplace les exports par des vi.fn(). Les appels au module dans le code testé utilisent les mocks." },
  4:  { correct: 1, expl: "vi.fn() crée une nouvelle fonction factice. vi.spyOn(obj, 'method') wrappe une méthode existante pour enregistrer les appels tout en gardant l'implémentation d'origine." },
  5:  { correct: 2, expl: "mockReturnValue(val) configure le retour du mock. mockReturnValueOnce pour un seul appel. Pour les Promises : mockResolvedValue(val) ou mockRejectedValue(err)." },
  6:  { correct: 1, expl: "mockResolvedValue(data) est le raccourci pour mockImplementation(() => Promise.resolve(data)). Pour simuler une erreur async : mockRejectedValue(new Error('...')). " },
  7:  { correct: 1, expl: "vi.useFakeTimers() remplace setTimeout/setInterval/Date par des implémentations contrôlables. vi.advanceTimersByTime(1000) simule 1 seconde instantanément." },
  8:  { correct: 2, expl: "spy.mockRestore() restaure l'implémentation originale. À appeler dans afterEach pour éviter la pollution entre tests. vi.restoreAllMocks() restaure tous les spies." },
  9:  { correct: 1, expl: "MSW intercepte les requêtes fetch/XHR au niveau réseau. Les tests font de vraies requêtes HTTP, MSW les intercepte — plus réaliste que mocker fetch directement." },
  10: { correct: 1, expl: "toHaveBeenCalledWith(arg1, arg2) vérifie les arguments du dernier appel. toHaveBeenNthCalledWith(n, ...) pour le Nème appel. Supporte les matchers asymétriques." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'te03';
  const ans = ANSWERS_TE03[exNum];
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
