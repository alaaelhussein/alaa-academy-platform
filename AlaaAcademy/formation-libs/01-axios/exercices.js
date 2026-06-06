// L01 — Axios — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('axios.get'))
      return '❌ Utilisez axios.get() pour effectuer la requête GET';
    if (!code.includes('.then') && !code.includes('await'))
      return '❌ Traitez la réponse avec .then() ou async/await';
    if (!code.includes('jsonplaceholder') && !code.includes('dummyjson') && !code.includes('http'))
      return '❌ Passez une URL valide à axios.get()';
    return '✅ GET simple avec Axios — parfait !';
  },
  2(code) {
    if (!code.includes('axios.get'))
      return '❌ Utilisez axios.get() pour la requête';
    if (!code.includes('params') && !code.includes('_limit') && !code.includes('?'))
      return '❌ Ajoutez des paramètres de query via { params: { ... } } ou directement dans l\'URL';
    return '✅ GET avec paramètres configuré correctement !';
  },
  3(code) {
    if (!code.includes('axios.post'))
      return '❌ Utilisez axios.post() pour créer une ressource';
    if (!code.includes('{') || (!code.includes('title') && !code.includes('body') && !code.includes('name')))
      return '❌ Passez un objet de données en 2ème argument d\'axios.post()';
    return '✅ POST avec corps JSON — excellente maîtrise !';
  },
  4(code) {
    if (!code.includes('axios.put'))
      return '❌ Utilisez axios.put() pour mettre à jour entièrement une ressource';
    if (!code.includes('/posts/') && !code.includes('/users/') && !code.includes('/1') && !code.includes('/2'))
      return '❌ Ciblez une ressource spécifique avec son ID dans l\'URL (ex: /posts/1)';
    return '✅ PUT vers une ressource spécifique — bien joué !';
  },
  5(code) {
    if (!code.includes('axios.delete'))
      return '❌ Utilisez axios.delete() pour supprimer une ressource';
    if (!code.includes('status') && !code.includes('.then') && !code.includes('await'))
      return '❌ Vérifiez le statut de la réponse (response.status)';
    return '✅ DELETE avec vérification du statut — parfait !';
  },
  6(code) {
    if (!code.includes('try') || !code.includes('catch'))
      return '❌ Entourez votre appel Axios avec try/catch pour gérer les erreurs';
    if (!code.includes('error.response') && !code.includes('error.message'))
      return '❌ Accédez à error.response (erreur HTTP) ou error.message dans le catch';
    return '✅ Gestion d\'erreurs try/catch avec error.response — excellent !';
  },
  7(code) {
    if (!code.includes('axios.create'))
      return '❌ Créez une instance avec axios.create({ baseURL: ... })';
    if (!code.includes('baseURL'))
      return '❌ Configurez au moins une baseURL dans axios.create()';
    return '✅ Instance Axios personnalisée avec axios.create() — super !';
  },
  8(code) {
    if (!code.includes('interceptors.request.use') && !code.includes('interceptors.request'))
      return '❌ Utilisez axios.interceptors.request.use() pour créer un intercepteur de requête';
    if (!code.includes('Authorization') && !code.includes('token') && !code.includes('headers'))
      return '❌ L\'intercepteur doit ajouter un header Authorization ou modifier les headers';
    return '✅ Intercepteur de requête avec Authorization — maîtrise avancée !';
  },
  9(code) {
    if (!code.includes('interceptors.response.use') && !code.includes('interceptors.response'))
      return '❌ Utilisez axios.interceptors.response.use() pour créer un intercepteur de réponse';
    if (!code.includes('return response') && !code.includes('return res'))
      return '❌ L\'intercepteur de réponse doit retourner la response dans le premier callback';
    return '✅ Intercepteur de réponse configuré — très bien !';
  },
  10(code) {
    if (!code.includes('Promise.all'))
      return '❌ Utilisez Promise.all() pour exécuter plusieurs requêtes en parallèle';
    const getCount = (code.match(/axios\.get/g) || []).length;
    if (getCount < 2)
      return '❌ Passez au moins 2 axios.get() dans Promise.all([...])';
    return '✅ Requêtes parallèles avec Promise.all + Axios — excellent !';
  }
};

