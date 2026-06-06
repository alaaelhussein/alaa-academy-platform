/* ═══════════════════════════════════════════════════
   Formation Vue 3 — V04 Composants — Exercices
   ═══════════════════════════════════════════════════ */

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('app.component')) return '❌ Utilisez app.component() pour enregistrer le composant.';
    if (!code.includes('<slot') && !code.includes('slot')) return '❌ Le composant devrait utiliser un slot ou afficher quelque chose.';
    if (!code.includes('template')) return '❌ Définissez un template pour votre composant.';
    return '✅ Bravo ! Composant global enregistré avec app.component().';
  },
  2(code) {
    if (!code.includes('props')) return '❌ Définissez les props du composant.';
    if (!code.includes('type') && !code.includes('String') && !code.includes('Number')) return '❌ Ajoutez un type aux props (ex: type: String).';
    if (!code.includes('required')) return '❌ Ajoutez required: true à au moins une prop.';
    return '✅ Parfait ! Props définies avec types et required.';
  },
  3(code) {
    if (!code.includes('props')) return '❌ Définissez les props.';
    if (!code.includes('default')) return '❌ Ajoutez une valeur par défaut avec default.';
    const hasTypedProp = code.includes('type:') || code.includes('type :');
    if (!hasTypedProp) return '❌ Les props avec default doivent aussi avoir un type.';
    return '✅ Excellent ! Props avec valeurs par défaut correctement définies.';
  },
  4(code) {
    if (!code.includes('$emit') && !code.includes("emit(")) return '❌ Utilisez this.$emit() pour émettre un événement.';
    if (!code.includes('emits')) return '❌ Déclarez les événements dans emits: [].';
    return '✅ Super ! Événement émis avec $emit.';
  },
  5(code) {
    if (!code.includes('$emit')) return '❌ Utilisez $emit() pour envoyer l\'événement.';
    const hasPayload = /\$emit\s*\(\s*['"`][^'"`]+['"`]\s*,/.test(code);
    if (!hasPayload) return '❌ Envoyez un payload avec $emit("evenement", donnees).';
    return '✅ Parfait ! Événement émis avec payload.';
  },
  6(code) {
    if (!code.includes('<slot')) return '❌ Utilisez <slot /> dans le template du composant.';
    return '✅ Bravo ! Slot par défaut mis en place.';
  },
  7(code) {
    if (!code.includes('name=') && !code.includes("name='") && !code.includes('name="')) return '❌ Définissez des slots nommés avec <slot name="nom" />.';
    const namedSlotCount = (code.match(/slot\s+name=/g) || []).length;
    if (namedSlotCount < 2) return '❌ Créez au moins 2 slots nommés (ex: header et footer).';
    return '✅ Excellent ! Slots nommés correctement définis.';
  },
  8(code) {
    if (!code.includes('modelValue')) return '❌ Utilisez la prop modelValue pour implémenter v-model.';
    if (!code.includes('update:modelValue')) return '❌ Émettez "update:modelValue" pour la liaison bidirectionnelle.';
    return '✅ Super ! v-model sur composant correctement implémenté.';
  },
  9(code) {
    if (!code.includes('provide')) return '❌ Utilisez provide() dans le composant ancêtre.';
    if (!code.includes('inject')) return '❌ Utilisez inject dans le composant descendant.';
    return '✅ Bravo ! provide/inject correctement utilisés.';
  },
  10(code) {
    if (!code.includes('components:') && !code.includes('app.component')) return '❌ Enregistrez des composants enfants.';
    const depth = (code.match(/components:/g) || []).length;
    if (depth < 2 && !code.includes('app.component')) return '❌ Créez une hiérarchie parent > enfant > petit-enfant.';
    if (!code.includes('props') && !code.includes('emits')) return '❌ Utilisez props ou emits pour faire communiquer les composants.';
    return '✅ Architecture composants imbriqués réussie ! Bravo !';
  }
};

const solutions = {
  1: `const app = Vue.createApp({
  template: \`
    <div>
      <h3>Bienvenue dans mon app !</h3>
      <mon-bouton>Cliquez-moi</mon-bouton>
    </div>\`
});

// Enregistrement global avec app.component()
app.component('MonBouton', {
  template: \`
    <button style="padding:0.5rem 1rem;background:#42b883;color:white;border:none;border-radius:6px;cursor:pointer;">
      <slot>Bouton</slot>
    </button>\`
});

app.mount('#app');`,

  2: `app.component('CarteUtilisateur', {
  props: {
    nom: {
      type: String,
      required: true
    },
    age: {
      type: Number,
      required: true
    },
    email: {
      type: String,
      required: false
    }
  },
  template: \`
    <div class="card">
      <h3>{{ nom }}</h3>
      <p>Âge : {{ age }} ans</p>
      <p v-if="email">Email : {{ email }}</p>
    </div>\`
});`,

  3: `app.component('BadgeStatut', {
  props: {
    texte: {
      type: String,
      default: 'Actif'
    },
    couleur: {
      type: String,
      default: 'green'
    },
    taille: {
      type: String,
      default: 'md'
    }
  },
  template: \`
    <span
      :style="{
        background: couleur === 'green' ? '#3fb950' : couleur === 'red' ? '#f85149' : '#f0c419',
        padding: taille === 'sm' ? '2px 8px' : '4px 12px',
        borderRadius: '20px', color: 'white', fontSize: '0.8rem'
      }"
    >{{ texte }}</span>\`
});`,

  4: `app.component('BoutonFermer', {
  emits: ['fermer'],
  methods: {
    fermer() {
      this.$emit('fermer');
    }
  },
  template: \`
    <button @click="fermer" style="background:transparent;border:1px solid #f85149;color:#f85149;padding:0.4rem 0.8rem;border-radius:6px;cursor:pointer;">
      ✕ Fermer
    </button>\`
});

// Dans le parent :
// <BoutonFermer @fermer="handleFermer" />`,

  5: `app.component('SaisieNote', {
  emits: ['noter'],
  data() {
    return { note: 3, commentaire: '' };
  },
  methods: {
    soumettre() {
      this.$emit('noter', {
        note: this.note,
        commentaire: this.commentaire,
        date: new Date().toLocaleDateString()
      });
    }
  },
  template: \`
    <div>
      <label>Note (1-5) :
        <input v-model.number="note" type="number" min="1" max="5" />
      </label>
      <input v-model="commentaire" placeholder="Commentaire..." />
      <button @click="soumettre">Envoyer</button>
    </div>\`
});`,

  6: `app.component('PanneauInfo', {
  props: ['titre'],
  template: \`
    <div style="border:1px solid #42b883;border-radius:8px;padding:1rem;margin:0.5rem 0;">
      <h4 style="color:#42b883;margin-bottom:0.5rem;">{{ titre }}</h4>
      <slot />
    </div>\`
});

// Utilisation :
// <PanneauInfo titre="Mon titre">
//   <p>Contenu injecté via le slot par défaut</p>
// </PanneauInfo>`,

  7: `app.component('Carte', {
  template: \`
    <div style="border:1px solid rgba(255,255,255,0.1);border-radius:12px;overflow:hidden;">
      <div style="padding:1rem;background:rgba(66,184,131,0.08);border-bottom:1px solid rgba(255,255,255,0.08);">
        <slot name="header">Titre par défaut</slot>
      </div>
      <div style="padding:1rem;">
        <slot />
      </div>
      <div style="padding:0.75rem 1rem;background:rgba(0,0,0,0.2);border-top:1px solid rgba(255,255,255,0.08);">
        <slot name="footer" />
      </div>
    </div>\`
});

// Utilisation :
// <Carte>
//   <template #header><h3>Mon titre</h3></template>
//   <p>Contenu principal</p>
//   <template #footer><button>Action</button></template>
// </Carte>`,

  8: `app.component('MonInput', {
  props: {
    modelValue: String
  },
  emits: ['update:modelValue'],
  template: \`
    <div>
      <input
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        style="padding:0.5rem;border:1px solid rgba(66,184,131,0.4);background:#0d1117;color:#e6edf3;border-radius:6px;"
      />
      <span style="margin-left:0.5rem;color:#8b949e;">Valeur: {{ modelValue }}</span>
    </div>\`
});

// Utilisation :
// <MonInput v-model="texte" />
// Équivalent à :
// <MonInput :modelValue="texte" @update:modelValue="texte = $event" />`,

  9: `// Composant racine — fournit les données
const app = Vue.createApp({
  data() {
    return { theme: 'sombre', langue: 'fr' };
  },
  provide() {
    return {
      theme: this.theme,
      langue: this.langue,
      changerTheme: (t) => { this.theme = t; }
    };
  },
  template: \`<ComposantIntermediaire />\`
});

// Composant intermédiaire — ne connaît pas theme
app.component('ComposantIntermediaire', {
  template: \`<div><ComposantProfond /></div>\`
});

// Composant profond — injecte directement
app.component('ComposantProfond', {
  inject: ['theme', 'langue'],
  template: \`
    <div>
      Thème: {{ theme }}, Langue: {{ langue }}
    </div>\`
});`,

  10: `// Architecture Parent > Enfant > Petit-enfant
app.component('ListeTaches', {
  data() {
    return {
      taches: [
        { id: 1, texte: 'Apprendre Vue 3', fait: false },
        { id: 2, texte: 'Maîtriser les composants', fait: false }
      ]
    };
  },
  methods: {
    toggleTache(id) {
      const t = this.taches.find(t => t.id === id);
      if (t) t.fait = !t.fait;
    }
  },
  template: \`
    <div>
      <h3>Mes Tâches</h3>
      <ItemTache
        v-for="tache in taches"
        :key="tache.id"
        :tache="tache"
        @toggle="toggleTache"
      />
    </div>\`
});

app.component('ItemTache', {
  props: { tache: Object },
  emits: ['toggle'],
  template: \`
    <div style="display:flex;align-items:center;gap:0.5rem;margin:0.3rem 0;">
      <BoutonCheck :actif="tache.fait" @cliquer="$emit('toggle', tache.id)" />
      <span :style="{ textDecoration: tache.fait ? 'line-through' : 'none', color: tache.fait ? '#8b949e' : '#e6edf3' }">
        {{ tache.texte }}
      </span>
    </div>\`
});

app.component('BoutonCheck', {
  props: { actif: Boolean },
  emits: ['cliquer'],
  template: \`
    <button
      @click="$emit('cliquer')"
      :style="{ background: actif ? '#42b883' : 'transparent', border: '2px solid #42b883', width: '24px', height: '24px', borderRadius: '50%', cursor: 'pointer', color: 'white' }"
    >{{ actif ? '✓' : '' }}</button>\`
});`
};

function valider(num) {
  const code = document.getElementById('ed' + num).value;
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — analysez-la !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'v04-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
