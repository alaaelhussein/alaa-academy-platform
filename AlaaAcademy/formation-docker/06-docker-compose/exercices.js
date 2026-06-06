/* D06 — Docker Compose : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Démarrer la stack en arrière-plan",
    consigne: "Démarrez tous les services définis dans le docker-compose.yml en mode détaché (arrière-plan).",
    starter: "docker compose ",
    validation: (v) => /docker\s+compose\s+up\s+-d|docker-compose\s+up\s+-d/.test(v.trim()),
    solution: "docker compose up -d",
    explication: "<code>docker compose up -d</code> démarre tous les services définis dans le fichier Compose en arrière-plan."
  },
  {
    id: 2,
    titre: "Arrêter et supprimer la stack",
    consigne: "Arrêtez et supprimez tous les conteneurs, réseaux créés par Compose. Supprimez aussi les volumes.",
    starter: "docker compose ",
    validation: (v) => /docker\s+compose\s+down\s+-v|docker-compose\s+down\s+-v/.test(v.trim()),
    solution: "docker compose down -v",
    explication: "<code>down</code> arrête et supprime conteneurs et réseaux. <code>-v</code> supprime aussi les volumes déclarés dans le fichier Compose."
  },
  {
    id: 3,
    titre: "Voir le statut des services",
    consigne: "Affichez l'état de tous les services de la stack Compose.",
    starter: "docker compose ",
    validation: (v) => /docker\s+compose\s+ps|docker-compose\s+ps/.test(v.trim()),
    solution: "docker compose ps",
    explication: "<code>docker compose ps</code> liste les services avec leur état, ports exposés et commande en cours."
  },
  {
    id: 4,
    titre: "Logs d'un service en temps réel",
    consigne: "Suivez les logs du service <code>api</code> en temps réel.",
    starter: "docker compose ",
    validation: (v) => /docker\s+compose\s+logs\s+-f\s+api|docker-compose\s+logs\s+-f\s+api/.test(v.trim()),
    solution: "docker compose logs -f api",
    explication: "<code>docker compose logs -f api</code> suit les logs du service api en temps réel, comme <code>docker logs -f</code>."
  },
  {
    id: 5,
    titre: "Shell dans un service",
    consigne: "Ouvrez un shell bash dans le service <code>api</code>.",
    starter: "docker compose ",
    validation: (v) => /docker\s+compose\s+exec\s+api\s+bash|docker-compose\s+exec\s+api\s+bash/.test(v.trim()),
    solution: "docker compose exec api bash",
    explication: "<code>docker compose exec</code> exécute une commande dans un service en cours d'exécution — pas besoin de <code>-it</code> (mode interactif par défaut)."
  },
  {
    id: 6,
    titre: "Rebuilder et redémarrer",
    consigne: "Démarrez la stack en forçant la reconstruction de toutes les images.",
    starter: "docker compose ",
    validation: (v) => /docker\s+compose\s+up\s+(--build\s+-d|-d\s+--build)|docker-compose\s+up\s+(--build\s+-d|-d\s+--build)/.test(v.trim()),
    solution: "docker compose up --build -d",
    explication: "<code>--build</code> force la reconstruction des images avant de démarrer — utile après des changements de code ou Dockerfile."
  },
  {
    id: 7,
    titre: "Service image dans Compose",
    consigne: "Écrivez la section YAML pour un service <code>redis</code> utilisant l'image <code>redis:7-alpine</code> et redémarrant toujours.",
    starter: "",
    validation: (v) => /redis:/i.test(v) && /image:\s*(["'])?redis:7-alpine/i.test(v) && /restart:\s*(["'])?always/i.test(v),
    solution: `  redis:
    image: redis:7-alpine
    restart: always`,
    explication: "La clé <code>image:</code> spécifie l'image à utiliser. <code>restart: always</code> redémarre le service à chaque arrêt."
  },
  {
    id: 8,
    titre: "Service avec build et port",
    consigne: "Définissez un service <code>web</code> buildé depuis le répertoire courant (<code>.</code>) et exposant le port 3000 (hôte) sur 3000 (conteneur).",
    starter: "",
    validation: (v) => /web:/i.test(v) && /build:\s*(["'])?\./.test(v) && /['""]?3000:3000/.test(v),
    solution: `  web:
    build: .
    ports:
      - "3000:3000"`,
    explication: "<code>build: .</code> construit depuis le Dockerfile du répertoire courant. <code>ports</code> est une liste de mappings hôte:conteneur."
  },
  {
    id: 9,
    titre: "depends_on avec healthcheck",
    consigne: "Ajoutez au service <code>api</code> une dépendance sur le service <code>db</code> avec la condition <code>service_healthy</code>.",
    starter: "",
    validation: (v) => /depends_on:/i.test(v) && /db:/i.test(v) && /condition:\s*(["'])?service_healthy/i.test(v),
    solution: `    depends_on:
      db:
        condition: service_healthy`,
    explication: "<code>condition: service_healthy</code> attend que le healthcheck du service <code>db</code> passe avant de démarrer le service dépendant."
  },
  {
    id: 10,
    titre: "Scaler un service",
    consigne: "Scalez le service <code>api</code> à 3 instances avec la commande Compose.",
    starter: "docker compose ",
    validation: (v) => /docker\s+compose\s+(up|scale).*api.*3|docker-compose\s+(up|scale).*api.*3/.test(v.trim()),
    solution: "docker compose up -d --scale api=3",
    explication: "<code>--scale api=3</code> démarre 3 répliques du service api. Nécessite de ne pas avoir de <code>container_name</code> fixé dans le fichier Compose."
  }
];
