// V08 — Pinia — Exercices
// Validation, solutions, téléchargement

function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('defineStore')) return '❌ Utiliser defineStore("nom", { ... }) pour créer un store Pinia';
    if (!code.includes('state')) return '❌ Définir state: () => ({ ... }) dans le store';
    return '✅ defineStore avec state de base défini !';
  },
  2(code) {
    if (!code.includes('defineStore')) return '❌ Store non défini avec defineStore';
    if (!code.includes('state')) return '❌ State manquant dans le store';
    if (!code.includes('.value') && !code.match(/\w+\s*=\s*[^=]/)) return '❌ Modifier le state depuis un composant (store.prop = valeur ou via une action)';
    return '✅ State réactif modifiable depuis le composant !';
  },
  3(code) {
    if (!code.includes('getters')) return '❌ Définir getters: { ... } dans le store (Options Store)';
    if (!code.includes('state =>') && !code.includes('(state)')) return '❌ Les getters reçoivent state en paramètre : getter: (state) => state.valeur * 2';
    return '✅ Getter computed défini dans le store !';
  },
  4(code) {
    if (!code.includes('actions')) return '❌ Définir actions: { ... } dans le store';
    if (!code.includes('this.')) return '❌ Dans une action (Options Store), accéder au state via this.nomPropriété';
    return '✅ Action qui modifie le state via this définie !';
  },
  5(code) {
    if (!code.includes('actions')) return '❌ L\'action async doit être dans actions: { ... }';
    if (!code.includes('async') && !code.includes('Promise')) return '❌ L\'action doit être async (async function ou retourner une Promise)';
    if (!code.includes('await') && !code.includes('.then')) return '❌ Utiliser await ou .then() pour attendre le résultat asynchrone';
    return '✅ Action asynchrone définie avec async/await !';
  },
  6(code) {
    if (!code.includes('storeToRefs')) return '❌ Utiliser storeToRefs(store) pour déstructurer sans perdre la réactivité';
    return '✅ storeToRefs utilisé correctement pour la déstructuration réactive !';
  },
  7(code) {
    if (!code.includes('defineStore') || code.match(/defineStore/g).length < 2) return '❌ Créer 2 stores distincts avec defineStore';
    if (!code.includes('useCounterStore') && !code.includes('useUserStore')) return '❌ Utiliser un store depuis un autre store en appelant l\'autre store dans une action';
    return '✅ Composition de stores : un store utilise un autre store !';
  },
  8(code) {
    if (!code.includes('defineStore') || code.match(/defineStore/g).length < 2) return '❌ Définir au moins 2 stores séparés';
    return '✅ Plusieurs stores indépendants définis !';
  },
  9(code) {
    if (!code.includes('localStorage')) return '❌ Utiliser localStorage.setItem() pour sauvegarder et localStorage.getItem() pour charger';
    if (!code.includes('JSON.stringify') || !code.includes('JSON.parse')) return '❌ Sérialiser avec JSON.stringify pour sauvegarder et JSON.parse pour charger';
    return '✅ Persistance localStorage avec JSON.stringify/parse implémentée !';
  },
  10(code) {
    if (!code.includes('defineStore')) return '❌ Store non créé avec defineStore';
    if (!code.includes('state') && !code.includes('ref(')) return '❌ State manquant';
    if (!code.includes('getters') && !code.includes('computed(')) return '❌ Getter (valeur calculée) manquant';
    if (!code.includes('actions') && !code.match(/function \w+\(\)/)) return '❌ Actions manquantes';
    if (!code.includes('localStorage')) return '❌ Persistance localStorage manquante';
    return '✅ Store complet avec state, getters, actions et persistance localStorage !';
  },
};

