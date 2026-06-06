/* Formation Sécurité Frontend — F01 CSP — Exercices */
const ANSWERS_F01 = {
  1: { correct: 1, expl: "Content-Security-Policy est l'en-tête HTTP standard pour déclarer une politique de sécurité. La balise meta n'accepte pas report-uri et s'applique après le parsing HTML." },
  2: { correct: 2, expl: "'unsafe-inline' neutralise complètement la protection CSP contre les XSS inline. C'est la valeur à éviter absolument dans script-src." },
  3: { correct: 0, expl: "default-src 'self' bloque le CDN tiers non listé. Pour autoriser cdn.example.com, il faut l'ajouter explicitement : script-src 'self' https://cdn.example.com" },
  4: { correct: 3, expl: "Le nonce doit être cryptographiquement aléatoire, d'au moins 128 bits, et régénéré à chaque requête HTTP. Un nonce statique est aussi dangereux que 'unsafe-inline'." },
  5: { correct: 1, expl: "Content-Security-Policy-Report-Only permet d'observer les violations sans bloquer les ressources. C'est la stratégie recommandée avant un déploiement en production." },
  6: { correct: 2, expl: "object-src 'none' est essentiel car les plugins (Flash, PDF) peuvent exécuter du code arbitraire contournant le reste de la politique CSP." },
  7: { correct: 0, expl: "frame-ancestors 'none' interdit tout embedding de la page dans une iframe — c'est la directive anti-clickjacking dans CSP. X-Frame-Options: DENY a le même effet mais frame-ancestors est prioritaire." },
  8: { correct: 3, expl: "'strict-dynamic' permet à un script approuvé (par nonce/hash) de charger dynamiquement d'autres scripts. Cela simplifie la gestion des frameworks modernes." },
  9: { correct: 1, expl: "Le hash se calcule sur le contenu exact du script (sha256/sha384/sha512), encodé en base64. La moindre modification du contenu invalide le hash." },
  10: { correct: 2, expl: "base-uri 'self' empêche l'injection d'une balise <base href='https://evil.com'> qui redirigerait toutes les URLs relatives vers un domaine malveillant." }
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'f01';
  const ans = ANSWERS_F01[exNum];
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
