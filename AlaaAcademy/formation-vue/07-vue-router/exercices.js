// V07 — Vue Router — Exercices
// Validation, solutions, téléchargement

function esc(s) {
  return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('createRouter')) return '❌ Utiliser createRouter({ ... }) pour créer le router';
    if (!code.includes('createWebHashHistory')) return '❌ En CDN, utiliser createWebHashHistory() — pas createWebHistory()';
    if (!code.includes('routes')) return '❌ Passer un tableau routes: [ ... ] au createRouter';
    return '✅ createRouter configuré avec createWebHashHistory et un tableau de routes !';
  },
  2(code) {
    if (!code.includes('path')) return '❌ Chaque route doit avoir une propriété path';
    if (!code.includes('component')) return '❌ Chaque route doit avoir une propriété component';
    const routeMatches = code.match(/\{[^}]*path[^}]*\}/g);
    if (!routeMatches || routeMatches.length < 3) return '❌ Définir au moins 3 routes dans le tableau';
    return '✅ Tableau de 3+ routes avec path et component défini !';
  },
  3(code) {
    if (!code.includes('RouterLink') && !code.includes('router-link')) return '❌ Utiliser <RouterLink to="..."> pour la navigation déclarative';
    if (!code.includes('to=') && !code.includes(':to=')) return '❌ RouterLink doit avoir un attribut to="..." ou :to="..."';
    return '✅ RouterLink utilisé correctement pour la navigation !';
  },
  4(code) {
    if (!code.includes('RouterView') && !code.includes('router-view')) return '❌ Utiliser <RouterView /> pour afficher le composant de la route active';
    return '✅ RouterView positionné correctement pour l\'affichage dynamique !';
  },
  5(code) {
    if (!code.includes('useRoute')) return '❌ Utiliser useRoute() pour accéder aux informations de la route courante';
    if (!code.includes('params')) return '❌ Accéder aux paramètres avec route.params.id (ou le nom du param)';
    return '✅ useRoute() utilisé pour lire les paramètres de route !';
  },
  6(code) {
    if (!code.includes('useRouter')) return '❌ Utiliser useRouter() pour obtenir l\'instance du router';
    if (!code.includes('push') && !code.includes('replace')) return '❌ Naviguer avec router.push(...) ou router.replace(...)';
    return '✅ Navigation programmatique avec useRouter().push() correcte !';
  },
  7(code) {
    if (!code.includes('name:') && !code.includes("name: '") && !code.includes('name: "')) return '❌ Ajouter name: "nomRoute" à la définition de la route';
    if (!code.includes('name') || (!code.includes('push') && !code.includes('RouterLink'))) return '❌ Naviguer via le nom avec router.push({ name: "..." }) ou <RouterLink :to="{ name: \'...\' }">';
    return '✅ Route nommée définie et navigation par nom utilisée !';
  },
  8(code) {
    if (!code.includes('beforeEach')) return '❌ Utiliser router.beforeEach((to, from) => { ... })';
    if (!code.includes('to') || !code.includes('from')) return '❌ La fonction reçoit les arguments (to, from)';
    return '✅ Guard beforeEach enregistré pour journaliser les navigations !';
  },
  9(code) {
    if (!code.includes('query')) return '❌ Accéder aux query params avec route.query.page ou route.query.nomParam';
    if (!code.includes('useRoute')) return '❌ Utiliser useRoute() pour accéder à route.query';
    return '✅ Query params lus avec route.query correctement !';
  },
  10(code) {
    if (!code.includes('meta')) return '❌ Ajouter meta: { requiresAuth: true } à la route protégée';
    if (!code.includes('beforeEach')) return '❌ Utiliser router.beforeEach pour vérifier meta.requiresAuth';
    if (!code.includes('redirect') && !code.includes('return {') && !code.includes("return '")) return '❌ Rediriger vers /login si la route requiresAuth et l\'utilisateur n\'est pas authentifié';
    return '✅ Route protégée avec meta.requiresAuth et guard beforeEach correctement !';
  },
};

