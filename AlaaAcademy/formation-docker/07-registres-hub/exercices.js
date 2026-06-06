/* D07 — Registres & Hub : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Se connecter à Docker Hub",
    consigne: "Connectez-vous à Docker Hub avec le nom d'utilisateur <code>monuser</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+login(\s+-u\s+monuser|\s+.*-u\s+monuser)?/.test(v.trim()),
    solution: "docker login -u monuser",
    explication: "<code>docker login</code> authentifie votre CLI auprès de Docker Hub. Le token est stocké dans votre config Docker."
  },
  {
    id: 2,
    titre: "Tagger une image pour Docker Hub",
    consigne: "Taguez l'image locale <code>monapp:latest</code> pour qu'elle soit publiable sur Docker Hub sous <code>monuser/monapp:latest</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+tag\s+monapp:latest\s+monuser\/monapp:latest/.test(v.trim()),
    solution: "docker tag monapp:latest monuser/monapp:latest",
    explication: "<code>docker tag source target</code> crée un alias. Pour Docker Hub, le format complet est <code>username/repository:tag</code>."
  },
  {
    id: 3,
    titre: "Pousser vers Docker Hub",
    consigne: "Poussez l'image <code>monuser/monapp:latest</code> vers Docker Hub.",
    starter: "docker ",
    validation: (v) => /docker\s+push\s+monuser\/monapp:latest/.test(v.trim()),
    solution: "docker push monuser/monapp:latest",
    explication: "<code>docker push</code> envoie l'image et ses layers vers le registre. Seuls les layers manquants sont envoyés."
  },
  {
    id: 4,
    titre: "Tags multiples SemVer",
    consigne: "Taguez <code>monapp:latest</code> avec le tag SemVer <code>monuser/monapp:1.2.0</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+tag\s+monapp:latest\s+monuser\/monapp:1\.2\.0/.test(v.trim()),
    solution: "docker tag monapp:latest monuser/monapp:1.2.0",
    explication: "Il est recommandé de pousser à la fois <code>:latest</code> et un tag SemVer précis pour la reproductibilité des déploiements."
  },
  {
    id: 5,
    titre: "Pousser tous les tags",
    consigne: "Poussez tous les tags de l'image <code>monuser/monapp</code> vers Docker Hub en une seule commande.",
    starter: "docker push ",
    validation: (v) => /docker\s+push\s+--all-tags\s+monuser\/monapp/.test(v.trim()),
    solution: "docker push --all-tags monuser/monapp",
    explication: "<code>--all-tags</code> pousse tous les tags locaux associés à ce repository en une seule opération."
  },
  {
    id: 6,
    titre: "Lancer un registre local",
    consigne: "Démarrez un registre Docker local en arrière-plan sur le port 5000, avec le volume <code>registry-data</code>.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-d.*-p\s+5000:5000.*registry:2|docker\s+run\s+.*-d.*registry:2.*-p\s+5000:5000/.test(v.trim()),
    solution: "docker run -d -p 5000:5000 -v registry-data:/var/lib/registry registry:2",
    explication: "L'image officielle <code>registry:2</code> lance un registre Docker compatible V2 sur le port 5000."
  },
  {
    id: 7,
    titre: "Pousser vers registre local",
    consigne: "Taguez <code>monapp:latest</code> pour le registre local (<code>localhost:5000/monapp:latest</code>) puis poussez-la.",
    starter: "docker tag ",
    validation: (v) => /docker\s+tag\s+monapp:latest\s+localhost:5000\/monapp:latest/.test(v.trim()),
    solution: "docker tag monapp:latest localhost:5000/monapp:latest",
    explication: "Pour utiliser un registre non-Hub, préfixez l'image avec l'adresse du registre : <code>hostname:port/nom:tag</code>."
  },
  {
    id: 8,
    titre: "Inspecter les manifestes multi-arch",
    consigne: "Inspectez les manifestes (architectures supportées) de l'image <code>monuser/monapp:latest</code> avec buildx.",
    starter: "docker buildx ",
    validation: (v) => /docker\s+buildx\s+imagetools\s+inspect\s+monuser\/monapp:latest/.test(v.trim()),
    solution: "docker buildx imagetools inspect monuser/monapp:latest",
    explication: "<code>docker buildx imagetools inspect</code> liste les architectures (linux/amd64, linux/arm64...) disponibles dans une image multi-arch."
  },
  {
    id: 9,
    titre: "Build multi-architecture",
    consigne: "Buildez et poussez une image multi-arch pour <code>linux/amd64</code> et <code>linux/arm64</code>, taguée <code>monuser/monapp:latest</code>.",
    starter: "docker buildx build ",
    validation: (v) => /docker\s+buildx\s+build\s+.*--platform\s+linux\/amd64,linux\/arm64.*--push/.test(v.trim()) ||
                       /docker\s+buildx\s+build\s+.*--push.*--platform\s+linux\/amd64,linux\/arm64/.test(v.trim()),
    solution: "docker buildx build --platform linux/amd64,linux/arm64 -t monuser/monapp:latest --push .",
    explication: "<code>--platform linux/amd64,linux/arm64</code> construit pour les deux architectures. <code>--push</code> pousse directement (pas de stockage local pour les multi-arch)."
  },
  {
    id: 10,
    titre: "Se déconnecter",
    consigne: "Déconnectez-vous de Docker Hub.",
    starter: "docker ",
    validation: (v) => /docker\s+logout/.test(v.trim()),
    solution: "docker logout",
    explication: "<code>docker logout</code> supprime les credentials stockés pour Docker Hub (ou un autre registre spécifié en argument)."
  }
];
