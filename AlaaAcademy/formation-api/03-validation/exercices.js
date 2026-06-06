// B03 — Validation des entrées — Exercices

const ANSWERS = {
  1: { correct: 2, expl: "req.body.role peut contenir 'admin' — mass assignment attack. Il faut utiliser une whitelist des champs autorisés ou Joi avec .valid('user','editor')." },
  2: { correct: 1, expl: "abortEarly: false retourne toutes les erreurs en une fois (meilleure UX). stripUnknown: true supprime les champs non définis dans le schéma (protection mass assignment)." },
  3: { correct: 0, expl: "Joi.string().email().required() valide le format email et le rend obligatoire. .alphanum() refuserait les @ et . nécessaires dans un email." },
  4: { correct: 1, expl: "La sanitisation HTML (DOMPurify) nettoie les balises dangereuses mais ne transforme pas le format. La validation rejette/accepte — les deux sont complémentaires." },
  5: { correct: 2, expl: "La validation côté client peut toujours être contournée via curl, Postman, ou la console navigateur. Le serveur DOIT valider indépendamment." },
  6: { correct: 0, expl: "safeParse() retourne { success, data, error } sans lever d'exception — parfait pour les handlers Express. parse() lève une ZodError si invalide." },
  7: { correct: 1, expl: "Joi.number().integer().positive() accepte seulement les entiers positifs, bloquant les UUIDs malformés, les négatifs (-1), et les path traversal (../etc)." },
  8: { correct: 2, expl: "Les requêtes préparées (paramètres bindés) sont la seule vraie protection contre l'injection SQL — la sanitisation de chaîne peut être contournée. Les deux se complètent." },
  9: { correct: 1, expl: "Valider AVANT de traiter, puis sanitiser AVANT de stocker/afficher. Valider permet de rejeter tôt; sanitiser prépare la donnée pour son usage final." },
  10: { correct: 3, expl: "Un payload de 100MB peut saturer la mémoire du serveur. Il faut limiter avec express.json({ limit: '10kb' }) ou bodyParser.json({ limit: '1mb' })." },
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
