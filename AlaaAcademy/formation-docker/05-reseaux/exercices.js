/* D05 — Réseaux Docker : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Lister les réseaux",
    consigne: "Listez tous les réseaux Docker présents sur votre système.",
    starter: "docker ",
    validation: (v) => /docker\s+network\s+ls/.test(v.trim()),
    solution: "docker network ls",
    explication: "<code>docker network ls</code> affiche tous les réseaux avec leur ID, nom, driver et scope."
  },
  {
    id: 2,
    titre: "Créer un réseau bridge",
    consigne: "Créez un réseau Docker nommé <code>app-network</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+network\s+create\s+app-network/.test(v.trim()),
    solution: "docker network create app-network",
    explication: "<code>docker network create</code> crée un réseau bridge personnalisé. Sur ce type de réseau, les conteneurs peuvent se résoudre par nom."
  },
  {
    id: 3,
    titre: "Conteneur sur un réseau spécifique",
    consigne: "Lancez le conteneur <code>api</code> (image <code>monapi</code>) en arrière-plan en le connectant au réseau <code>app-network</code>.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-d.*--name\s+api.*--network\s+app-network.*monapi|docker\s+run\s+.*-d.*--network\s+app-network.*--name\s+api.*monapi/.test(v.trim()),
    solution: "docker run -d --name api --network app-network monapi",
    explication: "<code>--network app-network</code> connecte le conteneur au réseau personnalisé dès sa création."
  },
  {
    id: 4,
    titre: "Connecter un conteneur existant",
    consigne: "Connectez le conteneur existant <code>database</code> au réseau <code>app-network</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+network\s+connect\s+app-network\s+database/.test(v.trim()),
    solution: "docker network connect app-network database",
    explication: "<code>docker network connect</code> ajoute un conteneur déjà en cours d'exécution à un réseau supplémentaire."
  },
  {
    id: 5,
    titre: "Inspecter un réseau",
    consigne: "Inspectez le réseau <code>app-network</code> pour voir les conteneurs qui y sont connectés.",
    starter: "docker ",
    validation: (v) => /docker\s+network\s+inspect\s+app-network/.test(v.trim()),
    solution: "docker network inspect app-network",
    explication: "<code>docker network inspect</code> retourne un JSON détaillé avec les conteneurs connectés, la plage IP, les options du driver."
  },
  {
    id: 6,
    titre: "Conteneur en mode host",
    consigne: "Lancez nginx en arrière-plan en utilisant le réseau <strong>host</strong> de l'hôte (pas d'isolation réseau).",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-d.*--network\s+host.*nginx|docker\s+run\s+.*-d.*--net\s+host.*nginx/.test(v.trim()),
    solution: "docker run -d --network host nginx",
    explication: "Le mode <code>host</code> supprime l'isolation réseau — le conteneur partage directement le réseau de la machine hôte. Pas de <code>-p</code> nécessaire."
  },
  {
    id: 7,
    titre: "Déconnecter un conteneur",
    consigne: "Déconnectez le conteneur <code>api</code> du réseau <code>app-network</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+network\s+disconnect\s+app-network\s+api/.test(v.trim()),
    solution: "docker network disconnect app-network api",
    explication: "<code>docker network disconnect</code> retire un conteneur d'un réseau sans l'arrêter."
  },
  {
    id: 8,
    titre: "Supprimer un réseau",
    consigne: "Supprimez le réseau <code>app-network</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+network\s+rm\s+app-network|docker\s+network\s+remove\s+app-network/.test(v.trim()),
    solution: "docker network rm app-network",
    explication: "<code>docker network rm</code> supprime le réseau. Impossible si des conteneurs y sont encore connectés."
  },
  {
    id: 9,
    titre: "Réseau avec sous-réseau personnalisé",
    consigne: "Créez un réseau <code>backend-net</code> avec le sous-réseau <code>172.20.0.0/16</code>.",
    starter: "docker network create ",
    validation: (v) => /docker\s+network\s+create\s+.*--subnet\s+172\.20\.0\.0\/16\s+backend-net|docker\s+network\s+create\s+.*backend-net.*--subnet\s+172\.20\.0\.0\/16/.test(v.trim()),
    solution: "docker network create --subnet 172.20.0.0/16 backend-net",
    explication: "<code>--subnet</code> définit la plage d'adresses IP du réseau. Utile pour configurer des règles de pare-feu ou éviter les conflits."
  },
  {
    id: 10,
    titre: "Nettoyer les réseaux inutilisés",
    consigne: "Supprimez tous les réseaux Docker qui ne sont pas utilisés par au moins un conteneur.",
    starter: "docker ",
    validation: (v) => /docker\s+network\s+prune/.test(v.trim()),
    solution: "docker network prune",
    explication: "<code>docker network prune</code> supprime les réseaux orphelins. Les réseaux par défaut (bridge, host, none) ne sont jamais supprimés."
  }
];
