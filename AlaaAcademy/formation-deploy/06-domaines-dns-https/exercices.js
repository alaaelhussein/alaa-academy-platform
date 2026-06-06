/* W06 — Domaines, DNS & HTTPS : données des exercices */
const EXERCICES = [
  {
    id: 1,
    titre: "Enregistrement A pour Vercel",
    consigne: "Créez l'enregistrement DNS de type A pour pointer l'apex (<code>@</code>) vers l'IP Vercel <code>76.76.21.21</code>.",
    starter: "Type: A\nNom: @\nValeur: ",
    validation: (v) => /76\.76\.21\.21/.test(v.trim()),
    solution: "Type: A\nNom: @\nValeur: 76.76.21.21\nTTL: 300",
    explication: "L'enregistrement <code>A</code> pointe un domaine vers une adresse IPv4. <code>@</code> représente l'apex du domaine (ex: monsite.fr sans sous-domaine)."
  },
  {
    id: 2,
    titre: "CNAME www pour Vercel",
    consigne: "Créez l'enregistrement CNAME pour <code>www</code> pointant vers <code>cname.vercel-dns.com</code>.",
    starter: "Type: CNAME\nNom: www\nValeur: ",
    validation: (v) => /cname\.vercel-dns\.com/.test(v.trim()),
    solution: "Type: CNAME\nNom: www\nValeur: cname.vercel-dns.com\nTTL: 300",
    explication: "Le <code>CNAME</code> crée un alias vers un autre hostname. Vercel gère ensuite automatiquement les IPs derrière <code>cname.vercel-dns.com</code>."
  },
  {
    id: 3,
    titre: "4 enregistrements A pour GitHub Pages",
    consigne: "Listez les 4 adresses IP à configurer en enregistrements A pour GitHub Pages.",
    starter: "185.199.",
    validation: (v) => v.includes('185.199.108.153') && v.includes('185.199.109.153') && v.includes('185.199.110.153') && v.includes('185.199.111.153'),
    solution: "185.199.108.153\n185.199.109.153\n185.199.110.153\n185.199.111.153",
    explication: "GitHub Pages utilise 4 IPs redondantes pour la haute disponibilité. Toutes doivent être configurées en enregistrements A pour votre domaine apex."
  },
  {
    id: 4,
    titre: "Sous-domaine api",
    consigne: "Créez un sous-domaine <code>api</code> pointant vers <code>monapi.railway.app</code> via un enregistrement CNAME.",
    starter: "Type: CNAME\nNom: api\nValeur: ",
    validation: (v) => /monapi\.railway\.app/.test(v.trim()),
    solution: "Type: CNAME\nNom: api\nValeur: monapi.railway.app\nTTL: 300",
    explication: "Les sous-domaines via CNAME permettent de pointer vers des services externes. <code>api.monsite.fr</code> → Railway, <code>staging.monsite.fr</code> → Vercel preview, etc."
  },
  {
    id: 5,
    titre: "Enregistrement TXT de vérification",
    consigne: "Créez un enregistrement TXT pour vérifier la propriété du domaine pour Vercel. Nom : <code>_vercel</code>, valeur : <code>vc-domain-verify=abc123</code>.",
    starter: "Type: TXT\nNom: _vercel\nValeur: ",
    validation: (v) => /vc-domain-verify=/.test(v.trim()),
    solution: 'Type: TXT\nNom: _vercel\nValeur: "vc-domain-verify=abc123"',
    explication: "Les enregistrements TXT permettent aux services de vérifier la propriété d'un domaine sans modifier le routing. Vercel, Google, etc. utilisent cette méthode."
  },
  {
    id: 6,
    titre: "Ajouter un domaine via Vercel CLI",
    consigne: "Ajoutez le domaine personnalisé <code>monsite.fr</code> à votre projet Vercel via la CLI.",
    starter: "vercel domains ",
    validation: (v) => /vercel\s+domains\s+add\s+monsite\.fr/.test(v.trim()),
    solution: "vercel domains add monsite.fr",
    explication: "<code>vercel domains add</code> associe le domaine au projet. Vercel génère ensuite les instructions DNS à configurer chez votre registrar."
  },
  {
    id: 7,
    titre: "Fichier CNAME GitHub Pages",
    consigne: "Quel contenu doit contenir le fichier <code>CNAME</code> pour configurer le domaine <code>monsite.fr</code> sur GitHub Pages ?",
    starter: "",
    validation: (v) => /^monsite\.fr\s*$/.test(v.trim()),
    solution: "monsite.fr",
    explication: "Le fichier CNAME à la racine du site publié indique à GitHub Pages quel domaine personnalisé utiliser. Une seule ligne, sans protocole."
  },
  {
    id: 8,
    titre: "Vérifier la propagation DNS",
    consigne: "Écrivez la commande pour vérifier les enregistrements A de <code>monsite.fr</code> avec l'outil en ligne de commande <code>nslookup</code>.",
    starter: "nslookup ",
    validation: (v) => /nslookup\s+monsite\.fr/.test(v.trim()),
    solution: "nslookup monsite.fr",
    explication: "<code>nslookup monsite.fr</code> interroge les DNS pour résoudre le domaine. Utile pour vérifier que les changements se sont propagés (peut prendre jusqu'à 48h)."
  },
  {
    id: 9,
    titre: "Vérification DNS avec dig",
    consigne: "Vérifiez les enregistrements A de <code>monsite.fr</code> avec la commande <code>dig</code>.",
    starter: "dig ",
    validation: (v) => /dig\s+monsite\.fr/.test(v.trim()),
    solution: "dig monsite.fr A",
    explication: "<code>dig monsite.fr A</code> interroge les serveurs DNS pour les enregistrements A. Plus détaillé que <code>nslookup</code>, il montre les serveurs DNS consultés."
  },
  {
    id: 10,
    titre: "Header HSTS dans netlify.toml",
    consigne: "Ajoutez le header HSTS dans <code>netlify.toml</code> pour forcer HTTPS pendant 1 an.",
    starter: "[[headers]]\n  for = \"/*\"\n    [headers.values]\n    ",
    validation: (v) => /Strict-Transport-Security/.test(v) && /max-age/.test(v),
    solution: '[[headers]]\n  for = "/*"\n    [headers.values]\n    Strict-Transport-Security = "max-age=31536000; includeSubDomains; preload"',
    explication: "HSTS indique aux navigateurs de ne jamais accéder au site en HTTP. <code>includeSubDomains</code> couvre aussi les sous-domaines. <code>preload</code> permet l'inscription dans la liste HSTS des navigateurs."
  }
];
