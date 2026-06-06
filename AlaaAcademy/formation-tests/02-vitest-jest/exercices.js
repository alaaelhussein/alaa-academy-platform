const ANSWERS_TE02 = {
  1:  { correct: 1, expl: "toBe utilise ===, donc deux objets différents avec les mêmes valeurs ne passent pas. toEqual compare récursivement les propriétés — pour les objets, toEqual est presque toujours le bon choix." },
  2:  { correct: 0, expl: "expect(() => fn()).toThrow() vérifie qu'une exception est lancée. On peut préciser : toThrow('message') ou toThrow(TypeError). Attention : la fonction doit être wrappée dans une arrow function." },
  3:  { correct: 1, expl: "L'ordre est : beforeAll (une fois) → [beforeEach → test → afterEach] × N → afterAll (une fois). Les hooks beforeAll/afterAll encadrent toute la suite describe." },
  4:  { correct: 1, expl: "Les tests peuvent être async : it('test', async () => { const result = await myFn(); expect(result).toBe(...) }). Vitest attend automatiquement la résolution de la Promise." },
  5:  { correct: 1, expl: "vitest --update (ou -u) met à jour les fichiers .snap existants. À faire après une modification intentionnelle de l'output — jamais en aveugle sans vérifier les changements." },
  6:  { correct: 1, expl: "beforeEach s'exécute avant CHAQUE test de la suite — idéal pour réinitialiser l'état (reset des mocks, nouvelles instances). Garantit l'isolation entre les tests." },
  7:  { correct: 0, expl: "toContain vérifie qu'un tableau contient un élément (===) ou qu'une chaîne contient une sous-chaîne. Pour des objets dans un tableau, utiliser toContainEqual (égalité profonde)." },
  8:  { correct: 1, expl: "toMatchSnapshot() sérialise la valeur et la compare à un fichier .snap. Idéal pour les composants UI et réponses API complexes. Mettre à jour avec --update-snapshots après un changement voulu." },
  9:  { correct: 1, expl: "describe('NomGroupe', () => { ... }) crée une suite de tests. Le nom describe + nom du test forme le titre complet affiché. On peut imbriquer les describe pour plus de clarté." },
  10: { correct: 1, expl: "toHaveBeenCalledTimes(N) vérifie le nombre EXACT d'appels. Combiné avec vi.fn() ou vi.spyOn() pour surveiller les appels à une fonction mockée." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'te02';
  const ans = ANSWERS_TE02[exNum];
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
