/* W03 — Netlify : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Authentification Netlify CLI",
    consigne: "Authentifiez-vous sur Netlify via la CLI (ouvre le navigateur).",
    starter: "netlify ",
    validation: (v) => /netlify\s+login/.test(v.trim()),
    solution: "netlify login",
    explication: "<code>netlify login</code> ouvre le navigateur pour autoriser l'accès à votre compte Netlify. Génère un token local."
  },
  {
    id: 2,
    titre: "Initialiser un site Netlify",
    consigne: "Liez le dossier courant à un site Netlify existant ou créez-en un nouveau.",
    starter: "netlify ",
    validation: (v) => /netlify\s+init/.test(v.trim()),
    solution: "netlify init",
    explication: "<code>netlify init</code> crée/lie le projet à un site Netlify et configure le déploiement continu depuis Git si disponible."
  },
  {
    id: 3,
    titre: "Déploiement preview Netlify",
    consigne: "Déployez le dossier <code>dist</code> en mode preview (sans --prod).",
    starter: "netlify ",
    validation: (v) => /netlify\s+deploy\s+.*--dir[= ]dist/.test(v.trim()),
    solution: "netlify deploy --dir=dist",
    explication: "Sans <code>--prod</code>, Netlify génère une URL de preview unique. Parfait pour tester avant de publier en production."
  },
  {
    id: 4,
    titre: "Déploiement production Netlify",
    consigne: "Déployez le dossier <code>dist</code> en production sur Netlify.",
    starter: "netlify ",
    validation: (v) => /netlify\s+deploy\s+.*--dir[= ]dist.*--prod|netlify\s+deploy\s+.*--prod.*--dir[= ]dist/.test(v.trim()),
    solution: "netlify deploy --dir=dist --prod",
    explication: "<code>--prod</code> met à jour le déploiement de production. L'URL principale du site est mise à jour."
  },
  {
    id: 5,
    titre: "netlify.toml minimal",
    consigne: "Écrivez un fichier <code>netlify.toml</code> minimal avec la commande de build <code>npm run build</code> et le dossier de publication <code>dist</code>.",
    starter: "[build]\n  ",
    validation: (v) => /\[build\]/.test(v) && /command\s*=/.test(v) && /publish\s*=/.test(v) && /dist/.test(v),
    solution: '[build]\n  command = "npm run build"\n  publish = "dist"',
    explication: "Le fichier <code>netlify.toml</code> à la racine du projet configure Netlify. <code>command</code> = commande de build, <code>publish</code> = dossier à déployer."
  },
  {
    id: 6,
    titre: "Redirection SPA dans netlify.toml",
    consigne: "Ajoutez la règle de redirection nécessaire pour une SPA (toutes les routes vers index.html) dans netlify.toml.",
    starter: "[[redirects]]\n  ",
    validation: (v) => /\[\[redirects\]\]/.test(v) && /from\s*=\s*["']\/\*["']/.test(v) && /to\s*=\s*["']\/index\.html["']/.test(v) && /status\s*=\s*200/.test(v),
    solution: '[[redirects]]\n  from = "/*"\n  to = "/index.html"\n  status = 200',
    explication: "Cette règle intercepte toutes les routes et renvoie <code>index.html</code> avec un statut <code>200</code> (pas une redirection HTTP). Indispensable pour React Router, Vue Router, etc."
  },
  {
    id: 7,
    titre: "Header de cache pour assets",
    consigne: "Ajoutez un header <code>Cache-Control</code> d'un an pour tous les fichiers dans <code>/assets/*</code> dans netlify.toml.",
    starter: "[[headers]]\n  ",
    validation: (v) => /\[\[headers\]\]/.test(v) && /\/assets\/\*/.test(v) && /Cache-Control/.test(v) && /31536000/.test(v),
    solution: '[[headers]]\n  for = "/assets/*"\n    [headers.values]\n    Cache-Control = "public, max-age=31536000, immutable"',
    explication: "<code>max-age=31536000</code> = 1 an en secondes. <code>immutable</code> indique que le fichier ne changera jamais (les assets Vite ont des hash dans leur nom)."
  },
  {
    id: 8,
    titre: "Netlify Function basique",
    consigne: "Écrivez une Netlify Function dans <code>netlify/functions/hello.js</code> qui retourne <code>{message: 'hello'}</code> en JSON avec le statut 200.",
    starter: "exports.handler = async () => {\n  ",
    validation: (v) => /statusCode:\s*200/.test(v) && /message/.test(v) && /hello/.test(v) && /JSON\.stringify/.test(v),
    solution: 'exports.handler = async () => {\n  return {\n    statusCode: 200,\n    body: JSON.stringify({ message: \'hello\' })\n  };\n};',
    explication: "Les Netlify Functions sont des fonctions serverless Node.js. Elles retournent un objet avec <code>statusCode</code> et <code>body</code> (stringifié)."
  },
  {
    id: 9,
    titre: "Variable d'environnement Netlify",
    consigne: "Définissez la variable d'environnement <code>API_KEY</code> avec la valeur <code>mon-secret-key</code> via la CLI Netlify.",
    starter: "netlify ",
    validation: (v) => /netlify\s+env:set\s+API_KEY/.test(v.trim()),
    solution: "netlify env:set API_KEY mon-secret-key",
    explication: "<code>netlify env:set</code> définit une variable dans le dashboard Netlify. Disponible dans les fonctions et le build (pas dans le frontend statique sauf prefix PUBLIC_)."
  },
  {
    id: 10,
    titre: "Statut du site Netlify",
    consigne: "Affichez l'état et les informations du site Netlify courant via la CLI.",
    starter: "netlify ",
    validation: (v) => /netlify\s+status/.test(v.trim()),
    solution: "netlify status",
    explication: "<code>netlify status</code> affiche le site lié, le dernier déploiement, l'URL de production et vos infos d'authentification."
  }
];
