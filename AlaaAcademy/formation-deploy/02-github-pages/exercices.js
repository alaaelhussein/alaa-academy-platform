/* W02 — GitHub Pages : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Trigger push sur main",
    consigne: "Écrivez le bloc YAML qui déclenche un workflow GitHub Actions sur chaque push sur la branche <code>main</code>.",
    starter: "on:\n  push:\n    branches: ",
    validation: (v) => /on:\s*\n\s*push:\s*\n\s*branches:\s*[\[']?main[\]']?/.test(v.trim()),
    solution: "on:\n  push:\n    branches: [main]",
    explication: "Le bloc <code>on:</code> définit les événements déclencheurs. <code>branches: [main]</code> limite le déclenchement aux pushs sur <code>main</code>."
  },
  {
    id: 2,
    titre: "Créer le fichier workflow",
    consigne: "Quel est le chemin exact du fichier de workflow GitHub Actions pour le déploiement ?",
    starter: ".github/",
    validation: (v) => /\.github\/workflows\/[a-zA-Z0-9_-]+\.ya?ml/.test(v.trim()),
    solution: ".github/workflows/deploy.yml",
    explication: "Les workflows doivent être dans <code>.github/workflows/</code>. Le nom du fichier est libre mais conventionnellement <code>deploy.yml</code> ou <code>ci.yml</code>."
  },
  {
    id: 3,
    titre: "Step npm run build",
    consigne: "Écrivez le step YAML qui exécute <code>npm run build</code> dans un workflow GitHub Actions.",
    starter: "      - ",
    validation: (v) => /run:\s*npm\s+run\s+build/.test(v.trim()),
    solution: "      - run: npm run build",
    explication: "Le mot-clé <code>run:</code> exécute une commande shell. Il faut l'indenter correctement sous <code>steps:</code>."
  },
  {
    id: 4,
    titre: "Upload artifact Pages",
    consigne: "Écrivez le step qui upload le dossier <code>dist/</code> comme artefact GitHub Pages (action <code>actions/upload-pages-artifact@v3</code>).",
    starter: "      - uses: ",
    validation: (v) => /uses:\s*actions\/upload-pages-artifact/.test(v) && /path:\s*dist/.test(v),
    solution: "      - uses: actions/upload-pages-artifact@v3\n        with:\n          path: dist/",
    explication: "<code>upload-pages-artifact</code> prépare le dossier pour le déploiement Pages. <code>path: dist/</code> pointe vers le dossier de build."
  },
  {
    id: 5,
    titre: "Job deploy-pages",
    consigne: "Écrivez le step d'un job <code>deploy</code> qui utilise <code>actions/deploy-pages@v4</code>.",
    starter: "      - uses: ",
    validation: (v) => /uses:\s*actions\/deploy-pages/.test(v.trim()),
    solution: "      - uses: actions/deploy-pages@v4\n        id: deployment",
    explication: "<code>deploy-pages</code> déploie l'artefact uploadé vers GitHub Pages. L'<code>id</code> permet de récupérer l'URL de déploiement."
  },
  {
    id: 6,
    titre: "Fichier CNAME",
    consigne: "Quel contenu écrire dans le fichier <code>CNAME</code> pour pointer GitHub Pages vers le domaine <code>monsite.fr</code> ?",
    starter: "",
    validation: (v) => /^monsite\.fr\s*$/.test(v.trim()),
    solution: "monsite.fr",
    explication: "Le fichier <code>CNAME</code> ne contient que le nom de domaine, sans <code>http://</code> ni chemin. Il doit être à la racine du site déployé."
  },
  {
    id: 7,
    titre: "Homepage dans package.json",
    consigne: "Ajoutez la clé <code>homepage</code> dans package.json pour un projet déployé sur <code>https://username.github.io/mon-app</code>.",
    starter: '"homepage": "',
    validation: (v) => /https?:\/\/[\w-]+\.github\.io\/[\w-]+/.test(v.trim()),
    solution: '"homepage": "https://username.github.io/mon-app"',
    explication: "La clé <code>homepage</code> informe Create React App (et certains outils) du chemin de base, pour que les assets soient correctement référencés."
  },
  {
    id: 8,
    titre: "Scripts predeploy + deploy",
    consigne: "Écrivez les scripts <code>predeploy</code> et <code>deploy</code> dans package.json pour automatiser le déploiement avec gh-pages.",
    starter: '"predeploy": "',
    validation: (v) => /npm\s+run\s+build/.test(v) && /gh-pages\s+-d\s+dist/.test(v),
    solution: '"predeploy": "npm run build",\n"deploy": "gh-pages -d dist"',
    explication: "<code>predeploy</code> s'exécute automatiquement avant <code>deploy</code>. Ainsi <code>npm run deploy</code> build ET déploie en une commande."
  },
  {
    id: 9,
    titre: "Forcer un redéploiement",
    consigne: "Créez un commit vide pour forcer le redéclenchement du workflow GitHub Actions.",
    starter: "git commit ",
    validation: (v) => /git\s+commit\s+--allow-empty/.test(v.trim()),
    solution: 'git commit --allow-empty -m "trigger deploy" && git push',
    explication: "<code>--allow-empty</code> permet de créer un commit sans changement de fichier. Utile pour relancer un workflow sans modification de code."
  },
  {
    id: 10,
    titre: "Permissions GitHub Pages",
    consigne: "Écrivez le bloc <code>permissions</code> YAML requis pour déployer sur GitHub Pages via Actions.",
    starter: "permissions:\n  ",
    validation: (v) => /pages:\s*write/.test(v) && /id-token:\s*write/.test(v),
    solution: "permissions:\n  contents: read\n  pages: write\n  id-token: write",
    explication: "<code>pages: write</code> autorise le déploiement sur Pages. <code>id-token: write</code> est requis pour l'authentification OIDC sécurisée."
  }
];
