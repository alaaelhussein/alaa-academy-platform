const ANSWERS_T08 = {
  1:  { correct: 1, expl: "@types/node fournit les types pour les modules Node.js natifs (fs, path, process, etc.). Sans lui, TS ne reconnaît pas process.env, require, __dirname, etc." },
  2:  { correct: 0, expl: "Request<Params, ResBody, ReqBody, Query> est le type générique de Express. On peut préciser les types des params URL, du body de la réponse, du body de la requête et des query strings." },
  3:  { correct: 3, expl: "tsx (ou ts-node) permet d'exécuter les fichiers .ts directement sans étape de compilation. tsx est plus rapide car basé sur esbuild. Idéal pour le développement." },
  4:  { correct: 2, expl: "z.infer<typeof Schema> extrait le type TypeScript d'un schéma Zod. Cela évite de dupliquer les définitions : une seule source de vérité pour la validation ET les types." },
  5:  { correct: 1, expl: "declare namespace Express + interface Request permet d'augmenter le type Express.Request pour ajouter des propriétés comme user, session, etc. sans modifier les types officiels." },
  6:  { correct: 0, expl: "NextFunction est le type du paramètre next() dans un middleware Express. Il est fourni par @types/express. Le handler doit appeler next() pour passer au middleware suivant." },
  7:  { correct: 2, expl: "Prisma génère automatiquement les types TypeScript depuis le schéma prisma/schema.prisma après npx prisma generate. Les types sont dans @prisma/client." },
  8:  { correct: 3, expl: "z.coerce.number() tente de convertir la valeur en number. Utile pour les variables d'environnement qui sont toujours des strings : PORT='3000' devient 3000 (number)." },
  9:  { correct: 1, expl: "ReturnType<typeof prisma.user.findUnique> extrait le type de retour. Utile pour typer les fonctions qui wrappent les appels Prisma sans dupliquer les types." },
  10: { correct: 0, expl: "process.env est de type { [key: string]: string | undefined } — toutes les valeurs sont string | undefined. Zod avec z.object().parse(process.env) les valide et les rend obligatoires ou optionnels selon le schéma." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 't08';
  const ans = ANSWERS_T08[exNum];
  if (!ans) return;
  const card = document.getElementById(`${prefix}-ex${exNum}`);
  const fb   = document.getElementById(`${prefix}-fb${exNum}`);
  if (!card || !fb) return;
  const opts = card.querySelectorAll('.qcm-opt');
  opts.forEach((opt, i) => {
    opt.classList.remove('selected-correct','selected-wrong','show-correct','disabled');
    opt.classList.add('disabled');
    if (i === ans.correct) opt.classList.add('show-correct');
    if (i === chosenIdx && chosenIdx !== ans.correct) opt.classList.add('selected-wrong');
    if (i === chosenIdx && chosenIdx === ans.correct) opt.classList.add('selected-correct');
  });
  const ok = chosenIdx === ans.correct;
  card.classList.add(ok ? 'correct' : 'wrong');
  fb.className = `qcm-feedback ${ok ? 'ok' : 'ko'}`;
  fb.textContent = (ok ? '✓ ' : '✗ ') + ans.expl;
}
