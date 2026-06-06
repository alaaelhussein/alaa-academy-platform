/* Formation Sécurité Frontend — F04 Clickjacking & CORS — Exercices */
const ANSWERS_F04 = {
  1: { correct: 1, expl: "Le clickjacking utilise une iframe transparente superposée pour tromper l'utilisateur. La victime croit cliquer sur un élément visible (leurre) mais clique sur la page cible dans l'iframe." },
  2: { correct: 0, expl: "X-Frame-Options: DENY interdit tout embedding de la page dans une iframe — quelle que soit l'origine. SAMEORIGIN l'autorise pour la même origine uniquement." },
  3: { correct: 3, expl: "frame-ancestors est une directive CSP qui remplace X-Frame-Options. Elle est plus flexible (supporte les listes de domaines et wildcards) et est prioritaire quand les deux sont présents." },
  4: { correct: 2, expl: "La Same-Origin Policy empêche le JavaScript d'une page d'envoyer des requêtes cross-origin par défaut. CORS est le mécanisme officiel pour assouplir cette restriction de manière contrôlée." },
  5: { correct: 1, expl: "L'origine est définie par : schéma (http/https) + hôte (domaine) + port. Deux URLs avec des ports différents (443 vs 8080) n'ont pas la même origine." },
  6: { correct: 0, expl: "Access-Control-Allow-Origin est l'en-tête de réponse qui indique quelle origine est autorisée à lire la ressource. Il peut valoir une origine spécifique ou * (wildcard)." },
  7: { correct: 3, expl: "Une requête preflight OPTIONS est envoyée par le navigateur avant les requêtes non simples (méthodes non GET/POST, headers personnalisés comme Authorization). Le serveur répond avec les règles CORS." },
  8: { correct: 2, expl: "Avec credentials: 'include', le serveur DOIT spécifier une origine exacte dans Access-Control-Allow-Origin — il ne peut pas utiliser *. Et doit aussi envoyer Access-Control-Allow-Credentials: true." },
  9: { correct: 1, expl: "Réfléchir l'Origin sans validation est équivalent à Access-Control-Allow-Origin: * — tout domaine peut lire les données. Il faut valider l'origine via une liste blanche stricte." },
  10: { correct: 0, expl: "Autoriser l'origine 'null' dans CORS est dangereux — un fichier HTML local (file://) a l'origine null. Un attaquant peut créer une page HTML locale pour envoyer des requêtes avec Origin: null." }
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'f04';
  const ans = ANSWERS_F04[exNum];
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
