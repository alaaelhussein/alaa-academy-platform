const ANSWERS_TE04 = {
  1:  { correct: 1, expl: "La bonne pratique Cypress est d'utiliser des attributs data-testid dédiés aux tests. Les sélecteurs CSS/classes peuvent changer sans casser les tests." },
  2:  { correct: 2, expl: "cy.get() sélectionne l'élément, .type() simule la frappe caractère par caractère. Supporte les touches spéciales : .type('{enter}'), .type('{backspace}')." },
  3:  { correct: 1, expl: "cy.intercept('GET', '/api/users', { fixture: 'users.json' }) intercepte les requêtes et retourne les données du fixture. Essentiel pour tester les états loading/error." },
  4:  { correct: 1, expl: ".should('be.visible') vérifie que l'élément existe ET est visible (pas display:none, opacity:0, hors viewport). Plus strict que .should('exist')." },
  5:  { correct: 1, expl: "Cypress réessaie automatiquement les commandes jusqu'à 4 secondes. cy.get() attend que l'élément existe. Éviter cy.wait(N) avec délai fixe — fragile et lent." },
  6:  { correct: 1, expl: "Les fixtures sont des fichiers JSON dans cypress/fixtures/. cy.fixture('users.json') charge le fichier. Idéal pour les données de mock cohérentes entre plusieurs tests." },
  7:  { correct: 2, expl: "cy.visit(url) navigue vers l'URL. Peut être relative (/page) si baseUrl est configuré dans cypress.config.js. Cypress attend que la page soit chargée avant de continuer." },
  8:  { correct: 1, expl: "Cypress.Commands.add('login', ...) dans cypress/support/commands.js. Ces commandes sont disponibles via cy.login() dans tous les tests. Évite la duplication de code." },
  9:  { correct: 1, expl: ".should('have.length', N) vérifie que la sélection cy.get() retourne exactement N éléments. Utile pour les listes, tableaux, résultats de recherche." },
  10: { correct: 2, expl: "Les data-testid sont stables — ils ne changent pas quand on refactorise le CSS ou le HTML. Les classes ont un but design, pas test. data-cy ou data-testid sont les conventions." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'te04';
  const ans = ANSWERS_TE04[exNum];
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