const solutions = {
  1: `// EX1 — GET simple avec Axios
async function chargerPosts() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    console.log('Nombre de posts :', response.data.length);
    console.log('Premier post :', response.data[0]);
    console.log('Statut HTTP :', response.status);
  } catch (error) {
    console.error('Erreur :', error.message);
  }
}
chargerPosts();`,

  2: `// EX2 — GET avec paramètres de query
async function chargerPostsLimites() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
      params: {
        userId: 1,
        _limit: 5
      }
    });
    // URL générée : /posts?userId=1&_limit=5
    console.log('Posts récupérés :', response.data.length);
    response.data.forEach(post => console.log('-', post.title));
  } catch (error) {
    console.error('Erreur :', error.message);
  }
}
chargerPostsLimites();`,

  3: `// EX3 — POST avec corps JSON
async function creerPost() {
  try {
    const nouveauPost = {
      title: 'Mon nouvel article',
      body: 'Contenu de l\'article créé avec Axios',
      userId: 1
    };

    const response = await axios.post(
      'https://jsonplaceholder.typicode.com/posts',
      nouveauPost
    );

    console.log('Post créé :', response.data);
    console.log('ID attribué :', response.data.id);
    console.log('Statut :', response.status); // 201
  } catch (error) {
    console.error('Erreur lors de la création :', error.message);
  }
}
creerPost();`,

  4: `// EX4 — PUT pour mettre à jour une ressource
async function mettreAJourPost() {
  try {
    const postMisAJour = {
      id: 1,
      title: 'Titre entièrement modifié',
      body: 'Nouveau contenu complet du post',
      userId: 1
    };

    const response = await axios.put(
      'https://jsonplaceholder.typicode.com/posts/1',
      postMisAJour
    );

    console.log('Post mis à jour :', response.data);
    console.log('Statut :', response.status); // 200
  } catch (error) {
    console.error('Erreur :', error.message);
  }
}
mettreAJourPost();`,

  5: `// EX5 — DELETE avec vérification du statut
async function supprimerPost(id) {
  try {
    const response = await axios.delete(
      \`https://jsonplaceholder.typicode.com/posts/\${id}\`
    );

    if (response.status === 200) {
      console.log(\`Post \${id} supprimé avec succès\`);
      console.log('Réponse :', response.data); // {}
    }
  } catch (error) {
    console.error('Erreur lors de la suppression :', error.message);
    if (error.response?.status === 404) {
      console.error('Post introuvable');
    }
  }
}
supprimerPost(1);`,

  6: `// EX6 — Gestion d'erreurs avec try/catch
async function chargerUtilisateur(id) {
  try {
    const response = await axios.get(
      \`https://jsonplaceholder.typicode.com/users/\${id}\`
    );
    return response.data;

  } catch (error) {
    if (error.response) {
      // Erreur HTTP : serveur a répondu avec un code erreur
      console.error('Erreur HTTP :', error.response.status);
      console.error('Détails :', error.response.data);

      if (error.response.status === 404) {
        console.error('Utilisateur introuvable');
      } else if (error.response.status >= 500) {
        console.error('Erreur serveur interne');
      }
    } else if (error.request) {
      // Pas de réponse reçue (réseau, timeout)
      console.error('Pas de réponse du serveur');
    } else {
      // Erreur de configuration
      console.error('Erreur :', error.message);
    }
  }
}
chargerUtilisateur(9999); // ID inexistant → 404`,

  7: `// EX7 — Instance axios.create()
const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Utiliser l'instance — plus besoin de répéter la baseURL
async function chargerDonnees() {
  try {
    const users = await apiClient.get('/users');
    const posts = await apiClient.get('/posts', { params: { _limit: 3 } });

    console.log('Utilisateurs :', users.data.length);
    console.log('Posts :', posts.data.length);
  } catch (error) {
    console.error('Erreur :', error.message);
  }
}
chargerDonnees();`,

  8: `// EX8 — Intercepteur de requête (ajout du token d'authentification)
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com'
});

// Intercepteur : ajouter automatiquement le header Authorization
api.interceptors.request.use(
  (config) => {
    // Simuler un token JWT stocké en localStorage
    const token = 'mon-token-jwt-exemple';
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    console.log(\`→ \${config.method.toUpperCase()} \${config.baseURL}\${config.url}\`);
    return config; // TOUJOURS retourner config
  },
  (error) => Promise.reject(error)
);

// Tester l'intercepteur
async function tester() {
  const response = await api.get('/posts/1');
  console.log('Token ajouté automatiquement à chaque requête !');
  console.log('Post :', response.data.title);
}
tester();`,

  9: `// EX9 — Intercepteur de réponse (logging + gestion erreurs centralisée)
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com'
});

api.interceptors.response.use(
  (response) => {
    // Exécuté pour toute réponse 2xx réussie
    console.log(\`← \${response.status} \${response.config.url}\`);
    return response; // TOUJOURS retourner response
  },
  (error) => {
    // Exécuté pour toute erreur HTTP
    if (error.response) {
      console.error(\`← ERREUR \${error.response.status} \${error.config?.url}\`);
      if (error.response.status === 401) {
        console.warn('Session expirée — rediriger vers /login');
      }
      if (error.response.status === 429) {
        console.warn('Trop de requêtes — ralentir les appels');
      }
    } else {
      console.error('Erreur réseau :', error.message);
    }
    return Promise.reject(error);
  }
);

async function tester() {
  try {
    const res = await api.get('/posts/1');
    console.log('Réponse interceptée :', res.data.title);
  } catch (e) {
    console.error('Erreur gérée par l\'intercepteur');
  }
}
tester();`,

  10: `// EX10 — Requêtes parallèles avec Promise.all
async function chargerTableauDeBord() {
  try {
    console.log('Chargement en parallèle...');

    // Les 3 requêtes partent en même temps
    const [users, posts, todos] = await Promise.all([
      axios.get('https://jsonplaceholder.typicode.com/users'),
      axios.get('https://jsonplaceholder.typicode.com/posts', { params: { _limit: 10 } }),
      axios.get('https://jsonplaceholder.typicode.com/todos', { params: { _limit: 5 } })
    ]);

    console.log('Utilisateurs :', users.data.length);
    console.log('Articles :', posts.data.length);
    console.log('Tâches :', todos.data.length);

    return {
      utilisateurs: users.data,
      articles: posts.data,
      taches: todos.data
    };
  } catch (error) {
    // Si UNE requête échoue, toutes sont rejetées
    console.error('Erreur chargement tableau de bord :', error.message);
  }
}
chargerTableauDeBord().then(data => {
  if (data) console.log('Tableau de bord chargé avec succès !');
});`
};

function valider(num) {
  const code = document.getElementById('ed' + num).value.trim();
  if (!code) { show(num, '❌ Éditeur vide — écrivez du code !', false); return; }
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — étudiez-la puis réessayez !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'l01-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
