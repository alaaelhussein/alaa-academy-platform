const ANSWERS_TE06 = {
  1:  { correct: 1, expl: "Les 4 métriques : Statements (expressions exécutées), Branches (chemins if/else couverts), Functions (fonctions appelées), Lines (lignes source couvertes)." },
  2:  { correct: 1, expl: "vitest --coverage (ou vitest run --coverage) génère un rapport. Le provider est 'v8' par défaut. Installer @vitest/coverage-v8 ou @vitest/coverage-istanbul." },
  3:  { correct: 2, expl: "80% est souvent cité comme objectif raisonnable. 100% peut créer des tests artificiels. L'important est la qualité des tests, pas le compteur." },
  4:  { correct: 1, expl: "Une branche = un chemin dans un if/else, switch, ternaire, ||, &&. Si le else n'est jamais testé, la branche else est non couverte. C'est souvent là que se cachent les bugs." },
  5:  { correct: 2, expl: "Dans vitest.config.ts : test: { coverage: { thresholds: { lines: 80, branches: 75 } } }. Si un seuil n'est pas atteint, vitest exit code 1 — bloque le CI." },
  6:  { correct: 1, expl: "'jobs' définit les jobs (ex: test), et 'steps' dans un job définit les étapes séquentielles (checkout, setup node, install, test, upload artifacts)." },
  7:  { correct: 1, expl: "actions/upload-artifact@v3 uploade des fichiers (coverage/lcov.info) en artefact. On peut ensuite l'envoyer à Codecov avec codecov/codecov-action." },
  8:  { correct: 1, expl: "on: push: branches: [main] déclenche le workflow à chaque push sur main. On peut combiner : push sur main + pull_request sur n'importe quelle branche." },
  9:  { correct: 1, expl: "Un quality gate (SonarQube, Codecov) définit des règles : coverage > 80%, pas de nouvelles vulnérabilités. Si non respecté, le merge de PR est bloqué automatiquement." },
  10: { correct: 1, expl: "Chercher 100% à tout prix produit des tests superficiels qui couvrent des lignes sans valeur métier. Mieux vaut 80% de tests utiles que 100% incluant des tests artificiels." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'te06';
  const ans = ANSWERS_TE06[exNum];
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
