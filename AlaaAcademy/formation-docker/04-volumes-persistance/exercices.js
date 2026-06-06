/* D04 — Volumes & Persistance : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Créer un volume nommé",
    consigne: "Créez un volume Docker nommé <code>dbdata</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+volume\s+create\s+dbdata/.test(v.trim()),
    solution: "docker volume create dbdata",
    explication: "<code>docker volume create</code> crée un volume géré par Docker. Les données sont stockées dans <code>/var/lib/docker/volumes/</code> sur l'hôte."
  },
  {
    id: 2,
    titre: "Lister les volumes",
    consigne: "Listez tous les volumes Docker présents sur votre système.",
    starter: "docker ",
    validation: (v) => /docker\s+volume\s+ls/.test(v.trim()),
    solution: "docker volume ls",
    explication: "<code>docker volume ls</code> affiche tous les volumes avec leur driver et leur nom."
  },
  {
    id: 3,
    titre: "PostgreSQL avec volume persistant",
    consigne: "Lancez PostgreSQL en arrière-plan avec le volume <code>pgdata</code> monté sur <code>/var/lib/postgresql/data</code> et le mot de passe <code>secret</code>.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-d.*-v\s+pgdata:\/var\/lib\/postgresql\/data.*-e\s+POSTGRES_PASSWORD=secret.*postgres/.test(v) ||
                       /docker\s+run\s+.*-d.*-e\s+POSTGRES_PASSWORD=secret.*-v\s+pgdata:\/var\/lib\/postgresql\/data.*postgres/.test(v),
    solution: "docker run -d -v pgdata:/var/lib/postgresql/data -e POSTGRES_PASSWORD=secret postgres:15",
    explication: "<code>-v pgdata:/var/lib/postgresql/data</code> monte le volume <code>pgdata</code> sur le chemin où PostgreSQL stocke ses données."
  },
  {
    id: 4,
    titre: "Bind mount du code source",
    consigne: "Lancez <code>node:18-alpine npm start</code> en montant le dossier courant <code>$(pwd)</code> sur <code>/app</code> dans le conteneur.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-v\s+\$\(pwd\):\/app.*node:18-alpine\s+npm\s+start|docker\s+run\s+.*-v\s+\$\{PWD\}:\/app.*node:18-alpine\s+npm\s+start/.test(v),
    solution: "docker run -v $(pwd):/app node:18-alpine npm start",
    explication: "Le bind mount <code>$(pwd):/app</code> monte le code source de l'hôte dans le conteneur — tout changement est immédiatement reflété (hot reload)."
  },
  {
    id: 5,
    titre: "Volume read-only",
    consigne: "Montez le fichier local <code>./nginx.conf</code> dans <code>/etc/nginx/nginx.conf</code> du conteneur en mode <strong>lecture seule</strong>.",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-v\s+\.?\/?\s*nginx\.conf:\/etc\/nginx\/nginx\.conf:ro/.test(v),
    solution: "docker run -v ./nginx.conf:/etc/nginx/nginx.conf:ro nginx",
    explication: "<code>:ro</code> à la fin du montage le rend read-only — le conteneur ne peut pas modifier le fichier."
  },
  {
    id: 6,
    titre: "Inspecter un volume",
    consigne: "Inspectez le volume <code>pgdata</code> pour voir son emplacement sur l'hôte.",
    starter: "docker ",
    validation: (v) => /docker\s+volume\s+inspect\s+pgdata/.test(v.trim()),
    solution: "docker volume inspect pgdata",
    explication: "<code>docker volume inspect</code> retourne un JSON avec le chemin Mountpoint, le driver, les labels et les options du volume."
  },
  {
    id: 7,
    titre: "tmpfs mount",
    consigne: "Lancez l'image <code>monapp</code> avec un montage <code>tmpfs</code> sur <code>/tmp</code> (stockage en RAM, non persistant).",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*--tmpfs\s+\/tmp.*monapp|docker\s+run\s+.*--mount\s+type=tmpfs.*target=\/tmp.*monapp/.test(v),
    solution: "docker run --tmpfs /tmp monapp",
    explication: "<code>--tmpfs /tmp</code> monte un système de fichiers en RAM — idéal pour les données sensibles temporaires ou les caches."
  },
  {
    id: 8,
    titre: "Dev : code + node_modules isolés",
    consigne: "Lancez <code>node:18-alpine npm run dev</code> en montant le code (<code>$(pwd):/app</code>) mais en isolant <code>node_modules</code> avec un volume anonyme (<code>/app/node_modules</code>).",
    starter: "docker run ",
    validation: (v) => /docker\s+run\s+.*-v\s+\$\(?[{(]?PWD[)}]?\)?:\/app.*-v\s+\/app\/node_modules.*node:18-alpine\s+npm\s+run\s+dev/.test(v) ||
                       /docker\s+run\s+.*-v\s+\/app\/node_modules.*-v\s+\$\(?[{(]?PWD[)}]?\)?:\/app.*node:18-alpine\s+npm\s+run\s+dev/.test(v),
    solution: "docker run -v $(pwd):/app -v /app/node_modules node:18-alpine npm run dev",
    explication: "<code>-v /app/node_modules</code> crée un volume anonyme qui masque le dossier node_modules de l'hôte — les dépendances installées dans le conteneur restent indépendantes."
  },
  {
    id: 9,
    titre: "Supprimer un volume",
    consigne: "Supprimez le volume nommé <code>pgdata</code>.",
    starter: "docker ",
    validation: (v) => /docker\s+volume\s+rm\s+pgdata/.test(v.trim()),
    solution: "docker volume rm pgdata",
    explication: "<code>docker volume rm</code> supprime le volume et toutes ses données. Impossible si un conteneur l'utilise encore."
  },
  {
    id: 10,
    titre: "Nettoyer les volumes inutilisés",
    consigne: "Supprimez tous les volumes Docker qui ne sont pas utilisés par un conteneur actif.",
    starter: "docker ",
    validation: (v) => /docker\s+volume\s+prune/.test(v.trim()),
    solution: "docker volume prune",
    explication: "<code>docker volume prune</code> libère l'espace disque des volumes orphelins. Ajouter <code>-f</code> pour ne pas demander confirmation."
  }
];
