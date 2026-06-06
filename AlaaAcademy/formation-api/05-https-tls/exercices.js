// B05 — HTTPS & TLS — Exercices

const ANSWERS = {
  1: { correct: 1, expl: "TLS 1.3 est le seul standard moderne recommandé. TLS 1.0/1.1 sont dépréciés, SSL 3.0 est mort. La combinaison TLSv1.2+TLSv1.3 (avec cipher suites modernes) est acceptable." },
  2: { correct: 2, expl: "Let's Encrypt émet des certificats DV valables 90 jours. Le renouvellement automatique (certbot renew) doit être en place avant expiration." },
  3: { correct: 0, expl: "ECDHE (Elliptic Curve Diffie-Hellman Ephemeral) assure la Forward Secrecy — même si la clé privée est compromise ultérieurement, les sessions passées ne peuvent pas être déchiffrées." },
  4: { correct: 1, expl: "Mixed content actif (scripts, iframes, CSS chargés en HTTP depuis une page HTTPS) est bloqué par les navigateurs modernes. Les ressources passives (images) reçoivent un avertissement." },
  5: { correct: 2, expl: "OCSP Stapling permet au serveur de pré-vérifier son propre certificat et d'inclure la preuve de non-révocation dans le handshake TLS, évitant une requête DNS/OCSP supplémentaire du client." },
  6: { correct: 3, expl: "max-age=31536000 (1 an) + includeSubDomains + preload est la configuration HSTS maximale. Elle inscrit le domaine dans la liste preload des navigateurs." },
  7: { correct: 0, expl: "La redirection 301 (permanent) de HTTP vers HTTPS informe les clients et moteurs de recherche du changement permanent. Le navigateur met en cache cette redirection." },
  8: { correct: 1, expl: "Qualys SSL Labs évalue A+ pour TLS 1.3 uniquement, ou TLS 1.2+1.3 avec cipher suites modernes + HSTS preload. TLS 1.0/1.1 entraîne une note B ou inférieure." },
  9: { correct: 2, expl: "Les certificats EV (Extended Validation) impliquent une vérification approfondie de l'entité légale — noms, adresse, existence légale. Les CA mettent des semaines à les émettre." },
  10: { correct: 1, expl: "ssl_protocols TLSv1.2 TLSv1.3 est la configuration Nginx minimale recommandée pour 2024. TLSv1 et TLSv1.1 ne doivent plus apparaître." },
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
