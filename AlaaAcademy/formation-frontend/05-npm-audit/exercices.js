/* Formation Sécurité Frontend — F05 npm Audit — Exercices */
const ANSWERS_F05 = {
  1: { correct: 2, expl: "npm audit analyse le package-lock.json et interroge la base de données de vulnérabilités npm pour détecter les packages avec des CVE connues." },
  2: { correct: 0, expl: "npm audit fix tente de corriger automatiquement les vulnérabilités en mettant à jour les packages vers des versions patchées. --force force les mises à jour majeures (risque de breaking changes)." },
  3: { correct: 3, expl: "Le package-lock.json contient le hash d'intégrité (format SRI sha512) de chaque package. npm vérifie ce hash lors de npm ci pour détecter toute altération." },
  4: { correct: 1, expl: "npm ci est la commande pour les environnements CI/CD — elle exige que package-lock.json soit en sync avec package.json et échoue si ce n'est pas le cas. npm install peut modifier le lockfile." },
  5: { correct: 2, expl: "Le typosquatting consiste à publier un package malveillant avec un nom proche du package légitime (lodash vs lodaash). L'erreur de frappe amène les développeurs à installer le mauvais package." },
  6: { correct: 0, expl: "L'attaque Dependency Confusion exploite le fait que npm priorise les packages publics sur les privés si un package public du même nom existe avec une version supérieure." },
  7: { correct: 3, expl: "Les scripts postinstall s'exécutent automatiquement lors de npm install. Un package malveillant peut utiliser ce mécanisme pour voler des variables d'environnement, des tokens, etc." },
  8: { correct: 1, expl: "Un CVE (Common Vulnerabilities and Exposures) est un identifiant standardisé pour les vulnérabilités connues, au format CVE-ANNÉE-NUMÉRO (ex: CVE-2021-44228 = Log4Shell)." },
  9: { correct: 2, expl: "Une vulnérabilité Critical (CVSS 9.0-10.0) doit être corrigée immédiatement — dans les heures ou jours. High dans les 7 jours, Moderate dans les 30 jours." },
  10: { correct: 0, expl: "Dependabot (GitHub) et Renovate Bot créent automatiquement des pull requests pour mettre à jour les dépendances vulnérables. Ils s'intègrent directement dans le workflow CI/CD." }
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'f05';
  const ans = ANSWERS_F05[exNum];
  if (!ans) return;
  const card = document.getElementById(prefix + '-ex' + exNum);
  const fb = document.getElementById(prefix + '-fb' + exNum);
  if (!card || !fb) return;

  const opts = card.querySelectorAll('.qcm-opt');
  opts.forEach((opt, i) => {
    opt.classList.remove('selected', 'correct', 'wrong');
    opt.style.pointerEvents = 'none';
    if (i === ans.correct) opt.classList.add('correct');
    else if (i === chosenIdx) opt.classList.add('wrong');
  });

  const ok = chosenIdx === ans.correct;
  fb.textContent = (ok ? '✓ ' : '✗ ') + ans.expl;
  fb.className = 'feedback show ' + (ok ? 'ok' : 'err');
  card.classList.remove('correct', 'wrong');
  card.classList.add(ok ? 'correct' : 'wrong');
}
