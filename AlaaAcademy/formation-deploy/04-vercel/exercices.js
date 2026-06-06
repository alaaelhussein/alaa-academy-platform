/* W04 — Vercel : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Premier déploiement Vercel",
    consigne: "Lancez un déploiement Vercel interactif (preview) depuis le terminal.",
    starter: "",
    validation: (v) => /^vercel\s*$/.test(v.trim()),
    solution: "vercel",
    explication: "<code>vercel</code> seul lance un déploiement interactif. La première fois il configure le projet, ensuite il crée un déploiement de preview."
  },
  {
    id: 2,
    titre: "Déploiement production Vercel",
    consigne: "Déployez en production sur Vercel.",
    starter: "vercel ",
    validation: (v) => /vercel\s+--prod/.test(v.trim()),
    solution: "vercel --prod",
    explication: "<code>--prod</code> pousse en production et met à jour l'alias principal du projet. Sans ce flag, c'est une preview URL unique."
  },
  {
    id: 3,
    titre: "Serveur de développement Vercel",
    consigne: "Démarrez le serveur de développement local Vercel (avec fonctions serverless simulées).",
    starter: "vercel ",
    validation: (v) => /vercel\s+dev/.test(v.trim()),
    solution: "vercel dev",
    explication: "<code>vercel dev</code> démarre un serveur local qui simule l'environnement Vercel, y compris les serverless functions du dossier <code>api/</code>."
  },
  {
    id: 4,
    titre: "Ajouter une variable d'environnement",
    consigne: "Ajoutez la variable <code>API_KEY</code> pour l'environnement <code>production</code> via la CLI Vercel.",
    starter: "vercel env ",
    validation: (v) => /vercel\s+env\s+add\s+API_KEY\s+production/.test(v.trim()),
    solution: "vercel env add API_KEY production",
    explication: "<code>vercel env add</code> ajoute une variable d'environnement. Les environnements disponibles sont : <code>production</code>, <code>preview</code>, <code>development</code>."
  },
  {
    id: 5,
    titre: "Récupérer les variables d'env en local",
    consigne: "Téléchargez les variables d'environnement Vercel dans un fichier <code>.env.local</code>.",
    starter: "vercel env ",
    validation: (v) => /vercel\s+env\s+pull\s+\.env\.local/.test(v.trim()),
    solution: "vercel env pull .env.local",
    explication: "<code>vercel env pull</code> récupère toutes les variables définies dans Vercel et les écrit dans le fichier spécifié. Pratique pour le développement local."
  },
  {
    id: 6,
    titre: "vercel.json minimal",
    consigne: "Écrivez un fichier <code>vercel.json</code> minimal avec buildCommand, outputDirectory et framework pour un projet Vite.",
    starter: "{\n  ",
    validation: (v) => /buildCommand/.test(v) && /outputDirectory/.test(v) && /framework/.test(v) && /vite/.test(v),
    solution: '{\n  "buildCommand": "npm run build",\n  "outputDirectory": "dist",\n  "framework": "vite"\n}',
    explication: "<code>vercel.json</code> remplace les paramètres détectés automatiquement. <code>framework</code> indique à Vercel quel optimisateur utiliser."
  },
  {
    id: 7,
    titre: "Route SPA dans vercel.json",
    consigne: "Ajoutez une route SPA dans <code>vercel.json</code> qui redirige tout vers <code>/index.html</code>.",
    starter: '"routes": [\n  ',
    validation: (v) => /"src"\s*:\s*"\/(\.*)?"/.test(v) && /"dest"\s*:\s*"\/index\.html"/.test(v),
    solution: '"routes": [\n  { "src": "/(.*)", "dest": "/index.html" }\n]',
    explication: "Cette route catch-all est nécessaire pour les SPA. Toute URL qui ne correspond pas à un fichier existant renvoie <code>index.html</code>."
  },
  {
    id: 8,
    titre: "Serverless Function Vercel",
    consigne: "Écrivez une Serverless Function Vercel dans <code>api/hello.js</code> qui retourne <code>{message: 'Hello'}</code>.",
    starter: "export default function handler(req, res) {\n  ",
    validation: (v) => /res\.status\(200\)/.test(v) && /json/.test(v) && /message/.test(v) && /Hello/.test(v),
    solution: "export default function handler(req, res) {\n  res.status(200).json({ message: 'Hello' });\n}",
    explication: "Les Vercel Functions dans <code>api/</code> utilisent l'API Express-like. <code>res.status(200).json()</code> retourne une réponse JSON."
  },
  {
    id: 9,
    titre: "Lister les déploiements",
    consigne: "Listez tous les déploiements du projet Vercel courant.",
    starter: "vercel ",
    validation: (v) => /vercel\s+ls/.test(v.trim()),
    solution: "vercel ls",
    explication: "<code>vercel ls</code> (ou <code>vercel list</code>) affiche tous les déploiements avec leur URL, statut (Ready/Error) et âge."
  },
  {
    id: 10,
    titre: "Rollback Vercel",
    consigne: "Revenez à la version de production précédente sur Vercel.",
    starter: "vercel ",
    validation: (v) => /vercel\s+rollback/.test(v.trim()),
    solution: "vercel rollback",
    explication: "<code>vercel rollback</code> annule le dernier déploiement de production et restaure le précédent. Idéal en cas de bug critique en prod."
  }
];
