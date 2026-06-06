// B01 — Headers HTTP & Helmet — Exercices

const ANSWERS = {
  1: { correct: 1, expl: "Content-Security-Policy est absent — c'est le header le plus puissant contre le XSS. X-Powered-By devrait aussi être supprimé (fingerprinting)." },
  2: { correct: 1, expl: "Sans nosniff, le navigateur peut interpréter un fichier image uploadé comme JavaScript si son contenu ressemble à du code (MIME sniffing)." },
  3: { correct: 1, expl: "X-Powered-By: Express révèle la technologie serveur, facilitant le ciblage par des attaquants. Helmet le supprime automatiquement avec hidePoweredBy." },
  4: { correct: 1, expl: "Désactiver CSP, HSTS et frameguard enlève les 3 protections fondamentales. C'est pire qu'un Helmet sans configuration." },
  5: { correct: 2, expl: "Helmet doit être le premier middleware pour s'assurer que tous les headers de sécurité sont définis avant que les routes ne traitent les requêtes." },
  6: { correct: 1, expl: "Une API REST pure n'a pas de contexte de chargement navigateur, donc default-src 'none' est optimal. Helmet/CSP s'applique quand même aux réponses." },
  7: { correct: 1, expl: "script-src 'self' https://cdn.jsdelivr.net autorise les scripts de votre domaine ET du CDN spécifié, sans ouvrir à toutes les sources." },
  8: { correct: 2, expl: "max-age=31536000 (1 an) + includeSubDomains + preload donne le score maximal. Le preload inscrit le domaine dans la liste préchargée des navigateurs." },
  9: { correct: 2, expl: "strict-origin-when-cross-origin envoie l'URL complète en intra-site mais seulement l'origine (domaine) en cross-site — le code promo reste masqué pour les partenaires." },
  10: { correct: 2, expl: "Les parenthèses vides () signifient 'aucune origine autorisée', ce qui désactive complètement ces fonctionnalités pour votre page et toutes ses iframes." },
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
