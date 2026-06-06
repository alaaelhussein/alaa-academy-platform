const ANSWERS_T04 = {
  1:  { correct: 2, expl: "private rend la propriété accessible uniquement dans la classe elle-même. protected l'expose aussi aux sous-classes. public est le défaut — accessible partout." },
  2:  { correct: 0, expl: "Les parameter properties permettent de déclarer ET initialiser les propriétés directement dans le constructeur : constructor(public name: string) remplace 3 lignes." },
  3:  { correct: 1, expl: "abstract class ne peut pas être instanciée directement (new Shape() interdit). Elle sert de base avec des méthodes abstraites que les sous-classes doivent implémenter." },
  4:  { correct: 3, expl: "implements vérifie que la classe respecte le contrat d'une interface. La classe doit implémenter toutes les méthodes et propriétés de l'interface." },
  5:  { correct: 2, expl: "super() appelle le constructeur de la classe parente. Il est obligatoire dans le constructeur d'une sous-classe et doit être appelé avant d'accéder à this." },
  6:  { correct: 0, expl: "Les getters/setters permettent de contrôler l'accès aux propriétés privées. Le setter peut valider la valeur avant de l'assigner (ex: vérifier une borne min/max)." },
  7:  { correct: 1, expl: "static permet d'accéder à une propriété ou méthode sans instancier la classe : MathUtils.clamp(). Elle n'a pas accès à this (pas d'instance)." },
  8:  { correct: 3, expl: "Le pattern Singleton utilise un constructeur private pour empêcher new, et une méthode static getInstance() qui crée l'instance uniquement la première fois." },
  9:  { correct: 2, expl: "readonly dans une classe empêche la réassignation après construction. La propriété peut être initialisée dans le constructeur mais pas modifiée ensuite." },
  10: { correct: 0, expl: "Une classe peut implémenter plusieurs interfaces avec une virgule : class Foo implements Bar, Baz. Elle doit respecter tous les contrats de toutes les interfaces." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 't04';
  const ans = ANSWERS_T04[exNum];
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
