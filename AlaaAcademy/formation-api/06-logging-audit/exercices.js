// B06 — Logging sécurisé & Audit — Exercices

const ANSWERS = {
  1: { correct: 2, expl: "OWASP A09 (2021) est 'Security Logging and Monitoring Failures'. Sans logs adéquats, les attaques passent inaperçues des heures voire des semaines." },
  2: { correct: 1, expl: "Le mot de passe en clair ne doit JAMAIS être loggé. userId + action + IP est la bonne granularité pour les évènements d'authentification." },
  3: { correct: 0, expl: "warn est le niveau approprié pour une tentative de login échouée : c'est suspect mais pas encore une erreur système. error est réservé aux défaillances techniques." },
  4: { correct: 1, expl: "pino.redact supprime automatiquement les champs sensibles des logs JSON avant écriture. C'est plus fiable qu'une suppression manuelle dans le code." },
  5: { correct: 1, expl: "5+ 401 depuis la même IP en 15 minutes est un indicateur fort de brute force. La réponse doit être : block IP temporaire + alerte + log sécurité." },
  6: { correct: 3, expl: "Les logs d'audit de sécurité (accès, modifications) doivent être conservés 12 mois minimum pour la conformité RGPD/PCI-DSS, et jusqu'à 7 ans pour la comptabilité." },
  7: { correct: 0, expl: "Un attaquant peut injecter \\n dans ses inputs pour créer de faux logs (ex: 'alice\\n[INFO] admin logged in'). Il faut toujours encoder/échapper les inputs avant de les logger." },
  8: { correct: 2, expl: "Les logs doivent être centralisés sur un système séparé (SIEM, ELK, Loki). Si un attaquant compromet le serveur et peut modifier les logs locaux, il peut effacer ses traces." },
  9: { correct: 1, expl: "Elasticsearch (stockage/index) + Logstash (ingestion/transform) + Kibana (visualisation/alertes) forment la stack ELK standard pour le log management." },
  10: { correct: 3, expl: "Un log d'audit complet inclut : qui (userId/IP), quoi (action+ressource), quand (timestamp), comment (méthode), pourquoi (résultat/raison). L'avant/après est essentiel pour les modifications." },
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
