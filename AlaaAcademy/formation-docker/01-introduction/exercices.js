/* D01 — Introduction Docker : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Première commande Docker",
    consigne: "Lancez le conteneur de test Docker qui affiche 'Hello from Docker!' en utilisant l'image <code>hello-world</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+run\s+(--rm\s+)?hello-world/.test(v.trim()),
    solution: "docker run hello-world",
    explication: "<code>docker run hello-world</code> télécharge l'image hello-world si absente, crée un conteneur, l'exécute et affiche le message de bienvenue."
  },
  {
    id: 2,
    titre: "Conteneur interactif Ubuntu",
    consigne: "Démarrez un conteneur Ubuntu 22.04 en mode interactif avec un terminal bash. Utilisez <code>--rm</code> pour le supprimer automatiquement à la sortie.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-it.*--rm.*ubuntu:22\.04.*bash|docker\s+run\s+.*--rm.*-it.*ubuntu:22\.04.*bash/.test(v.trim()),
    solution: "docker run -it --rm ubuntu:22.04 bash",
    explication: "<code>-it</code> combine <code>-i</code> (stdin ouvert) et <code>-t</code> (pseudo-TTY). <code>--rm</code> supprime le conteneur automatiquement à la sortie."
  },
  {
    id: 3,
    titre: "Nginx en arrière-plan",
    consigne: "Lancez un conteneur nginx nommé <code>web</code> en mode détaché, en exposant le port 8080 de l'hôte sur le port 80 du conteneur.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-d.*--name\s+web.*-p\s+8080:80.*nginx|docker\s+run\s+.*-d.*-p\s+8080:80.*--name\s+web.*nginx/.test(v.trim()),
    solution: "docker run -d --name web -p 8080:80 nginx",
    explication: "<code>-d</code> lance en arrière-plan. <code>--name web</code> donne un nom lisible. <code>-p 8080:80</code> mappe port hôte 8080 → port conteneur 80."
  },
  {
    id: 4,
    titre: "Lister les images",
    consigne: "Listez toutes les images Docker présentes sur votre système (deux formes acceptées).",
    starter: "docker ",
    validation: (v) => /docker\s+(images|image\s+ls)/.test(v.trim()),
    solution: "docker images",
    explication: "<code>docker images</code> et <code>docker image ls</code> sont équivalents. Ils affichent : REPOSITORY, TAG, IMAGE ID, CREATED, SIZE."
  },
  {
    id: 5,
    titre: "Lister tous les conteneurs",
    consigne: "Affichez tous les conteneurs, y compris ceux qui sont arrêtés.",
    starter: "docker ",
    validation: (v) => /docker\s+ps\s+-a/.test(v.trim()),
    solution: "docker ps -a",
    explication: "Sans <code>-a</code>, <code>docker ps</code> n'affiche que les conteneurs en cours d'exécution. <code>-a</code> (all) inclut tous les états."
  },
  {
    id: 6,
    titre: "Voir les logs d'un conteneur",
    consigne: "Affichez les logs du conteneur nommé <code>web</code> en mode suivi (temps réel).",
    starter: "docker ",
    validation: (v) => /docker\s+logs\s+-f\s+web/.test(v.trim()),
    solution: "docker logs -f web",
    explication: "<code>docker logs web</code> affiche les logs existants. <code>-f</code> (follow) les suit en temps réel, comme <code>tail -f</code>."
  },
  {
    id: 7,
    titre: "Exécuter une commande dans un conteneur actif",
    consigne: "Ouvrez un shell bash interactif dans le conteneur nommé <code>web</code> qui est en cours d'exécution.",
    starter: "docker ",
    validation: (v) => /docker\s+exec\s+-it\s+web\s+bash/.test(v.trim()),
    solution: "docker exec -it web bash",
    explication: "<code>docker exec</code> exécute une commande dans un conteneur existant et actif. <code>-it</code> pour l'interactivité avec bash."
  },
  {
    id: 8,
    titre: "Arrêter et supprimer un conteneur",
    consigne: "Arrêtez puis supprimez le conteneur nommé <code>web</code> en une seule commande (force remove).",
    starter: "docker ",
    validation: (v) => /docker\s+rm\s+-f\s+web/.test(v.trim()),
    solution: "docker rm -f web",
    explication: "<code>docker rm -f</code> force l'arrêt du conteneur puis le supprime. Équivalent à <code>docker stop web && docker rm web</code>."
  },
  {
    id: 9,
    titre: "Inspecter un conteneur",
    consigne: "Affichez les informations détaillées (JSON) du conteneur nommé <code>web</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+inspect\s+web/.test(v.trim()),
    solution: "docker inspect web",
    explication: "<code>docker inspect</code> retourne un JSON complet : config réseau, volumes montés, variables d'env, état, IP, etc."
  },
  {
    id: 10,
    titre: "Nettoyage système",
    consigne: "Supprimez tous les conteneurs arrêtés, les images non utilisées, les réseaux et le cache de build Docker.",
    starter: "docker ",
    validation: (v) => /docker\s+system\s+prune/.test(v.trim()),
    solution: "docker system prune",
    explication: "<code>docker system prune</code> libère de l'espace disque. Ajouter <code>-a</code> pour inclure les images sans conteneur associé. <code>--volumes</code> pour inclure les volumes."
  }
];
