/* W07 — Hostinger & VPS : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Connexion SSH au VPS",
    consigne: "Connectez-vous en SSH à un VPS avec l'utilisateur <code>ubuntu</code> et l'IP <code>203.0.113.42</code>.",
    starter: "ssh ",
    validation: (v) => /ssh\s+ubuntu@203\.0\.113\.42/.test(v.trim()),
    solution: "ssh ubuntu@203.0.113.42",
    explication: "<code>ssh user@ip</code> établit une connexion sécurisée au serveur. La première connexion demande de confirmer l'empreinte du serveur. Utilisez une clé SSH plutôt qu'un mot de passe."
  },
  {
    id: 2,
    titre: "Mettre à jour Ubuntu",
    consigne: "Mettez à jour la liste des paquets et installez les mises à jour disponibles sur Ubuntu.",
    starter: "sudo ",
    validation: (v) => /sudo\s+apt\s+update/.test(v) && /apt\s+upgrade/.test(v),
    solution: "sudo apt update && sudo apt upgrade -y",
    explication: "<code>apt update</code> met à jour la liste des paquets disponibles. <code>apt upgrade -y</code> installe les mises à jour sans demander confirmation."
  },
  {
    id: 3,
    titre: "Installer PM2",
    consigne: "Installez PM2 globalement avec npm.",
    starter: "npm ",
    validation: (v) => /npm\s+install\s+-g\s+pm2/.test(v.trim()),
    solution: "npm install -g pm2",
    explication: "PM2 (Process Manager 2) est le gestionnaire de processus Node.js de référence. Il maintient les apps en ligne, gère les logs et redémarre automatiquement."
  },
  {
    id: 4,
    titre: "Démarrer une app avec PM2",
    consigne: "Démarrez le fichier <code>dist/server.js</code> avec PM2 en lui donnant le nom <code>mon-api</code>.",
    starter: "pm2 ",
    validation: (v) => /pm2\s+start\s+.*dist\/server\.js.*--name\s+mon-api|pm2\s+start\s+.*--name\s+mon-api.*dist\/server\.js/.test(v.trim()),
    solution: "pm2 start dist/server.js --name mon-api",
    explication: "<code>--name</code> donne un nom lisible au processus. Sans ce flag, PM2 utilise le nom du fichier. Le nom est utilisé pour arrêter/redémarrer l'app."
  },
  {
    id: 5,
    titre: "Persistance PM2 après reboot",
    consigne: "Sauvegardez la liste des processus PM2 et configurez le démarrage automatique après reboot.",
    starter: "pm2 ",
    validation: (v) => /pm2\s+save/.test(v) && /pm2\s+startup/.test(v),
    solution: "pm2 save && pm2 startup",
    explication: "<code>pm2 save</code> enregistre la liste des processus actifs. <code>pm2 startup</code> génère la commande à exécuter pour activer le démarrage automatique."
  },
  {
    id: 6,
    titre: "Config Nginx pour fichiers statiques",
    consigne: "Écrivez un bloc <code>server</code> Nginx minimal pour servir des fichiers statiques depuis <code>/var/www/dist</code> sur le port 80.",
    starter: "server {\n  listen 80;\n  ",
    validation: (v) => /root\s+\/var\/www/.test(v) && /listen\s+80/.test(v),
    solution: "server {\n  listen 80;\n  server_name monsite.fr;\n  root /var/www/dist;\n  index index.html;\n  location / {\n    try_files $uri $uri/ /index.html;\n  }\n}",
    explication: "<code>try_files $uri $uri/ /index.html</code> est essentiel pour les SPA : si le fichier n'existe pas, renvoie <code>index.html</code> pour que React/Vue Router gère la route."
  },
  {
    id: 7,
    titre: "Tester la config Nginx",
    consigne: "Testez la syntaxe de la configuration Nginx avant de la recharger.",
    starter: "sudo ",
    validation: (v) => /sudo\s+nginx\s+-t/.test(v.trim()),
    solution: "sudo nginx -t",
    explication: "<code>nginx -t</code> vérifie la syntaxe sans redémarrer Nginx. Toujours faire ce test avant de recharger pour éviter d'interrompre le service."
  },
  {
    id: 8,
    titre: "Recharger Nginx",
    consigne: "Rechargez la configuration Nginx sans interrompre les connexions existantes.",
    starter: "sudo ",
    validation: (v) => /sudo\s+systemctl\s+reload\s+nginx/.test(v.trim()),
    solution: "sudo systemctl reload nginx",
    explication: "<code>reload</code> applique la nouvelle config sans couper les connexions actives. <code>restart</code> coupe toutes les connexions — à éviter en production."
  },
  {
    id: 9,
    titre: "Certificat SSL avec Certbot",
    consigne: "Obtenez un certificat SSL Let's Encrypt pour <code>monsite.fr</code> et <code>www.monsite.fr</code> avec Certbot.",
    starter: "sudo certbot ",
    validation: (v) => /sudo\s+certbot\s+--nginx.*-d\s+monsite\.fr|certbot\s+--nginx.*-d\s+monsite\.fr/.test(v.trim()),
    solution: "sudo certbot --nginx -d monsite.fr -d www.monsite.fr",
    explication: "<code>--nginx</code> configure automatiquement Nginx pour SSL. <code>-d</code> spécifie les domaines. Certbot renouvelle automatiquement les certificats avant expiration."
  },
  {
    id: 10,
    titre: "Logs PM2",
    consigne: "Affichez les 50 dernières lignes de logs de l'application PM2 <code>mon-api</code>.",
    starter: "pm2 ",
    validation: (v) => /pm2\s+logs\s+mon-api.*--lines\s+50|pm2\s+logs\s+.*--lines\s+50.*mon-api/.test(v.trim()),
    solution: "pm2 logs mon-api --lines 50",
    explication: "<code>pm2 logs</code> affiche les logs stdout et stderr. <code>--lines N</code> limite l'affichage. Sans nom d'app, affiche tous les processus."
  }
];
