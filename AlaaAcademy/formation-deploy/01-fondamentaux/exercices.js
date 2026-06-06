/* W01 — Fondamentaux du Déploiement : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Installer Vercel CLI",
    consigne: "Installez la CLI Vercel globalement avec npm.",
    starter: "npm install ",
    validation: (v) => /npm\s+install\s+-g\s+vercel/.test(v.trim()),
    solution: "npm install -g vercel",
    explication: "<code>-g</code> installe le package globalement — la commande <code>vercel</code> sera disponible dans tout votre terminal."
  },
  {
    id: 2,
    titre: "Installer Netlify CLI",
    consigne: "Installez la CLI Netlify globalement avec npm.",
    starter: "npm install ",
    validation: (v) => /npm\s+install\s+-g\s+netlify-cli/.test(v.trim()),
    solution: "npm install -g netlify-cli",
    explication: "<code>netlify-cli</code> est le nom du package npm. Après installation, la commande <code>netlify</code> est disponible globalement."
  },
  {
    id: 3,
    titre: "Ajouter gh-pages comme devDependency",
    consigne: "Installez le package <code>gh-pages</code> en tant que dépendance de développement.",
    starter: "npm install ",
    validation: (v) => /npm\s+install\s+(--save-dev|-D)\s+gh-pages|npm\s+install\s+gh-pages\s+(--save-dev|-D)/.test(v.trim()),
    solution: "npm install -D gh-pages",
    explication: "<code>-D</code> (ou <code>--save-dev</code>) ajoute le package dans <code>devDependencies</code> — gh-pages n'est nécessaire que pour déployer, pas en production."
  },
  {
    id: 4,
    titre: "Générer le dossier de production",
    consigne: "Lancez la commande de build standard d'un projet npm pour générer le dossier <code>dist/</code>.",
    starter: "npm ",
    validation: (v) => /npm\s+run\s+build/.test(v.trim()),
    solution: "npm run build",
    explication: "<code>npm run build</code> exécute le script <code>build</code> défini dans <code>package.json</code>. Pour Vite, cela génère un dossier <code>dist/</code> optimisé."
  },
  {
    id: 5,
    titre: "S'authentifier sur Vercel",
    consigne: "Authentifiez-vous sur Vercel via la CLI.",
    starter: "vercel ",
    validation: (v) => /vercel\s+login/.test(v.trim()),
    solution: "vercel login",
    explication: "<code>vercel login</code> ouvre le navigateur pour s'authentifier. Une fois connecté, vos projets Vercel sont accessibles depuis le terminal."
  },
  {
    id: 6,
    titre: "Déployer en production sur Vercel",
    consigne: "Déployez le projet courant en production sur Vercel.",
    starter: "vercel ",
    validation: (v) => /vercel\s+--prod/.test(v.trim()),
    solution: "vercel --prod",
    explication: "Sans <code>--prod</code>, Vercel crée un déploiement de preview. <code>--prod</code> pousse en production et met à jour l'URL principale."
  },
  {
    id: 7,
    titre: "Déployer sur Netlify",
    consigne: "Déployez le dossier <code>dist</code> en production sur Netlify.",
    starter: "netlify ",
    validation: (v) => /netlify\s+deploy\s+.*--dir[= ]dist.*--prod|netlify\s+deploy\s+.*--prod.*--dir[= ]dist/.test(v.trim()),
    solution: "netlify deploy --dir=dist --prod",
    explication: "<code>--dir=dist</code> indique le dossier à déployer. <code>--prod</code> publie en production (sinon c'est une preview URL temporaire)."
  },
  {
    id: 8,
    titre: "Pousser dist vers GitHub Pages",
    consigne: "Utilisez la CLI gh-pages pour publier le dossier <code>dist</code> sur GitHub Pages.",
    starter: "gh-pages ",
    validation: (v) => /gh-pages\s+-d\s+dist/.test(v.trim()),
    solution: "gh-pages -d dist",
    explication: "<code>-d dist</code> spécifie le dossier source. gh-pages crée automatiquement la branche <code>gh-pages</code> et y pousse le contenu."
  },
  {
    id: 9,
    titre: "Script deploy dans package.json",
    consigne: "Écrivez la valeur du script <code>deploy</code> dans package.json qui build puis déploie sur GitHub Pages.",
    starter: '"deploy": "',
    validation: (v) => /npm\s+run\s+build/.test(v) && /gh-pages\s+-d\s+dist/.test(v),
    solution: '"deploy": "npm run build && gh-pages -d dist"',
    explication: "<code>&&</code> garantit que le build réussit avant de déployer. Le script <code>predeploy</code> peut aussi faire le build automatiquement avant."
  },
  {
    id: 10,
    titre: "Lister les déploiements Vercel",
    consigne: "Affichez la liste de tous les déploiements du projet courant sur Vercel.",
    starter: "vercel ",
    validation: (v) => /vercel\s+ls/.test(v.trim()),
    solution: "vercel ls",
    explication: "<code>vercel ls</code> affiche tous les déploiements avec leur URL, statut et date. Utile pour identifier quelle version est en production."
  }
];
