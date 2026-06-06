/* W08 — CI/CD & Automatisation : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Trigger push sur main",
    consigne: "Écrivez le bloc YAML qui déclenche un workflow sur chaque push sur <code>main</code>.",
    starter: "on:\n  push:\n    ",
    validation: (v) => /on:\s*\n\s*push:\s*\n\s*branches:\s*[\[']?main[\]']?/.test(v.trim()),
    solution: "on:\n  push:\n    branches: [main]",
    explication: "<code>on: push: branches: [main]</code> déclenche uniquement sur les pushs vers main. Pour éviter les déploiements accidentels depuis les branches de feature."
  },
  {
    id: 2,
    titre: "Trigger pull_request",
    consigne: "Ajoutez un déclencheur <code>pull_request</code> sur la branche <code>main</code> pour lancer les tests sur les PRs.",
    starter: "on:\n  pull_request:\n    ",
    validation: (v) => /pull_request:\s*\n\s*branches:\s*[\[']?main[\]']?/.test(v.trim()),
    solution: "on:\n  pull_request:\n    branches: [main]",
    explication: "<code>pull_request</code> déclenche le CI sur les PRs ciblant main. Permet de vérifier le code avant merge, sans déployer."
  },
  {
    id: 3,
    titre: "Step npm ci avec cache",
    consigne: "Écrivez les deux steps GitHub Actions pour configurer Node.js 20 avec cache npm, puis installer les dépendances.",
    starter: "      - uses: actions/setup-node@v4\n        with:\n          ",
    validation: (v) => /node-version:\s*20/.test(v) && /cache:\s*['"]?npm['"]?/.test(v) && /npm\s+ci/.test(v),
    solution: "      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n          cache: npm\n      - run: npm ci",
    explication: "<code>cache: npm</code> dans setup-node met en cache le dossier <code>~/.npm</code>. <code>npm ci</code> (clean install) est plus rapide et déterministe que <code>npm install</code> en CI."
  },
  {
    id: 4,
    titre: "Condition de déploiement sur main",
    consigne: "Écrivez la condition YAML qui exécute un job uniquement sur la branche <code>main</code>.",
    starter: "    if: ",
    validation: (v) => /github\.ref\s*==\s*['"]refs\/heads\/main['"]/.test(v.trim()),
    solution: "    if: github.ref == 'refs/heads/main'",
    explication: "<code>github.ref</code> contient la référence de la branche ou du tag. En comparant avec <code>'refs/heads/main'</code>, on s'assure que le deploy ne s'exécute que sur main."
  },
  {
    id: 5,
    titre: "Utiliser un secret GitHub",
    consigne: "Référencez le secret <code>VERCEL_TOKEN</code> dans un step GitHub Actions.",
    starter: "token: ",
    validation: (v) => /\$\{\{\s*secrets\.VERCEL_TOKEN\s*\}\}/.test(v.trim()),
    solution: "token: ${{ secrets.VERCEL_TOKEN }}",
    explication: "Les secrets GitHub ne peuvent être lus que via <code>${{ secrets.NOM }}</code>. Ils sont masqués dans les logs. À définir dans Settings → Secrets and Variables → Actions."
  },
  {
    id: 6,
    titre: "Dépendance entre jobs (needs)",
    consigne: "Configurez le job <code>deploy</code> pour qu'il ne s'exécute qu'après la réussite du job <code>ci</code>.",
    starter: "  deploy:\n    ",
    validation: (v) => /needs:\s*(\[?\s*ci\s*\]?|['"]ci['"])/.test(v.trim()),
    solution: "  deploy:\n    needs: ci\n    runs-on: ubuntu-latest",
    explication: "<code>needs: ci</code> crée une dépendance entre jobs. Le job <code>deploy</code> démarre seulement si <code>ci</code> se termine avec succès."
  },
  {
    id: 7,
    titre: "Matrix build multi-versions",
    consigne: "Configurez une stratégie matrix pour tester sur Node.js versions 18 et 20.",
    starter: "    strategy:\n      matrix:\n        ",
    validation: (v) => /node-version:\s*\[18,\s*20\]|node-version:\s*\[\s*18\s*,\s*20\s*\]/.test(v.trim()),
    solution: "    strategy:\n      matrix:\n        node-version: [18, 20]",
    explication: "La <code>matrix</code> crée des instances parallèles du job pour chaque valeur. GitHub Actions lance ici 2 jobs simultanés, un pour chaque version de Node."
  },
  {
    id: 8,
    titre: "Déploiement Vercel via CI",
    consigne: "Écrivez le step qui déploie en production sur Vercel via npx avec le token secret.",
    starter: "      - run: ",
    validation: (v) => /npx\s+vercel.*--prod.*--token=\$\{\{\s*secrets\.VERCEL_TOKEN\s*\}\}|npx\s+vercel.*--token.*--prod/.test(v.trim()),
    solution: "      - run: npx vercel --prod --token=${{ secrets.VERCEL_TOKEN }}",
    explication: "<code>npx vercel</code> télécharge et exécute la CLI Vercel sans installation globale. <code>--token</code> s'authentifie sans interaction manuelle."
  },
  {
    id: 9,
    titre: "Déploiement Netlify via CI",
    consigne: "Écrivez le step et les variables d'env nécessaires pour déployer sur Netlify en production via npx.",
    starter: "      - run: npx netlify-cli deploy --dir=dist --prod\n        ",
    validation: (v) => /NETLIFY_AUTH_TOKEN/.test(v) && /NETLIFY_SITE_ID/.test(v) && /secrets/.test(v),
    solution: "      - run: npx netlify-cli deploy --dir=dist --prod\n        env:\n          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}\n          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}",
    explication: "Netlify CLI lit <code>NETLIFY_AUTH_TOKEN</code> et <code>NETLIFY_SITE_ID</code> automatiquement depuis les variables d'environnement. Ces secrets doivent être configurés dans GitHub."
  },
  {
    id: 10,
    titre: "Pipeline CI/CD complet",
    consigne: "Écrivez le nom du workflow et le trigger complet pour un pipeline qui réagit aux pushs sur main ET aux PRs vers main.",
    starter: "name: CI/CD Pipeline\n\non:\n  ",
    validation: (v) => /name:\s*CI/.test(v) && /push:\s*\n\s*branches:/.test(v) && /pull_request:\s*\n\s*branches:/.test(v),
    solution: "name: CI/CD Pipeline\n\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]",
    explication: "Ce déclencheur combiné lance le CI sur chaque PR (pour les tests) ET sur chaque push sur main (pour le déploiement conditionnel)."
  }
];
