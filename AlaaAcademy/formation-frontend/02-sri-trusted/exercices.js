/* Formation Sécurité Frontend — F02 SRI & Trusted Types — Exercices */
const ANSWERS_F02 = {
  1: { correct: 2, expl: "SRI (Subresource Integrity) vérifie l'intégrité cryptographique d'une ressource chargée depuis un CDN tiers. Si le fichier est modifié, le navigateur refuse de l'exécuter." },
  2: { correct: 1, expl: "sha384 est l'algorithme recommandé pour SRI — il offre un bon compromis sécurité/longueur. sha256 est acceptable, sha512 pour haute sécurité." },
  3: { correct: 3, expl: "L'attribut crossorigin='anonymous' est obligatoire pour SRI. Sans lui, le navigateur ne peut pas lire le contenu de la ressource pour vérifier l'intégrité (CORS policy)." },
  4: { correct: 0, expl: "La valeur de l'attribut integrity est préfixée par l'algorithme suivi d'un tiret : 'sha384-[base64hash]'. Le navigateur calcule le hash de la ressource reçue et compare." },
  5: { correct: 2, expl: "Trusted Types bloque les DOM XSS en empêchant l'affectation de chaînes brutes à des sinks dangereux comme innerHTML. La page lève une TypeError si la valeur n'est pas un objet Trusted." },
  6: { correct: 1, expl: "La directive CSP 'require-trusted-types-for script' active Trusted Types pour les sinks JavaScript (innerHTML, document.write, eval, etc.)." },
  7: { correct: 0, expl: "trustedTypes.createPolicy('myPolicy', {...}) crée une politique nommée. La politique 'default' intercepte les affectations non wrappées — utile pour migrer du code legacy." },
  8: { correct: 3, expl: "element.textContent = userInput est toujours sûr car textContent échappe automatiquement les caractères HTML. Contrairement à innerHTML, il ne parse pas le HTML." },
  9: { correct: 2, expl: "DOMPurify est la bibliothèque de sanitisation de référence pour le frontend. Elle nettoie le HTML fourni par l'utilisateur en supprimant les éléments et attributs dangereux." },
  10: { correct: 1, expl: "eval(userInput) est un sink Trusted Types dangereux car il permet l'exécution de code arbitraire. Avec Trusted Types activé, cela lève une TypeError sauf via une politique explicite." }
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 'f02';
  const ans = ANSWERS_F02[exNum];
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
