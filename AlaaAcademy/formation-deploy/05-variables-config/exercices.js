/* W05 — Variables & Configuration : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Fichier .env pour Vite",
    consigne: "Créez un fichier <code>.env</code> avec la variable <code>VITE_API_URL</code> pointant vers <code>http://localhost:3000</code>.",
    starter: "VITE_API_URL=",
    validation: (v) => /VITE_API_URL\s*=\s*http:\/\/localhost:3000/.test(v.trim()),
    solution: "VITE_API_URL=http://localhost:3000",
    explication: "Le préfixe <code>VITE_</code> est obligatoire pour exposer une variable au navigateur dans un projet Vite. Sans ce préfixe, la variable reste côté serveur."
  },
  {
    id: 2,
    titre: "Gitignore des fichiers .env",
    consigne: "Ajoutez les lignes nécessaires dans <code>.gitignore</code> pour ignorer les fichiers .env locaux (mais pas .env.example).",
    starter: ".env\n",
    validation: (v) => /\.env/.test(v) && /\.env\.local/.test(v),
    solution: ".env\n.env.local\n.env.*.local",
    explication: "<code>.env.*.local</code> couvre tous les fichiers comme <code>.env.development.local</code>. <code>.env.example</code> doit être committé car il ne contient pas de secrets."
  },
  {
    id: 3,
    titre: "Fichier .env.example",
    consigne: "Créez le contenu d'un fichier <code>.env.example</code> avec les clés <code>VITE_API_URL</code> et <code>VITE_APP_NAME</code> sans valeurs réelles.",
    starter: "# Variables d'environnement requises\n",
    validation: (v) => /VITE_API_URL/.test(v) && /VITE_APP_NAME/.test(v),
    solution: "# Variables d'environnement requises\nVITE_API_URL=\nVITE_APP_NAME=",
    explication: "<code>.env.example</code> documente les variables requises sans exposer leurs valeurs. Il doit être committé dans Git pour guider les autres développeurs."
  },
  {
    id: 4,
    titre: "Accéder à une variable Vite",
    consigne: "Écrivez la ligne JavaScript pour accéder à la variable <code>VITE_API_URL</code> dans un projet Vite.",
    starter: "const apiUrl = ",
    validation: (v) => /import\.meta\.env\.VITE_API_URL/.test(v.trim()),
    solution: "const apiUrl = import.meta.env.VITE_API_URL;",
    explication: "Dans Vite, les variables d'environnement sont accessibles via <code>import.meta.env</code>. Les variables préfixées <code>VITE_</code> sont injectées dans le bundle côté client."
  },
  {
    id: 5,
    titre: "Accéder à une variable Node.js",
    consigne: "Écrivez la ligne JavaScript pour accéder à la variable d'environnement <code>DATABASE_URL</code> côté Node.js.",
    starter: "const dbUrl = ",
    validation: (v) => /process\.env\.DATABASE_URL/.test(v.trim()),
    solution: "const dbUrl = process.env.DATABASE_URL;",
    explication: "Côté Node.js (serveur), les variables d'environnement sont dans <code>process.env</code>. Elles ne sont jamais exposées au navigateur."
  },
  {
    id: 6,
    titre: "Secret Vercel en production",
    consigne: "Ajoutez la variable secrète <code>STRIPE_SECRET</code> uniquement en production sur Vercel.",
    starter: "vercel env ",
    validation: (v) => /vercel\s+env\s+add\s+STRIPE_SECRET\s+production/.test(v.trim()),
    solution: "vercel env add STRIPE_SECRET production",
    explication: "En spécifiant <code>production</code>, la variable n'est disponible qu'en prod. Pour preview et dev, il faudrait des commandes séparées avec des valeurs de test."
  },
  {
    id: 7,
    titre: "Secret Netlify",
    consigne: "Définissez la variable <code>STRIPE_SECRET</code> via la CLI Netlify.",
    starter: "netlify ",
    validation: (v) => /netlify\s+env:set\s+STRIPE_SECRET/.test(v.trim()),
    solution: "netlify env:set STRIPE_SECRET mon-secret",
    explication: "<code>netlify env:set</code> définit la variable dans le tableau de bord Netlify. Disponible dans les build et les Netlify Functions."
  },
  {
    id: 8,
    titre: "Secret GitHub Actions",
    consigne: "Écrivez la syntaxe YAML pour référencer le secret <code>DEPLOY_TOKEN</code> dans un workflow GitHub Actions.",
    starter: "token: ",
    validation: (v) => /\$\{\{\s*secrets\.DEPLOY_TOKEN\s*\}\}/.test(v.trim()),
    solution: "token: ${{ secrets.DEPLOY_TOKEN }}",
    explication: "Les secrets GitHub sont accessibles via <code>${{ secrets.NOM_SECRET }}</code>. Ils sont masqués dans les logs et jamais exposés dans les outputs."
  },
  {
    id: 9,
    titre: "Variable d'env dans un step Actions",
    consigne: "Utilisez le secret <code>STRIPE_SECRET</code> comme variable d'environnement <code>STRIPE_KEY</code> dans un step GitHub Actions.",
    starter: "env:\n  ",
    validation: (v) => /STRIPE_KEY\s*:\s*\$\{\{\s*secrets\.STRIPE_SECRET\s*\}\}/.test(v.trim()),
    solution: "env:\n  STRIPE_KEY: ${{ secrets.STRIPE_SECRET }}",
    explication: "Le bloc <code>env:</code> dans un step passe des variables à la commande exécutée. Le secret est transféré sans apparaître dans les logs."
  },
  {
    id: 10,
    titre: "Vérifier qu'une variable est publique",
    consigne: "Quelle commande regex vérifie qu'aucune variable sensible (PASSWORD, SECRET, KEY) n'est préfixée VITE_ ou NEXT_PUBLIC_ ? Donnez la regex.",
    starter: "/",
    validation: (v) => /(VITE_|NEXT_PUBLIC_)/.test(v) && /(PASSWORD|SECRET|KEY|TOKEN)/.test(v),
    solution: "/(VITE_|NEXT_PUBLIC_).*(PASSWORD|SECRET|KEY|TOKEN)/i",
    explication: "Cette regex détecte les variables sensibles exposées au navigateur. À utiliser dans un script de lint ou un hook Git pour prévenir les fuites de secrets."
  }
];
