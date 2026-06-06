/* D03 — Gestion des conteneurs : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Conteneur nommé avec restart",
    consigne: "Lancez un conteneur nginx en arrière-plan, nommé <code>webserver</code>, avec une politique de restart <code>unless-stopped</code>.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-d.*--name\s+webserver.*--restart\s+unless-stopped.*nginx/.test(v) ||
                       /docker\s+run\s+.*--restart\s+unless-stopped.*--name\s+webserver.*-d.*nginx/.test(v) ||
                       /docker\s+run\s+.*-d.*--restart\s+unless-stopped.*--name\s+webserver.*nginx/.test(v),
    solution: "docker run -d --name webserver --restart unless-stopped nginx",
    explication: "<code>--restart unless-stopped</code> redémarre automatiquement le conteneur si Docker redémarre, sauf s'il a été arrêté manuellement."
  },
  {
    id: 2,
    titre: "Mapping de port spécifique",
    consigne: "Lancez un conteneur PostgreSQL en arrière-plan, avec le port 5432 mappé vers le port 5432 de l'hôte et la variable <code>POSTGRES_PASSWORD=secret</code>.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-d.*-p\s+5432:5432.*-e\s+POSTGRES_PASSWORD=secret.*postgres/.test(v) ||
                       /docker\s+run\s+.*-d.*-e\s+POSTGRES_PASSWORD=secret.*-p\s+5432:5432.*postgres/.test(v),
    solution: "docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=secret postgres",
    explication: "<code>-p 5432:5432</code> mappe le port hôte sur le port conteneur. <code>-e</code> passe la variable d'environnement requise par l'image postgres."
  },
  {
    id: 3,
    titre: "Shell dans un conteneur actif",
    consigne: "Ouvrez un shell bash interactif dans le conteneur nommé <code>webserver</code> qui tourne déjà.",
    starter: "docker ",
    validation: (v) => /docker\s+exec\s+-it\s+webserver\s+bash/.test(v.trim()),
    solution: "docker exec -it webserver bash",
    explication: "<code>docker exec</code> exécute une commande dans un conteneur déjà en cours d'exécution. <code>-it</code> pour mode interactif avec terminal."
  },
  {
    id: 4,
    titre: "Suivre les logs en temps réel",
    consigne: "Suivez les logs du conteneur <code>webserver</code> en temps réel, en affichant seulement les 20 dernières lignes au démarrage.",
    starter: "docker ",
    validation: (v) => /docker\s+logs\s+-f\s+--tail\s+20\s+webserver|docker\s+logs\s+--tail\s+20\s+-f\s+webserver/.test(v.trim()),
    solution: "docker logs -f --tail 20 webserver",
    explication: "<code>-f</code> suit les logs en temps réel. <code>--tail 20</code> n'affiche que les 20 dernières lignes existantes avant de suivre."
  },
  {
    id: 5,
    titre: "Inspecter l'IP d'un conteneur",
    consigne: "Affichez l'adresse IP du conteneur <code>webserver</code> en utilisant <code>docker inspect</code> avec le format Go template.",
    starter: "docker inspect ",
    validation: (v) => /docker\s+inspect\s+--format.*NetworkSettings.*IPAddress.*webserver|docker\s+inspect\s+.*webserver.*--format.*NetworkSettings.*IPAddress/.test(v),
    solution: "docker inspect --format '{{.NetworkSettings.IPAddress}}' webserver",
    explication: "<code>--format</code> utilise les Go templates pour extraire une valeur spécifique du JSON retourné par inspect."
  },
  {
    id: 6,
    titre: "Copier un fichier vers un conteneur",
    consigne: "Copiez le fichier local <code>./nginx.conf</code> vers <code>/etc/nginx/nginx.conf</code> dans le conteneur <code>webserver</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+cp\s+\.?\/?\s*nginx\.conf\s+webserver:\/etc\/nginx\/nginx\.conf/.test(v) ||
                       /docker\s+cp\s+nginx\.conf\s+webserver:\/etc\/nginx\/nginx\.conf/.test(v),
    solution: "docker cp ./nginx.conf webserver:/etc/nginx/nginx.conf",
    explication: "<code>docker cp</code> copie des fichiers entre l'hôte et le conteneur. Format: <code>source destination</code> où la destination conteneur est <code>nom:/chemin</code>."
  },
  {
    id: 7,
    titre: "Métriques temps réel",
    consigne: "Affichez les métriques CPU/RAM de tous les conteneurs actifs en un snapshot unique (sans suivre en continu).",
    starter: "docker ",
    validation: (v) => /docker\s+stats\s+--no-stream/.test(v.trim()),
    solution: "docker stats --no-stream",
    explication: "<code>docker stats</code> affiche les métriques en temps réel par défaut. <code>--no-stream</code> prend un snapshot unique et quitte."
  },
  {
    id: 8,
    titre: "Variables depuis un fichier",
    consigne: "Lancez l'image <code>monapp</code> en arrière-plan en chargeant toutes les variables d'environnement depuis le fichier <code>.env</code>.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-d.*--env-file\s+\.env.*monapp|docker\s+run\s+.*--env-file\s+\.env.*-d.*monapp/.test(v.trim()),
    solution: "docker run -d --env-file .env monapp",
    explication: "<code>--env-file .env</code> charge toutes les variables définies dans le fichier .env — plus propre que de multiplier les <code>-e</code>."
  },
  {
    id: 9,
    titre: "Mettre à jour les limites",
    consigne: "Mettez à jour le conteneur <code>webserver</code> en cours d'exécution pour limiter à 512 Mo de mémoire et 1 CPU.",
    starter: "docker ",
    validation: (v) => /docker\s+update\s+.*--memory\s+512m.*--cpus\s+1\s+webserver|docker\s+update\s+.*--cpus\s+1.*--memory\s+512m\s+webserver/.test(v.trim()),
    solution: "docker update --memory 512m --cpus 1 webserver",
    explication: "<code>docker update</code> modifie les paramètres de ressources d'un conteneur en cours d'exécution sans avoir à le recréer."
  },
  {
    id: 10,
    titre: "Nettoyage des conteneurs arrêtés",
    consigne: "Supprimez tous les conteneurs arrêtés en une seule commande.",
    starter: "docker ",
    validation: (v) => /docker\s+container\s+prune/.test(v.trim()),
    solution: "docker container prune",
    explication: "<code>docker container prune</code> supprime tous les conteneurs à l'état <em>exited</em>. Ajouter <code>-f</code> pour ne pas demander confirmation."
  }
];
