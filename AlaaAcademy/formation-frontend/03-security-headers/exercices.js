/* Formation Sécurité Frontend — F03 Security Headers — Exercices */
const ANSWERS_F03 = {
  1: { correct: 0, expl: "Strict-Transport-Security force le navigateur à n'utiliser que HTTPS pour le domaine pendant max-age secondes. Il protège contre les attaques de downgrade HTTP." },
  2: { correct: 2, expl: "max-age=31536000 correspond à 1 an (en secondes). La valeur recommandée pour HSTS est d'au moins 6 mois, idéalement 1-2 ans pour une protection robuste." },
  3: { correct: 1, expl: "X-Content-Type-Options: nosniff désactive le MIME sniffing — le navigateur respecte strictement le Content-Type déclaré et n'essaie pas de deviner le type réel." },
  4: { correct: 3, expl: "strict-origin-when-cross-origin est le meilleur compromis : URL complète pour les requêtes same-origin (analytics), seulement l'origine pour les requêtes cross-origin." },
  5: { correct: 0, expl: "Permissions-Policy (anciennement Feature-Policy) contrôle quelles APIs du navigateur (caméra, micro, géoloc) sont accessibles par la page et les iframes embarquées." },
  6: { correct: 2, expl: "camera=() avec des parenthèses vides désactive complètement l'accès à la caméra pour la page et toutes ses iframes. camera=(self) l'autoriserait pour la page seulement." },
  7: { correct: 1, expl: "HSTS ne protège pas la première connexion d'un nouvel utilisateur si elle se fait en HTTP. La liste preload (hstspreload.org) permet aux navigateurs de connaître HSTS avant le premier accès." },
  8: { correct: 3, expl: "Cross-Origin-Opener-Policy: same-origin isole la page des autres onglets cross-origin, protégeant contre les attaques Spectre qui accèdent à la mémoire via SharedArrayBuffer." },
  9: { correct: 0, expl: "securityheaders.com et observatory.mozilla.org permettent d'auditer les en-têtes de sécurité d'un site et d'obtenir un score A+ à F avec recommandations détaillées." },
  10: { correct: 2, expl: "Vary: Origin est essentiel quand on reflète l'origine dans Access-Control-Allow-Origin. Sans lui, un proxy cache peut servir une réponse avec une mauvaise valeur ACAO à une autre origine." }
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'f03';
  const ans = ANSWERS_F03[exNum];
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
