/* D02 — Images & Dockerfile : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "FROM de base",
    consigne: "Écrivez la première instruction d'un Dockerfile pour utiliser l'image de base <code>node:18-alpine</code>.",
    starter: "",
    validation: (v) => /^\s*FROM\s+node:18-alpine\s*$/i.test(v.trim()),
    solution: "FROM node:18-alpine",
    explication: "<code>FROM</code> est toujours la première instruction d'un Dockerfile (sauf ARG). Elle définit l'image de base."
  },
  {
    id: 2,
    titre: "WORKDIR",
    consigne: "Définissez le répertoire de travail <code>/app</code> dans le conteneur.",
    starter: "",
    validation: (v) => /^\s*WORKDIR\s+\/app\s*$/i.test(v.trim()),
    solution: "WORKDIR /app",
    explication: "<code>WORKDIR</code> crée et définit le répertoire courant pour les instructions RUN, COPY, CMD, ENTRYPOINT qui suivent."
  },
  {
    id: 3,
    titre: "COPY des fichiers de dépendances",
    consigne: "Copiez les fichiers <code>package.json</code> et <code>package-lock.json</code> vers le répertoire courant du conteneur (<code>./</code>).",
    starter: "",
    validation: (v) => /^\s*COPY\s+package\*?\.json\s+\.\//i.test(v.trim()) || /^\s*COPY\s+package\.json\s+package-lock\.json\s+\.\//i.test(v.trim()),
    solution: "COPY package*.json ./",
    explication: "<code>COPY package*.json ./</code> utilise le glob <code>*</code> pour copier à la fois package.json et package-lock.json."
  },
  {
    id: 4,
    titre: "RUN npm install",
    consigne: "Installez les dépendances de production Node.js avec npm (commande recommandée pour CI : <code>npm ci</code>).",
    starter: "",
    validation: (v) => /^\s*RUN\s+npm\s+(ci|install)\s*(--only=production|--omit=dev)?\s*$/i.test(v.trim()),
    solution: "RUN npm ci",
    explication: "<code>npm ci</code> installe les dépendances exactes du package-lock.json, plus rapide et reproductible que <code>npm install</code>."
  },
  {
    id: 5,
    titre: "ENV variable",
    consigne: "Définissez la variable d'environnement <code>NODE_ENV</code> avec la valeur <code>production</code>.",
    starter: "",
    validation: (v) => /^\s*ENV\s+NODE_ENV[=\s]+production\s*$/i.test(v.trim()),
    solution: "ENV NODE_ENV=production",
    explication: "<code>ENV</code> définit des variables disponibles à la fois pendant le build ET au runtime du conteneur."
  },
  {
    id: 6,
    titre: "EXPOSE le port",
    consigne: "Documentez que le conteneur écoute sur le port <code>3000</code>.",
    starter: "",
    validation: (v) => /^\s*EXPOSE\s+3000\s*$/i.test(v.trim()),
    solution: "EXPOSE 3000",
    explication: "<code>EXPOSE</code> est une documentation — elle n'ouvre PAS réellement le port. C'est <code>-p 3000:3000</code> dans <code>docker run</code> qui effectue le mapping."
  },
  {
    id: 7,
    titre: "CMD de démarrage",
    consigne: "Définissez la commande par défaut pour démarrer l'application avec <code>node server.js</code> (forme exec JSON).",
    starter: "",
    validation: (v) => /^\s*CMD\s+\["node",\s*"server\.js"\]\s*$/i.test(v.trim()),
    solution: 'CMD ["node", "server.js"]',
    explication: "La forme exec <code>CMD [\"node\", \"server.js\"]</code> est préférée — elle n'utilise pas de shell intermédiaire, ce qui améliore la gestion des signaux."
  },
  {
    id: 8,
    titre: "docker build avec tag",
    consigne: "Buildez l'image Docker depuis le répertoire courant et taguez-la <code>monapp:1.0</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+build\s+.*-t\s+monapp:1\.0\s+\.|docker\s+build\s+\.\s+.*-t\s+monapp:1\.0/.test(v.trim()),
    solution: "docker build -t monapp:1.0 .",
    explication: "<code>-t nom:tag</code> associe un tag lisible à l'image. Le <code>.</code> final est le contexte de build (le dossier courant)."
  },
  {
    id: 9,
    titre: "Voir l'historique des layers",
    consigne: "Affichez l'historique des layers de l'image <code>monapp:1.0</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+image\s+history\s+monapp:1\.0/.test(v.trim()),
    solution: "docker image history monapp:1.0",
    explication: "<code>docker image history</code> liste toutes les couches de l'image avec leur taille et l'instruction qui les a créées."
  },
  {
    id: 10,
    titre: "Dockerfile complet Node.js",
    consigne: "Écrivez un Dockerfile minimal mais complet pour une app Node.js : base <code>node:18-alpine</code>, workdir <code>/app</code>, copier package*.json, npm ci, copier tout, port 3000, CMD node server.js.",
    starter: "",
    validation: (v) => {
      const lines = v.trim();
      return /FROM\s+node:18-alpine/i.test(lines) &&
             /WORKDIR\s+\/app/i.test(lines) &&
             /COPY\s+package/i.test(lines) &&
             /RUN\s+npm/i.test(lines) &&
             /COPY\s+\.\s+\./i.test(lines) &&
             /EXPOSE\s+3000/i.test(lines) &&
             /CMD/i.test(lines);
    },
    solution: `FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]`,
    explication: "Ce Dockerfile suit les bonnes pratiques : image alpine légère, workdir, copie package.json avant le code pour optimiser le cache, et forme exec pour CMD."
  }
];
