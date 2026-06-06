// B02 — Rate Limiting — Exercices

const ANSWERS = {
  1: { correct: 1, expl: "Fixed Window : la nouvelle fenêtre démarre à 00:01:00. Le client peut envoyer 10 nouvelles requêtes immédiatement. C'est la vulnérabilité des fenêtres fixes (burst en transition)." },
  2: { correct: 1, expl: "Token bucket : 5 secondes × 1 token/sec = 5 tokens rechargés. Le client peut envoyer 5 requêtes. Il faut 10 secondes pour recharger complètement." },
  3: { correct: 1, expl: "Sliding Window par email+IP avec skipSuccessfulRequests est optimal : précis, ne pénalise pas les connexions légitimes, lié à l'identité et pas seulement à l'IP." },
  4: { correct: 1, expl: "Token Bucket autorise les bursts légitimes (rafraîchissement de page) tout en protégeant contre le scraping continu. Idéal pour les API publiques." },
  5: { correct: 1, expl: "windowMs=1000ms = 1 seconde, max=10000. Ça autorise 10 000 req/sec = 600 000/min. C'est une non-protection complète. La fenêtre devrait être d'au moins 1 minute." },
  6: { correct: 1, expl: "3 req/heure par email+IP pour un reset de mot de passe : empêche l'abus de l'envoi d'emails en masse tout en permettant 3 tentatives légitimes si l'email n'arrive pas." },
  7: { correct: 0, expl: "/login doit être le plus restrictif (brute force), /api/data modéré, /public/docs le plus permissif. La classification (plus restrictif → plus permissif) est /login < /api/data < /docs." },
  8: { correct: 1, expl: "req.user.id (issu du JWT décodé) identifie l'utilisateur indépendamment de son IP. Un utilisateur sur mobile change d'IP souvent — la clé par user ID est plus équitable." },
  9: { correct: 1, expl: "Derrière un proxy, req.ip = adresse du proxy. app.set('trust proxy', 1) dit à Express de faire confiance au header X-Forwarded-For ajouté par Nginx avec la vraie IP client." },
  10: { correct: 2, expl: "429 Too Many Requests est le code standard (RFC 6585). Il doit être accompagné du header Retry-After indiquant quand réessayer." },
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
