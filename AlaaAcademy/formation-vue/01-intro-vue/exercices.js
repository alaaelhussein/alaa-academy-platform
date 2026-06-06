// V01 — Introduction Vue 3 — Exercices
// Validation automatique des exercices côté client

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
    if (!code.includes('createApp')) return '❌ Utilise createApp() pour créer une application Vue.';
    if (!code.includes('.mount')) return '❌ Monte l\'app avec .mount(\'#app\') ou similaire.';
    if (!/createApp\s*\(/.test(code)) return '❌ createApp doit être appelé comme une fonction : createApp({...}).';
    return '✅ Parfait ! createApp() crée l\'instance, .mount() la relie au DOM.';
  },
  2(code) {
    if (!code.includes('.mount')) return '❌ Il manque .mount() pour monter l\'app sur un élément DOM.';
    if (!/.mount\s*\(\s*['"`]#/.test(code)) return '❌ .mount() doit recevoir un sélecteur CSS comme \'#app\'.';
    return '✅ Bravo ! .mount(\'#app\') relie l\'instance Vue à l\'élément #app du HTML.';
  },
  3(code) {
    if (!code.includes('data')) return '❌ Définis une propriété data dans les options de createApp.';
    if (!code.includes('data()') && !code.includes('data:')) return '❌ data doit être une fonction : data() { return { ... }; }';
    if (!code.includes('return')) return '❌ La fonction data() doit retourner un objet avec les propriétés.';
    if (!/data\s*\(\s*\)\s*\{/.test(code)) return '❌ data doit être une méthode : data() { return { ... }; }';
    return '✅ Excellent ! data() retourne un objet dont chaque propriété devient réactive.';
  },
  4(code) {
    if (!code.includes('{{') || !code.includes('}}')) return '❌ Utilise la syntaxe {{ variable }} pour afficher une valeur dans le template.';
    if (!/\{\{\s*\w/.test(code)) return '❌ Les doubles accolades doivent contenir le nom d\'une variable : {{ monMessage }}.';
    return '✅ Super ! {{ }} est la syntaxe d\'interpolation de Vue. La valeur se met à jour automatiquement.';
  },
  5(code) {
    if (!code.includes(':') && !code.includes('v-bind')) return '❌ Utilise :attr="valeur" ou v-bind:attr="valeur" pour un attribut dynamique.';
    if (!/:[\w-]+\s*=/.test(code) && !code.includes('v-bind:')) return '❌ Exemple : <img :src="urlImage"> ou <a :href="lien">.';
    return '✅ Parfait ! La notation courte : est le raccourci de v-bind. Elle lie l\'attribut à une expression JS.';
  },
  6(code) {
    if (!code.includes('@click') && !code.includes('v-on:click')) return '❌ Utilise @click="handler" ou v-on:click="handler" pour réagir au clic.';
    if (!/@click\s*=/.test(code) && !code.includes('v-on:click')) return '❌ Syntaxe : <button @click="maMethode">Cliquer</button>.';
    return '✅ Bravo ! @ est le raccourci de v-on. @click écoute l\'événement click sur l\'élément.';
  },
  7(code) {
    if (!code.includes('v-model')) return '❌ Utilise v-model pour créer une liaison bidirectionnelle sur un input.';
    if (!code.includes('<input') && !code.includes('<textarea')) return '❌ v-model s\'utilise sur <input>, <textarea> ou <select>.';
    if (!/<input[^>]*v-model|v-model[^>]*>/.test(code.replace(/\s+/g,' '))) return '❌ Exemple : <input v-model="monTexte" placeholder="Saisir...">.';
    return '✅ Excellent ! v-model crée une liaison bidirectionnelle : l\'input met à jour les données, et les données mettent à jour l\'input.';
  },
  8(code) {
    if (!code.includes('methods')) return '❌ Définis les méthodes dans l\'objet methods: { ... } des options.';
    if (!code.includes('@click') && !code.includes('v-on')) return '❌ Appelle la méthode depuis le template avec @click="nomMethode".';
    if (!/methods\s*:/.test(code)) return '❌ Syntaxe : methods: { maMethode() { ... } }';
    return '✅ Parfait ! Les méthodes sont définies dans methods: {} et accessibles via this dans les Options API.';
  },
  9(code) {
    if (!code.includes('computed')) return '❌ Définis une propriété calculée dans l\'objet computed: { ... }.';
    if (!/computed\s*:/.test(code)) return '❌ Syntaxe : computed: { maProp() { return this.valeur * 2; } }';
    if (!code.includes('return')) return '❌ Une computed property doit retourner une valeur.';
    return '✅ Super ! Les computed properties sont mémoïsées : elles ne se recalculent que quand leurs dépendances changent.';
  },
  10(code) {
    if (!code.includes('createApp')) return '❌ Commence par createApp({...}).mount(\'#app\').';
    if (!code.includes('data')) return '❌ Ajoute une section data() { return { ... }; }.';
    if (!code.includes('methods')) return '❌ Ajoute une section methods: { ... }.';
    if (!code.includes('computed')) return '❌ Ajoute une section computed: { ... }.';
    if (!code.includes('v-model') && !code.includes('@click') && !code.includes('{{')) return '❌ Utilise v-model, @click et {{ }} dans le template.';
    return '✅ Excellent ! Tu maîtrises les bases de l\'Options API : data, methods et computed travaillent ensemble.';
  }
};

const solutions = {
  1: `<!-- HTML -->
<div id="app">
  <h1>{{ message }}</h1>
</div>

<script src="https://unpkg.com/vue@3/dist/vue.global.js"><\/script>
<script>
const { createApp } = Vue;

createApp({
  data() {
    return {
      message: 'Bonjour Vue 3 !'
    };
  }
}).mount('#app');
<\/script>`,

  2: `<!-- HTML -->
<div id="mon-composant">
  <p>{{ texte }}</p>
</div>

<script>
const { createApp } = Vue;

const app = createApp({
  data() {
    return { texte: 'Monté sur #mon-composant' };
  }
});

// .mount() accepte un sélecteur CSS ou un élément DOM
app.mount('#mon-composant');
// Équivalent : app.mount(document.getElementById('mon-composant'));
<\/script>`,

  3: `<script>
const { createApp } = Vue;

createApp({
  data() {
    return {
      // Chaque propriété ici devient réactive
      prenom: 'Alice',
      age: 28,
      estConnecte: true,
      score: 0,
      couleurFavorite: '#42b883'
    };
  }
}).mount('#app');
<\/script>`,

  4: `<!-- HTML -->
<div id="app">
  <h1>{{ titre }}</h1>
  <p>Bonjour {{ prenom }}, tu as {{ age }} ans.</p>
  <p>{{ age >= 18 ? 'Majeur' : 'Mineur' }}</p>
  <p>{{ prenom.toUpperCase() }}</p>
  <p>{{ 5 + 3 }} = 8</p>
</div>

<script>
createApp({
  data() {
    return {
      titre: 'Interpolation Vue',
      prenom: 'Alice',
      age: 28
    };
  }
}).mount('#app');
<\/script>`,

  5: `<!-- HTML -->
<div id="app">
  <!-- :src lie l'attribut src à la variable urlImage -->
  <img :src="urlImage" :alt="description" :width="largeur">

  <!-- :href lie l'attribut href -->
  <a :href="lienUrl">Voir le site</a>

  <!-- :disabled lie à un booléen -->
  <button :disabled="chargement">
    {{ chargement ? 'Chargement...' : 'Envoyer' }}
  </button>
</div>

<script>
createApp({
  data() {
    return {
      urlImage: 'https://picsum.photos/200',
      description: 'Image aléatoire',
      largeur: 200,
      lienUrl: 'https://vuejs.org',
      chargement: false
    };
  }
}).mount('#app');
<\/script>`,

  6: `<!-- HTML -->
<div id="app">
  <p>Compteur : {{ compteur }}</p>
  <button @click="incrementer">+1</button>
  <button @click="compteur--">-1</button>
  <button @click="reinitialiser">Reset</button>
</div>

<script>
createApp({
  data() {
    return { compteur: 0 };
  },
  methods: {
    incrementer() {
      this.compteur++;
    },
    reinitialiser() {
      this.compteur = 0;
    }
  }
}).mount('#app');
<\/script>`,

  7: `<!-- HTML -->
<div id="app">
  <input v-model="prenom" placeholder="Votre prénom">
  <p>Bonjour {{ prenom || 'inconnu' }} !</p>
  <p>Longueur : {{ prenom.length }} caractères</p>
</div>

<script>
createApp({
  data() {
    return {
      prenom: ''
    };
  }
}).mount('#app');
// v-model = :value="prenom" + @input="prenom = $event.target.value"
// Mise à jour automatique dans les deux sens !
<\/script>`,

  8: `<!-- HTML -->
<div id="app">
  <p>Compteur : {{ compteur }}</p>
  <button @click="ajouter(1)">+1</button>
  <button @click="ajouter(5)">+5</button>
  <button @click="reinitialiser">Reset</button>
  <p>{{ message }}</p>
</div>

<script>
createApp({
  data() {
    return {
      compteur: 0,
      message: ''
    };
  },
  methods: {
    ajouter(valeur) {
      this.compteur += valeur;
      this.message = \`Ajouté \${valeur}, total : \${this.compteur}\`;
    },
    reinitialiser() {
      this.compteur = 0;
      this.message = 'Remis à zéro !';
    }
  }
}).mount('#app');
<\/script>`,

  9: `<!-- HTML -->
<div id="app">
  <input v-model="prixHT" type="number" placeholder="Prix HT">
  <p>Prix HT : {{ prixHT }} €</p>
  <p>TVA (20%) : {{ tva }} €</p>
  <p>Prix TTC : {{ prixTTC }} €</p>
</div>

<script>
createApp({
  data() {
    return {
      prixHT: 100
    };
  },
  computed: {
    // Computed property : recalculée uniquement quand prixHT change
    tva() {
      return (this.prixHT * 0.20).toFixed(2);
    },
    prixTTC() {
      return (this.prixHT * 1.20).toFixed(2);
    }
  }
}).mount('#app');
<\/script>`,

  10: `<!-- HTML -->
<div id="app">
  <input v-model="prenom" placeholder="Prénom">
  <input v-model.number="age" type="number" placeholder="Âge">
  <button @click="incrementerAge">Vieillir d'un an</button>
  <button @click="reinitialiser">Reset</button>
  <p>{{ prenom }} a {{ age }} ans.</p>
  <p>{{ messageStatut }}</p>
  <p>Majeur : {{ estMajeur ? 'Oui' : 'Non' }}</p>
</div>

<script>
const { createApp } = Vue;

createApp({
  data() {
    return {
      prenom: '',
      age: 0
    };
  },
  methods: {
    incrementerAge() {
      this.age++;
    },
    reinitialiser() {
      this.prenom = '';
      this.age = 0;
    }
  },
  computed: {
    estMajeur() {
      return this.age >= 18;
    },
    messageStatut() {
      if (!this.prenom) return 'Entrez un prénom.';
      return this.estMajeur
        ? \`\${this.prenom} est majeur(e) 🎉\`
        : \`\${this.prenom} est mineur(e) (encore \${18 - this.age} ans)\`;
    }
  }
}).mount('#app');
<\/script>`
};

function valider(num) {
  const code = document.getElementById('ed' + num).value;
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — étudie-la et essaie de la comprendre !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'v01-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