const solutions = {
  1: `// EX1 — createRouter avec configuration de base
const { createRouter, createWebHashHistory } = VueRouter;

// Composants simples pour la démonstration
const Accueil = { template: '<h1>Accueil</h1>' };
const Contact = { template: '<h1>Contact</h1>' };

const router = createRouter({
  history: createWebHashHistory(), // Obligatoire en CDN (pas de serveur)
  routes: [
    { path: '/', component: Accueil },
    { path: '/contact', component: Contact },
  ]
});

// Brancher sur l'application Vue
const app = createApp(App);
app.use(router);
app.mount('#app');`,

  2: `// EX2 — 3 routes avec path et component
const HomePage    = { template: '<div><h2>🏠 Accueil</h2><p>Page principale</p></div>' };
const ArticlesPage = { template: '<div><h2>📰 Articles</h2><p>Liste des articles</p></div>' };
const AboutPage   = { template: '<div><h2>ℹ️ À propos</h2><p>Infos sur nous</p></div>' };

const routes = [
  { path: '/',        component: HomePage },
  { path: '/articles',component: ArticlesPage },
  { path: '/about',   component: AboutPage },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});`,

  3: `// EX3 — RouterLink pour la navigation
const App = {
  template: \`
    <div>
      <nav style="display:flex;gap:1rem;padding:1rem">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink to="/articles">Articles</RouterLink>
        <RouterLink to="/about">À propos</RouterLink>
      </nav>
      <RouterView />
    </div>
  \`
};
// RouterLink génère un <a> qui navigue sans rechargement de page
// Il ajoute router-link-active si le chemin correspond`,

  4: `// EX4 — RouterView pour afficher le composant actif
const AppLayout = {
  template: \`
    <div>
      <header>
        <nav>
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/about">About</RouterLink>
        </nav>
      </header>

      <main>
        <!-- RouterView affiche le composant associé à la route active -->
        <RouterView />
      </main>

      <footer>
        <p>Mon application Vue Router</p>
      </footer>
    </div>
  \`
};`,

  5: `// EX5 — useRoute() pour lire les params (/user/:id)
const { useRoute } = VueRouter;
const { computed } = Vue;

const UserPage = {
  setup() {
    const route = useRoute();

    // route.params.id est une chaîne — convertir si besoin
    const userId = computed(() => route.params.id);
    const userName = computed(() => 'Utilisateur #' + userId.value);

    return { userId, userName };
  },
  template: \`
    <div>
      <h2>Profil {{ userName }}</h2>
      <p>ID de l'utilisateur : {{ userId }}</p>
    </div>
  \`
};

const routes = [
  { path: '/user/:id', component: UserPage }
];`,

  6: `// EX6 — useRouter() pour navigation programmatique
const { useRouter } = VueRouter;

const LoginPage = {
  setup() {
    const router = useRouter();
    const email = ref('');

    function seConnecter() {
      // Après connexion réussie, naviguer vers le dashboard
      console.log('Connexion avec :', email.value);
      router.push('/dashboard');
    }

    function allerInscription() {
      router.push({ path: '/inscription' });
    }

    return { email, seConnecter, allerInscription };
  },
  template: \`
    <div>
      <input v-model="email" placeholder="Email" />
      <button @click="seConnecter">Se connecter</button>
      <button @click="allerInscription">Créer un compte</button>
    </div>
  \`
};`,

  7: `// EX7 — Route nommée et navigation par nom
const routes = [
  { path: '/',          name: 'home',    component: HomePage },
  { path: '/articles',  name: 'articles',component: ArticlesPage },
  { path: '/articles/:id', name: 'article', component: ArticleDetail },
];

// Navigation par nom dans le template
const Nav = {
  template: \`
    <nav>
      <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
      <RouterLink :to="{ name: 'articles' }">Articles</RouterLink>
      <RouterLink :to="{ name: 'article', params: { id: 1 } }">Article 1</RouterLink>
    </nav>
  \`
};

// Navigation par nom en JS
const { useRouter } = VueRouter;
function naviguerVersArticle(id) {
  const router = useRouter();
  router.push({ name: 'article', params: { id } });
}`,

  8: `// EX8 — Navigation guard beforeEach pour journalisation
const router = createRouter({
  history: createWebHashHistory(),
  routes: [ /* ... */ ]
});

// Guard global : s'exécute avant CHAQUE navigation
router.beforeEach((to, from) => {
  console.log(\`[Router] Navigation de \${from.path} vers \${to.path}\`);
  console.log(\`  → Route destination : \${to.name || to.path}\`);

  // Ne pas retourner false ou une route = laisser passer
  return true;
});

// afterEach pour les actions post-navigation
router.afterEach((to) => {
  console.log(\`[Router] Navigation terminée vers \${to.path}\`);
});`,

  9: `// EX9 — Query params avec useRoute().query
const { useRoute } = VueRouter;
const { computed } = Vue;

// URL : /articles?page=2&tri=date&categorie=tech
const ArticlesPage = {
  setup() {
    const route = useRoute();

    const page       = computed(() => Number(route.query.page) || 1);
    const tri        = computed(() => route.query.tri || 'date');
    const categorie  = computed(() => route.query.categorie || 'all');

    return { page, tri, categorie };
  },
  template: \`
    <div>
      <h2>Articles</h2>
      <p>Page : {{ page }}</p>
      <p>Tri : {{ tri }}</p>
      <p>Catégorie : {{ categorie }}</p>
    </div>
  \`
};`,

  10: `// EX10 — Routes protégées avec meta.requiresAuth + guard
const estAuthentifie = ref(false); // Simuler l'état d'auth

const routes = [
  { path: '/',          component: HomePage },
  { path: '/login',     component: LoginPage },
  {
    path: '/dashboard',
    component: DashboardPage,
    meta: { requiresAuth: true }     // Route protégée
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

// Guard de protection
router.beforeEach((to, from) => {
  if (to.meta.requiresAuth && !estAuthentifie.value) {
    // Rediriger vers login en mémorisant la destination
    return { path: '/login', query: { redirect: to.fullPath } };
  }
  // Sinon laisser passer
});`,
};

function valider(num) {
  const code = document.getElementById('ed' + num).value;
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  const ed = document.getElementById('ed' + num);
  ed.value = solutions[num];
  show(num, '💡 Solution affichée !', true);
}

function telecharger(num) {
  const contenu = solutions[num];
  const blob = new Blob([contenu], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'v07-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
