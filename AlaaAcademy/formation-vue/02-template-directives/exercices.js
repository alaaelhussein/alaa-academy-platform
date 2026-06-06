// V02 — Template & Directives — Exercices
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
    if (!code.includes('v-if')) return '❌ Utilise v-if pour afficher un élément selon une condition.';
    if (!code.includes('v-else')) return '❌ Ajoute v-else pour l\'alternative quand la condition est fausse.';
    if (!/<[^>]+v-if/.test(code)) return '❌ Syntaxe : <p v-if="condition">...</p>';
    if (!/<[^>]+v-else/.test(code)) return '❌ Syntaxe : <p v-else>...</p>';
    return '✅ Parfait ! v-if/v-else ajoute ou supprime réellement les éléments du DOM.';
  },
  2(code) {
    if (!code.includes('v-show')) return '❌ Utilise v-show pour basculer la visibilité via display:none.';
    if (!/<[^>]+v-show/.test(code)) return '❌ Syntaxe : <div v-show="estVisible">...</div>';
    if (!code.includes('@click') && !code.includes('v-on:click')) return '❌ Ajoute un bouton @click pour toggler la valeur booléenne.';
    return '✅ Bravo ! v-show est parfait pour les toggles fréquents car l\'élément reste dans le DOM.';
  },
  3(code) {
    if (!code.includes('v-for')) return '❌ Utilise v-for pour itérer une liste.';
    if (!code.includes(':key') && !code.includes('v-bind:key')) return '❌ Ajoute :key sur chaque élément v-for — c\'est obligatoire !';
    if (!/v-for\s*=\s*["'][^"']+\s+in\s+\w/.test(code)) return '❌ Syntaxe : v-for="item in tableau" — vérifie la syntaxe.';
    return '✅ Super ! v-for avec :key permet à Vue de suivre chaque élément de la liste de façon optimale.';
  },
  4(code) {
    if (!code.includes(':class') && !code.includes('v-bind:class')) return '❌ Utilise :class pour appliquer une classe dynamiquement.';
    if (!/:class\s*=\s*["'\{]/.test(code)) return '❌ Syntaxe objet : :class="{ \'ma-classe\': condition }"';
    return '✅ Parfait ! :class avec un objet permet d\'ajouter/retirer des classes selon des conditions booléennes.';
  },
  5(code) {
    if (!code.includes(':style') && !code.includes('v-bind:style')) return '❌ Utilise :style pour appliquer des styles dynamiques.';
    if (!/:style\s*=\s*["'\{]/.test(code)) return '❌ Syntaxe objet : :style="{ color: maCouleur }" (camelCase pour les propriétés CSS).';
    return '✅ Bravo ! :style avec un objet JS permet d\'appliquer des styles inline dynamiques facilement.';
  },
  6(code) {
    if (!code.includes('@click') && !code.includes('v-on:click')) return '❌ Utilise @click pour gérer le clic.';
    if (!code.includes('@submit') && !code.includes('v-on:submit')) return '❌ Ajoute aussi @submit.prevent sur le formulaire.';
    if (!code.includes('.prevent')) return '❌ N\'oublie pas @submit.prevent pour empêcher le rechargement de la page.';
    return '✅ Excellent ! .prevent est le modificateur le plus utilisé sur les formulaires Vue.';
  },
  7(code) {
    if (!code.includes('v-model')) return '❌ Utilise v-model pour lier le texte de l\'input à une donnée.';
    if (!/<input[^>]*v-model|v-model[^>]*<input/.test(code.replace(/\n/g,' '))) return '❌ Applique v-model sur un <input> : <input v-model="texte">.';
    if (!code.includes('{{')) return '❌ Affiche la valeur liée avec {{ texte }} quelque part dans le template.';
    return '✅ Super ! v-model sur input crée une liaison temps réel : l\'interface se met à jour à chaque frappe.';
  },
  8(code) {
    if (!code.includes('v-model')) return '❌ Utilise v-model sur les éléments de formulaire.';
    if (!code.includes('select') && !code.includes('checkbox') && !code.includes('radio')) return '❌ Utilise v-model sur un <select>, <input type="checkbox"> ou <input type="radio">.';
    const hasSelect = code.includes('<select') && code.includes('v-model');
    const hasCheck = code.includes('checkbox') && code.includes('v-model');
    if (!hasSelect && !hasCheck) return '❌ Applique v-model sur un <select> ou un <input type="checkbox">.';
    return '✅ Bravo ! v-model s\'adapte au type de champ : string pour text/select, boolean pour checkbox, etc.';
  },
  9(code) {
    if (!code.includes('.stop') && !code.includes('.prevent')) return '❌ Utilise un modificateur d\'événement : .stop (stopPropagation) ou .prevent (preventDefault).';
    if (!code.includes('@click') && !code.includes('@submit')) return '❌ Applique le modificateur sur un événement : @click.stop ou @submit.prevent.';
    return '✅ Parfait ! Les modificateurs .stop et .prevent évitent d\'écrire evt.stopPropagation() dans chaque méthode.';
  },
  10(code) {
    if (!code.includes('v-for')) return '❌ Utilise v-for pour afficher la liste d\'items.';
    if (!code.includes('v-if') && !code.includes('v-show')) return '❌ Ajoute v-if ou v-show pour filtrer l\'affichage selon une condition.';
    if (!code.includes('@click')) return '❌ Ajoute @click pour interagir avec les éléments de la liste.';
    if (!code.includes(':key')) return '❌ N\'oublie pas :key sur les éléments v-for !';
    return '✅ Excellent ! Combinaison v-for + v-if + @click : c\'est le pattern fondamental des listes interactives Vue.';
  }
};

const solutions = {
  1: `<div id="app">
  <!-- v-if/v-else : seul un des deux éléments existe dans le DOM -->
  <p v-if="estConnecte">✅ Bienvenue, {{ prenom }} !</p>
  <p v-else>🔒 Veuillez vous connecter.</p>

  <!-- Chaîne v-if / v-else-if / v-else -->
  <div v-if="note >= 16">🏆 Très bien ({{ note }}/20)</div>
  <div v-else-if="note >= 12">✅ Bien ({{ note }}/20)</div>
  <div v-else-if="note >= 10">⚠️ Passable ({{ note }}/20)</div>
  <div v-else>❌ Insuffisant ({{ note }}/20)</div>

  <button @click="estConnecte = !estConnecte">Toggle connexion</button>
</div>

<script>
createApp({
  data() {
    return { estConnecte: false, prenom: 'Alice', note: 14 };
  }
}).mount('#app');
<\/script>`,

  2: `<div id="app">
  <button @click="visible = !visible" class="btn">
    {{ visible ? 'Masquer' : 'Afficher' }} le panneau
  </button>

  <!-- v-show : l'élément reste dans le DOM, juste masqué via display:none -->
  <div v-show="visible" style="padding:1rem;border:1px solid #42b883;margin-top:0.5rem">
    <p>Ce panneau utilise v-show — il est toujours dans le DOM !</p>
  </div>
</div>

<script>
createApp({
  data() {
    return { visible: true };
  }
}).mount('#app');
<\/script>`,

  3: `<div id="app">
  <!-- v-for avec :key obligatoire -->
  <ul>
    <li v-for="tache in taches" :key="tache.id">
      {{ tache.id }}. {{ tache.titre }} — {{ tache.statut }}
    </li>
  </ul>

  <!-- v-for avec index -->
  <div v-for="(fruit, index) in fruits" :key="fruit">
    {{ index + 1 }}. {{ fruit }}
  </div>
</div>

<script>
createApp({
  data() {
    return {
      fruits: ['Pomme', 'Banane', 'Cerise'],
      taches: [
        { id: 1, titre: 'Apprendre Vue', statut: '✅' },
        { id: 2, titre: 'Faire les exos', statut: '⏳' },
        { id: 3, titre: 'Finir le projet', statut: '📋' }
      ]
    };
  }
}).mount('#app');
<\/script>`,

  4: `<div id="app">
  <!-- :class avec objet : { 'nom-classe': condition } -->
  <button
    :class="{ actif: selectionne, desactive: !selectionne, 'gros-texte': grandMode }"
    @click="selectionne = !selectionne"
  >
    {{ selectionne ? 'Sélectionné' : 'Non sélectionné' }}
  </button>

  <!-- :class avec tableau -->
  <div :class="['carte', selectionne ? 'carte-verte' : 'carte-rouge']">
    Carte avec classes dynamiques
  </div>

  <label>
    <input type="checkbox" v-model="grandMode"> Grand mode
  </label>
</div>

<style>
.actif { background: #42b883; color: white; }
.desactive { background: #f85149; color: white; }
.gros-texte { font-size: 1.4rem; }
<\/style>

<script>
createApp({
  data() {
    return { selectionne: false, grandMode: false };
  }
}).mount('#app');
<\/script>`,

  5: `<div id="app">
  <!-- :style avec objet CSS (camelCase) -->
  <div :style="{ color: couleur, fontSize: taille + 'px', padding: '1rem' }">
    Texte avec couleur {{ couleur }} et taille {{ taille }}px
  </div>

  <!-- Couleur conditionnelle -->
  <p :style="{ color: score >= 10 ? '#42b883' : '#f85149', fontWeight: 'bold' }">
    Score : {{ score }} / 20 — {{ score >= 10 ? 'Réussi' : 'Échoué' }}
  </p>

  <input v-model="couleur" type="color">
  <input v-model.number="taille" type="range" min="12" max="36">
  <input v-model.number="score" type="range" min="0" max="20">
</div>

<script>
createApp({
  data() {
    return { couleur: '#42b883', taille: 18, score: 12 };
  }
}).mount('#app');
<\/script>`,

  6: `<div id="app">
  <!-- @click : gestionnaire d'événement clic -->
  <button @click="compteur++">Clic : {{ compteur }}</button>
  <button @click="reinitialiser">Reset</button>

  <!-- @submit.prevent : empêche le rechargement de la page -->
  <form @submit.prevent="soumettreFormulaire" style="margin-top:1rem">
    <input v-model.trim="nom" placeholder="Votre nom">
    <button type="submit">Envoyer</button>
  </form>

  <p v-if="messageSoumis">{{ messageSoumis }}</p>
</div>

<script>
createApp({
  data() {
    return { compteur: 0, nom: '', messageSoumis: '' };
  },
  methods: {
    reinitialiser() { this.compteur = 0; },
    soumettreFormulaire() {
      this.messageSoumis = \`Formulaire soumis par : \${this.nom || 'anonyme'}\`;
    }
  }
}).mount('#app');
<\/script>`,

  7: `<div id="app">
  <!-- v-model sur input texte : liaison bidirectionnelle -->
  <input v-model="texte" placeholder="Tapez quelque chose...">
  <p>Valeur : "{{ texte }}"</p>
  <p>Longueur : {{ texte.length }} caractères</p>
  <p>Majuscules : {{ texte.toUpperCase() }}</p>
</div>

<script>
createApp({
  data() {
    return { texte: '' };
  }
}).mount('#app');
// v-model est le raccourci de :
// :value="texte" @input="texte = $event.target.value"
<\/script>`,

  8: `<div id="app">
  <!-- v-model sur select -->
  <select v-model="pays">
    <option value="">Choisir un pays...</option>
    <option value="fr">France</option>
    <option value="be">Belgique</option>
    <option value="ch">Suisse</option>
  </select>
  <p>Pays choisi : {{ pays || 'aucun' }}</p>

  <!-- v-model sur checkbox (booléen) -->
  <label>
    <input type="checkbox" v-model="accepte"> J'accepte les CGU
  </label>
  <p>Accepté : {{ accepte ? 'Oui ✅' : 'Non ❌' }}</p>

  <!-- v-model sur checkboxes multiples (tableau) -->
  <label v-for="c in couleursDispo" :key="c">
    <input type="checkbox" :value="c" v-model="couleurSelectionnees"> {{ c }}
  </label>
  <p>Couleurs : {{ couleurSelectionnees.join(', ') || 'aucune' }}</p>
</div>

<script>
createApp({
  data() {
    return {
      pays: '',
      accepte: false,
      couleursDispo: ['Rouge', 'Vert', 'Bleu'],
      couleurSelectionnees: []
    };
  }
}).mount('#app');
<\/script>`,

  9: `<div id="app">
  <!-- .stop : empêche la propagation du clic vers le parent -->
  <div @click="clicParent" style="padding:2rem;background:rgba(255,0,0,0.1);cursor:pointer">
    Cliquer ici = clic parent
    <button @click.stop="clicBouton" style="margin-left:1rem">
      .stop — Ne propage pas
    </button>
  </div>

  <!-- .prevent : empêche le comportement par défaut -->
  <a href="https://google.com" @click.prevent="clicLien">
    Ce lien n'ouvre pas Google (.prevent)
  </a>

  <!-- .self : réagit seulement si clic directement sur cet élément -->
  <div @click.self="clicOverlay" style="padding:2rem;background:rgba(0,100,255,0.1);cursor:pointer;margin-top:0.5rem">
    Overlay — .self
    <p style="cursor:default">Cliquer ici ne déclenche pas .self</p>
  </div>

  <p>Dernière action : {{ action }}</p>
</div>

<script>
createApp({
  data() { return { action: '' }; },
  methods: {
    clicParent() { this.action = 'Clic sur le parent !'; },
    clicBouton() { this.action = 'Clic sur le bouton (sans propagation)'; },
    clicLien() { this.action = 'Clic sur le lien (preventDefault)'; },
    clicOverlay() { this.action = 'Clic direct sur l\'overlay (.self)'; }
  }
}).mount('#app');
<\/script>`,

  10: `<div id="app">
  <!-- Filtre catégorie -->
  <div style="margin-bottom:1rem;display:flex;gap:0.5rem;flex-wrap:wrap">
    <button
      v-for="cat in categories"
      :key="cat"
      @click="filtre = cat"
      :class="{ actif: filtre === cat }"
      class="btn-cat"
    >{{ cat }}</button>
  </div>

  <!-- Liste filtrée : v-for + v-if + @click -->
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1rem">
    <template v-for="item in items" :key="item.id">
      <div
        v-if="filtre === 'Tous' || item.categorie === filtre"
        class="item-card"
        @click="selectionner(item)"
        :style="{ borderColor: item.id === selectionne?.id ? '#42b883' : 'transparent' }"
      >
        <div style="font-size:2rem">{{ item.emoji }}</div>
        <div>{{ item.nom }}</div>
        <div style="font-size:0.75rem;opacity:0.6">{{ item.categorie }}</div>
      </div>
    </template>
  </div>

  <p v-if="selectionne" style="margin-top:1rem">
    Sélectionné : {{ selectionne.nom }} ({{ selectionne.categorie }})
  </p>
</div>

<style>
.btn-cat { padding:0.3rem 0.8rem;border:1px solid var(--border);background:transparent;color:var(--text);border-radius:20px;cursor:pointer; }
.btn-cat.actif { background:#42b883;color:#000;border-color:#42b883; }
.item-card { padding:1rem;border:2px solid transparent;border-radius:8px;background:rgba(255,255,255,0.04);cursor:pointer;text-align:center;transition:all 0.2s; }
.item-card:hover { background:rgba(255,255,255,0.08); }
<\/style>

<script>
createApp({
  data() {
    return {
      filtre: 'Tous',
      selectionne: null,
      categories: ['Tous', 'Nature', 'Ville', 'Tech'],
      items: [
        { id:1, nom:'Forêt', emoji:'🌲', categorie:'Nature' },
        { id:2, nom:'Montagne', emoji:'⛰️', categorie:'Nature' },
        { id:3, nom:'Paris', emoji:'🗼', categorie:'Ville' },
        { id:4, nom:'Tokyo', emoji:'🏯', categorie:'Ville' },
        { id:5, nom:'Robot', emoji:'🤖', categorie:'Tech' },
        { id:6, nom:'Ordi', emoji:'💻', categorie:'Tech' }
      ]
    };
  },
  methods: {
    selectionner(item) { this.selectionne = item; }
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
  a.download = 'v02-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