const solutions = {
  1: `// EX1 — defineStore basique avec state simple
const { createPinia, defineStore } = Pinia;
const { createApp } = Vue;

const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0,
    titre: 'Mon compteur Pinia',
  }),
});

// Créer et brancher Pinia
const pinia = createPinia();
const app = createApp(App);
app.use(pinia);
app.mount('#app');`,

  2: `// EX2 — Modifier le state depuis un composant
const usePrefsStore = defineStore('prefs', {
  state: () => ({
    theme: 'dark',
    langue: 'fr',
    notifications: true,
  }),
});

const MonComposant = {
  setup() {
    const prefs = usePrefsStore();

    function basculerTheme() {
      prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
    }

    function changerLangue(code) {
      prefs.langue = code;
    }

    return { prefs, basculerTheme, changerLangue };
  },
  template: \`
    <div>
      <p>Thème : {{ prefs.theme }}</p>
      <button @click="basculerTheme">Changer thème</button>
    </div>
  \`
};`,

  3: `// EX3 — Getter computed dans un store
const useCartStore = defineStore('cart', {
  state: () => ({
    items: [
      { nom: 'T-shirt', prix: 25, qte: 2 },
      { nom: 'Jean',    prix: 60, qte: 1 },
    ],
    tauxTVA: 0.20,
  }),
  getters: {
    // Getter simple
    nbArticles: (state) => state.items.reduce((acc, i) => acc + i.qte, 0),

    // Total HT
    totalHT: (state) => state.items.reduce((acc, i) => acc + i.prix * i.qte, 0),

    // Total TTC (getter qui utilise un autre getter via this)
    totalTTC() {
      return this.totalHT * (1 + this.tauxTVA);
    },
  },
});`,

  4: `// EX4 — Actions pour modifier le state
const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0,
    historique: [],
  }),
  actions: {
    increment() {
      this.count++;
      this.historique.push({ action: '+1', valeur: this.count });
    },
    decrement() {
      this.count--;
      this.historique.push({ action: '-1', valeur: this.count });
    },
    reset() {
      this.count = 0;
      this.historique = [];
    },
    addValue(n) {
      this.count += n;
      this.historique.push({ action: '+' + n, valeur: this.count });
    },
  },
});`,

  5: `// EX5 — Action asynchrone (fetch simulé)
const usePostsStore = defineStore('posts', {
  state: () => ({
    posts: [],
    loading: false,
    error: null,
  }),
  actions: {
    async fetchPosts() {
      this.loading = true;
      this.error = null;
      try {
        // Simulation d'un fetch API
        await new Promise(resolve => setTimeout(resolve, 800));
        this.posts = [
          { id: 1, titre: 'Premier article',  auteur: 'Alice' },
          { id: 2, titre: 'Deuxième article', auteur: 'Bob' },
        ];
      } catch (err) {
        this.error = 'Erreur de chargement : ' + err.message;
      } finally {
        this.loading = false;
      }
    },
  },
});`,

  6: `// EX6 — storeToRefs pour déstructuration réactive
const { storeToRefs } = Pinia;

const MonComposant = {
  setup() {
    const counterStore = useCounterStore();

    // ✅ storeToRefs pour les données réactives (state + getters)
    const { count, double, isPositive } = storeToRefs(counterStore);

    // ✅ Déstructurer les ACTIONS directement depuis le store
    const { increment, decrement, reset } = counterStore;

    // count, double, isPositive restent réactifs (ce sont des refs)
    return { count, double, isPositive, increment, decrement, reset };
  },
  template: \`
    <div>
      <p>Compteur : {{ count }}</p>
      <p>Double : {{ double }}</p>
      <button @click="increment">+</button>
      <button @click="reset">Reset</button>
    </div>
  \`
};`,

  7: `// EX7 — Utiliser un store depuis un autre store
const useAuthStore = defineStore('auth', {
  state: () => ({
    userId: null,
    token: null,
  }),
  getters: {
    estConnecte: (state) => !!state.token,
  },
  actions: {
    seConnecter(userId, token) {
      this.userId = userId;
      this.token = token;
    },
  },
});

const useProfileStore = defineStore('profile', {
  state: () => ({
    nom: '',
    avatar: '',
  }),
  actions: {
    async chargerProfil() {
      // Utiliser un autre store DANS une action
      const auth = useAuthStore();
      if (!auth.estConnecte) return;

      // Simuler un fetch avec l'userId
      this.nom = 'Utilisateur #' + auth.userId;
      this.avatar = '👤';
    },
  },
});`,

  8: `// EX8 — Plusieurs stores indépendants
const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  actions: {
    increment() { this.count++; },
    reset()     { this.count = 0; },
  },
});

const useUserStore = defineStore('user', {
  state: () => ({
    nom: 'Invité',
    email: '',
    connecte: false,
  }),
  getters: {
    affichage: (state) => state.connecte ? state.nom : 'Non connecté',
  },
  actions: {
    seConnecter(nom, email) {
      this.nom = nom;
      this.email = email;
      this.connecte = true;
    },
  },
});

// Les deux stores sont indépendants mais peuvent être utilisés ensemble
const App = {
  setup() {
    const counter = useCounterStore();
    const user    = useUserStore();
    return { counter, user };
  },
};`,

  9: `// EX9 — Store persisté avec localStorage
const CLES = { items: 'pinia-items', prefs: 'pinia-prefs' };

const useListeStore = defineStore('liste', {
  state: () => ({
    items: [],
    preferences: { tri: 'date', vue: 'grille' },
  }),
  actions: {
    ajouterItem(item) {
      this.items.push({ ...item, id: Date.now() });
      this.sauvegarder();
    },
    supprimerItem(id) {
      this.items = this.items.filter(i => i.id !== id);
      this.sauvegarder();
    },
    sauvegarder() {
      localStorage.setItem(CLES.items, JSON.stringify(this.items));
      localStorage.setItem(CLES.prefs, JSON.stringify(this.preferences));
    },
    charger() {
      try {
        const items = localStorage.getItem(CLES.items);
        const prefs = localStorage.getItem(CLES.prefs);
        if (items) this.items = JSON.parse(items);
        if (prefs) this.preferences = JSON.parse(prefs);
      } catch (e) {
        console.error('Erreur de chargement:', e);
      }
    },
  },
});`,

  10: `// EX10 — Store complet : state + getters + actions + persistence
const STORAGE_KEY = 'pinia-todo-store';

const useTodoStore = defineStore('todos', {
  state: () => ({
    todos: [],
    filtre: 'all',  // 'all' | 'active' | 'done'
  }),
  getters: {
    todosFiltres: (state) => {
      if (state.filtre === 'active') return state.todos.filter(t => !t.done);
      if (state.filtre === 'done')   return state.todos.filter(t => t.done);
      return state.todos;
    },
    nbRestants: (state) => state.todos.filter(t => !t.done).length,
    nbTotal:    (state) => state.todos.length,
  },
  actions: {
    ajouter(texte) {
      this.todos.push({ id: Date.now(), texte, done: false });
      this.sauvegarder();
    },
    basculer(id) {
      const todo = this.todos.find(t => t.id === id);
      if (todo) { todo.done = !todo.done; this.sauvegarder(); }
    },
    supprimer(id) {
      this.todos = this.todos.filter(t => t.id !== id);
      this.sauvegarder();
    },
    sauvegarder() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ todos: this.todos, filtre: this.filtre }));
    },
    charger() {
      try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        if (data.todos)  this.todos  = data.todos;
        if (data.filtre) this.filtre = data.filtre;
      } catch {}
    },
  },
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
  a.download = 'v08-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
