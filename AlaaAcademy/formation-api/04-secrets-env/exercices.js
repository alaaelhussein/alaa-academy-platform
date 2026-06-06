// B04 — Secrets & Variables d'env — Exercices

const ANSWERS = {
  1: { correct: 2, expl: "process.env.JWT_SECRET accède à la variable d'environnement sans l'exposer dans le code. Les deux autres hardcodent la valeur dans le source." },
  2: { correct: 1, expl: "Un .env commité reste dans l'historique git pour toujours — même après suppression. git rm et git rebase ne nettoient pas l'historique complet. Il faut un git filter-branch ou BFG Repo Cleaner, puis révoquer les secrets." },
  3: { correct: 2, expl: ".env.example (sans valeurs réelles) est commité pour documenter les variables nécessaires. .env (avec les vraies valeurs) reste dans .gitignore." },
  4: { correct: 3, expl: "Loguer le contenu de req.headers peut exposer des Bearer tokens, cookies, clés d'API. Les headers doivent être sanitisés (suppression Authorization, Cookie) avant tout log." },
  5: { correct: 0, expl: "Les variables d'environnement plateforme sont injectées directement — pas de fichier .env nécessaire. C'est plus sûr car elles ne transitent pas par le système de fichiers." },
  6: { correct: 1, expl: "Après une exposition accidentelle, la SEULE action correcte est de révoquer et régénérer immédiatement le secret. Modifier le code ne résout pas l'exposition passée — quelqu'un a pu le copier dans la seconde." },
  7: { correct: 2, expl: "dotenv doit être chargé en PREMIER, avant tout require qui pourrait accéder à process.env. Un import ESM avant dotenv.config() peut lire des variables non encore définies." },
  8: { correct: 1, expl: "process.env.DB_PASSWORD === undefined est la vérification correcte. Les autres formes confondent les valeurs falsy (0, '') avec l'absence, ce qui peut laisser passer des configs incomplètes." },
  9: { correct: 3, expl: "Des secrets différents par environnement sont essentiels : si la DB de staging est compromise, la prod n'est pas affectée. La réutilisation d'un secret partage le rayon d'explosion entre envs." },
  10: { correct: 0, expl: "git-secrets, truffleHog et gitleaks analysent l'historique git pour détecter les secrets exposés, même dans des commits anciens. Ils peuvent être intégrés dans les pre-commit hooks CI/CD." },
};

let score = 0;
const answered = {};

function check(exNum, chosenIdx, prefix) {
  if (answered[exNum]) return;
  answered[exNum] = true;

  const ans = ANSWERS[exNum];
  const correct = ans.correct === chosenIdx;
  if (correct) score++;

  const opts = document.querySelectorAll(`#${prefix}-opts .opt-btn`);
  opts.forEach((btn, i) => {
    btn.disabled = true;
    if (i === ans.correct) btn.classList.add('correct');
    else if (i === chosenIdx && !correct) btn.classList.add('incorrect');
    else btn.classList.add('neutral');
  });

  const fb = document.getElementById(`${prefix}-fb`);
  fb.className = `feedback visible ${correct ? 'ok' : 'ko'}`;
  fb.textContent = (correct ? '✓ ' : '✗ ') + ans.expl;

  document.getElementById('score').textContent = score;
}
