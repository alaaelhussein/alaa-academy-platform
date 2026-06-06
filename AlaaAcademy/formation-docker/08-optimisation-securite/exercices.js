/* D08 — Optimisation & Sécurité : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Multi-stage : stage de build",
    consigne: "Écrivez la première instruction <code>FROM</code> d'un multi-stage build pour Node.js, nommant ce stage <code>builder</code> avec l'image <code>node:18</code>.",
    starter: "",
    validation: (v) => /^\s*FROM\s+node:18\s+AS\s+builder\s*$/i.test(v.trim()),
    solution: "FROM node:18 AS builder",
    explication: "<code>AS builder</code> donne un nom au stage. Ce nom sera utilisé dans les COPY <code>--from=builder</code> des stages suivants."
  },
  {
    id: 2,
    titre: "COPY depuis un autre stage",
    consigne: "Copiez le dossier <code>/app/dist</code> du stage <code>builder</code> vers <code>./dist</code> dans le stage courant.",
    starter: "",
    validation: (v) => /^\s*COPY\s+--from=builder\s+\/app\/dist\s+\.\/dist\s*$/i.test(v.trim()),
    solution: "COPY --from=builder /app/dist ./dist",
    explication: "<code>COPY --from=builder</code> copie des fichiers depuis un stage précédent (ou une image externe) vers le stage courant."
  },
  {
    id: 3,
    titre: "USER non-root",
    consigne: "Passez à l'utilisateur <code>node</code> dans le Dockerfile (user non-root inclus dans l'image Node.js officielle).",
    starter: "",
    validation: (v) => /^\s*USER\s+node\s*$/i.test(v.trim()),
    solution: "USER node",
    explication: "<code>USER node</code> fait tourner les processus suivants avec l'utilisateur node (UID 1000), pas root — réduit la surface d'attaque."
  },
  {
    id: 4,
    titre: "HEALTHCHECK",
    consigne: "Ajoutez un healthcheck qui appelle <code>curl -f http://localhost:3000/health</code> toutes les 30 secondes avec 3 tentatives.",
    starter: "",
    validation: (v) => /HEALTHCHECK\s+.*--interval=30s.*--retries=3.*CMD.*curl.*localhost:3000\/health|HEALTHCHECK\s+.*--retries=3.*--interval=30s.*CMD.*curl.*localhost:3000\/health/i.test(v),
    solution: "HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD curl -f http://localhost:3000/health || exit 1",
    explication: "<code>HEALTHCHECK</code> permet à Docker de surveiller l'état de santé du conteneur — Docker Compose peut attendre qu'il soit healthy avec <code>depends_on: condition: service_healthy</code>."
  },
  {
    id: 5,
    titre: "npm ci production uniquement",
    consigne: "Installez seulement les dépendances de production Node.js (pas les devDependencies) avec npm.",
    starter: "",
    validation: (v) => /RUN\s+npm\s+ci\s+(--only=production|--omit=dev)/i.test(v.trim()),
    solution: "RUN npm ci --only=production",
    explication: "<code>--only=production</code> exclut les <code>devDependencies</code> — réduit significativement la taille de l'image finale."
  },
  {
    id: 6,
    titre: "COPY avec chown",
    consigne: "Copiez tout le contenu courant dans <code>/app</code> du conteneur en donnant les droits à l'utilisateur <code>node</code>.",
    starter: "",
    validation: (v) => /^\s*COPY\s+--chown=node:node\s+\.\s+\.\s*$/i.test(v.trim()),
    solution: "COPY --chown=node:node . .",
    explication: "<code>--chown=user:group</code> définit le propriétaire des fichiers copiés — évite de devoir faire un <code>RUN chown</code> séparé qui créerait un layer supplémentaire."
  },
  {
    id: 7,
    titre: "Scanner les vulnérabilités",
    consigne: "Scannez les vulnérabilités (CVEs) de l'image <code>monapp:latest</code> avec Docker Scout.",
    starter: "docker scout ",
    validation: (v) => /docker\s+scout\s+cves\s+monapp:latest/.test(v.trim()),
    solution: "docker scout cves monapp:latest",
    explication: "<code>docker scout cves</code> analyse les packages de l'image et liste les vulnérabilités connues avec leur niveau de sévérité (Critical, High, Medium, Low)."
  },
  {
    id: 8,
    titre: "ARG pour version de base",
    consigne: "Définissez un ARG <code>NODE_VERSION</code> avec la valeur par défaut <code>18-alpine</code>.",
    starter: "",
    validation: (v) => /^\s*ARG\s+NODE_VERSION[=\s]+18-alpine\s*$/i.test(v.trim()),
    solution: "ARG NODE_VERSION=18-alpine",
    explication: "<code>ARG</code> permet de paramétrer le build. Utilisez <code>FROM node:$NODE_VERSION</code> ensuite pour changer la version au build avec <code>--build-arg NODE_VERSION=20-alpine</code>."
  },
  {
    id: 9,
    titre: "Nettoyer le cache apt dans un RUN",
    consigne: "Dans un seul RUN, mettez à jour apt, installez <code>curl</code> et nettoyez le cache apt pour ne pas augmenter la taille du layer.",
    starter: "",
    validation: (v) => /RUN\s+apt(-get)?\s+update.*install.*curl.*rm\s+-rf\s+\/var\/lib\/apt\/lists/is.test(v.trim()),
    solution: "RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*",
    explication: "Regrouper update + install + cleanup dans un seul <code>RUN</code> garantit que le cache apt ne persiste pas dans le layer final."
  },
  {
    id: 10,
    titre: "Dockerfile production complet",
    consigne: "Écrivez un Dockerfile multi-stage complet pour une app Node.js : stage builder (node:18) compile, stage final (node:18-alpine) avec USER node, healthcheck, EXPOSE 3000 et CMD.",
    starter: "",
    validation: (v) => {
      return /FROM\s+node:18\s+AS\s+builder/i.test(v) &&
             /FROM\s+node:18-alpine/i.test(v) &&
             /COPY\s+--from=builder/i.test(v) &&
             /USER\s+node/i.test(v) &&
             /HEALTHCHECK/i.test(v) &&
             /EXPOSE\s+3000/i.test(v) &&
             /CMD/i.test(v);
    },
    solution: `FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD curl -f http://localhost:3000/health || exit 1
CMD ["node", "dist/server.js"]`,
    explication: "Ce Dockerfile multi-stage combine toutes les bonnes pratiques : image légère alpine, multi-stage pour exclure les outils de build, USER non-root, healthcheck."
  }
];
