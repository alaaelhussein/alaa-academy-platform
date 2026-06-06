const ANSWERS_TE01 = {
  1:  { correct: 2, expl: "Les tests unitaires testent une seule unité en isolation, sans I/O ni réseau — ils s'exécutent en millisecondes. Les E2E sont les plus lents car ils lancent un vrai navigateur." },
  2:  { correct: 1, expl: "AAA = Arrange (préparer données/mocks), Act (appeler le code testé), Assert (vérifier le résultat). Ce pattern rend les tests lisibles et structurés." },
  3:  { correct: 1, expl: "Vitest est un outil de développement (devDependency). On l'installe avec --save-dev (-D) car il ne doit pas être embarqué en production." },
  4:  { correct: 2, expl: "vitest.config.ts (ou vitest.config.js) configure Vitest. Il peut aussi être intégré dans vite.config.ts sous la clé 'test'." },
  5:  { correct: 2, expl: "Un test = une assertion principale. Si un test échoue, on sait exactement ce qui ne va pas. Plusieurs assertions dans un test rendent le diagnostic difficile." },
  6:  { correct: 2, expl: "Les tests d'intégration vérifient que plusieurs modules fonctionnent ensemble (ex: service + base de données), pas en isolation comme les tests unitaires." },
  7:  { correct: 1, expl: "Les tests E2E (End-to-End) simulent un utilisateur réel naviguant dans l'application, de l'interface jusqu'à la base de données." },
  8:  { correct: 2, expl: "Un test doit être déterministe : même résultat à chaque exécution. Les flaky tests (parfois verts, parfois rouges) sont très coûteux à déboguer." },
  9:  { correct: 3, expl: "Cypress est l'outil E2E moderne de référence. Il s'exécute dans le navigateur, offre le time-travel debugging et des screenshots automatiques en cas d'échec." },
  10: { correct: 2, expl: "toBe utilise Object.is() pour une égalité stricte — équivalent à ===. Pour les objets, utiliser toEqual (égalité profonde). toBe(42) passe pour 42 mais pas pour '42'." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'te01';
  const ans = ANSWERS_TE01[exNum];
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
