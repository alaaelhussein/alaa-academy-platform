// V03 — Composition API — Exercices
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
    if (!code.includes('ref(')) return '❌ Utilise ref() pour créer une valeur réactive primitive.';
    if (!code.includes('.value')) return '❌ En JavaScript dans setup(), accède à la valeur avec .value : maRef.value = ...';
    if (!code.includes('setup')) return '❌ Place le code dans la fonction setup() de createApp.';
    if (!code.includes('return')) return '❌ setup() doit retourner un objet avec les variables/fonctions à exposer au template.';
    return '✅ Parfait ! ref() enveloppe une primitive dans un objet réactif. .value en JS, pas dans le template.';
  },
  2(code) {
    if (!code.includes('reactive(')) return '❌ Utilise reactive() pour créer un objet réactif.';
    if (!code.includes('reactive({')) return '❌ reactive() prend un objet en paramètre : reactive({ prop1: val, prop2: val }).';
    if (!code.includes('setup')) return '❌ Définis l\'objet reactive dans setup().';
    if (code.includes('.value')) return '⚠️ reactive() n\'utilise pas .value — accède directement aux propriétés : etat.nom.';
    return '✅ Bravo ! reactive() crée un objet réactif profond. Pas de .value, accès direct aux propriétés.';
  },
  3(code) {
    if (!code.includes('computed(')) return '❌ Utilise computed() pour créer une propriété calculée.';
    if (!code.includes('computed(()')) && !code.includes('computed(() ')) return '❌ computed() prend une fonction fléchée : computed(() => expression).';
    if (!code.includes('return')) return '❌ La fonction passée à computed() doit retourner une valeur.';
    if (!code.includes('setup')) return '❌ Définis la computed dans setup().';
    return '✅ Super ! computed() retourne une ref mémoïsée. Elle ne se recalcule que quand ses dépendances changent.';
  },
  4(code) {
    if (!code.includes('computed(')) return '❌ Utilise computed() avec getter et setter.';
    if (!code.includes('get(') && !code.includes('get()')) return '❌ La computed lecture/écriture utilise { get() { ... }, set(val) { ... } }.';
    if (!code.includes('set(') && !code.includes('set(val')) return '❌ Ajoute un setter : set(valeur) { /* décompose et assigne */ }.';
    return '✅ Excellent ! computed({ get, set }) permet une liaison bidirectionnelle via une valeur dérivée.';
  },
  5(code) {
    if (!code.includes('watch(')) return '❌ Utilise watch() pour observer une valeur réactive.';
    if (!/watch\s*\(\s*\w/.test(code)) return '❌ Syntaxe : watch(maRef, (nouvelleVal, ancienneVal) => { ... })';
    if (!code.includes('=>') && !code.includes('function')) return '❌ Le deuxième argument de watch() est une callback (fonction de rappel).';
    return '✅ Parfait ! watch() observe une source et déclenche la callback avec (nouvelle, ancienne) valeur.';
  },
  6(code) {
    if (!code.includes('watchEffect(')) return '❌ Utilise watchEffect() qui détecte automatiquement ses dépendances.';
    if (!/watchEffect\s*\(\s*(?:async\s*)?\(\s*\)\s*=>|\watchEffect\s*\(\s*(?:async\s*)?function/.test(code)) return '❌ Syntaxe : watchEffect(() => { /* utilise des refs ici */ })';
    return '✅ Bravo ! watchEffect s\'exécute immédiatement et se ré-exécute quand une de ses dépendances change.';
  },
  7(code) {
    if (!code.includes('toRefs(')) return '❌ Utilise toRefs() pour convertir les propriétés d\'un reactive en refs individuelles.';
    if (!code.includes('reactive(')) return '❌ toRefs() s\'applique sur un objet reactive() : const { a, b } = toRefs(monReactive).';
    if (!code.includes('const {') && !code.includes('let {')) return '❌ Déstructure avec toRefs : const { nom, age } = toRefs(etat).';
    return '✅ Super ! toRefs() crée des refs liées à chaque propriété du reactive, permettant la déstructuration sans perdre la réactivité.';
  },
  8(code) {
    if (!code.includes('ref(') && !code.includes('reactive(')) return '❌ Utilise ref() pour les primitives et reactive() pour les objets.';
    if (!code.includes('ref(') || !code.includes('reactive(')) return '❌ Utilise LES DEUX : ref() pour au moins une primitive et reactive() pour au moins un objet.';
    return '✅ Parfait ! ref() pour les primitives (number, string, boolean) et reactive() pour les objets complexes.';
  },
  9(code) {
    if (!code.includes('computed(')) return '❌ Utilise computed() pour filtrer la liste.';
    if (!code.includes('filter(')) return '❌ La computed doit utiliser .filter() pour filtrer les éléments.';
    if (!code.includes('ref(') && !code.includes('reactive(')) return '❌ La liste doit être dans une ref ou reactive.';
    return '✅ Excellent ! Une computed sur un tableau avec .filter() est le pattern classique pour les listes réactives.';
  },
  10(code) {
    if (!code.includes('ref(')) return '❌ Utilise ref() pour au moins une variable réactive.';
    if (!code.includes('reactive(')) return '❌ Utilise reactive() pour au moins un objet.';
    if (!code.includes('computed(')) return '❌ Ajoute au moins une computed property.';
    if (!code.includes('watch(')) return '❌ Ajoute au moins un watch() pour observer les changements.';
    if (!code.includes('setup')) return '❌ Tout doit être dans la fonction setup().';
    if (!code.includes('return')) return '❌ setup() doit retourner les variables/fonctions.';
    return '✅ Bravo ! Tu maîtrises la Composition API complète : ref, reactive, computed et watch ensemble dans setup().';
  }
};

const solutions = {
  1: `const { createApp, ref } = Vue;

createApp({
  setup() {
    // Créer des refs pour les valeurs primitives
    const compteur = ref(0);
    const message  = ref('Bonjour Vue 3 !');
    const estActif = ref(true);

    // Modifier avec .value (OBLIGATOIRE en JavaScript)
    function incrementer() {
      compteur.value++;  // ← .value obligatoire dans setup()
    }

    function reinitialiser() {
      compteur.value = 0;
      message.value = 'Remis à zéro !';
    }

    // Retourner TOUT ce qu'on veut dans le template
    return {
      compteur,
      message,
      estActif,
      incrementer,
      reinitialiser
    };
  }
}).mount('#app');

// Dans le template : {{ compteur }} — pas {{ compteur.value }}`,

  2: `const { createApp, reactive } = Vue;

createApp({
  setup() {
    // reactive() pour les objets — pas de .value !
    const utilisateur = reactive({
      prenom: 'Alice',
      nom: 'Dupont',
      age: 28,
      competences: ['Vue', 'JavaScript'],
      adresse: {
        ville: 'Paris',  // propriété imbriquée, aussi réactive
        pays: 'France'
      }
    });

    function anniversaire() {
      utilisateur.age++;  // accès direct, pas de .value
    }

    function ajouterCompetence(comp) {
      utilisateur.competences.push(comp);
    }

    return { utilisateur, anniversaire, ajouterCompetence };
  }
}).mount('#app');

// ⚠️ Ne jamais faire : utilisateur = { nouveauObj }
// Cela casse la réactivité — modifier les propriétés une par une`,

  3: `const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const prixHT = ref(100);
    const taux   = ref(0.20);

    // computed simple — lecture seule
    const tva = computed(() => {
      return (prixHT.value * taux.value).toFixed(2);
    });

    const prixTTC = computed(() => {
      return (prixHT.value * (1 + taux.value)).toFixed(2);
    });

    // computed qui dépend d'une autre computed
    const economie = computed(() => {
      return (prixHT.value * 0.3 - prixHT.value * taux.value).toFixed(2);
    });

    // tva et prixTTC sont mémoïsés : ne se recalculent
    // QUE quand prixHT ou taux change

    return { prixHT, taux, tva, prixTTC, economie };
  }
}).mount('#app');`,

  4: `const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const prenom = ref('Alice');
    const nom    = ref('Dupont');

    // computed avec getter ET setter
    const nomComplet = computed({
      // get : calculé depuis prenom et nom
      get() {
        return \`\${prenom.value} \${nom.value}\`;
      },
      // set : décompose quand on assigne nomComplet.value = '...'
      set(valeur) {
        const parties = String(valeur).trim().split(' ');
        prenom.value = parties[0] ?? '';
        nom.value    = parties.slice(1).join(' ') || '';
      }
    });

    return { prenom, nom, nomComplet };
  }
}).mount('#app');

// Utilisation :
// nomComplet.value = 'Bob Martin'
// → prenom.value === 'Bob', nom.value === 'Martin'`,

  5: `const { createApp, ref, watch } = Vue;

createApp({
  setup() {
    const compteur = ref(0);
    const historique = ref([]);

    // watch simple : (source, callback, options?)
    watch(compteur, (nouvelleVal, ancienneVal) => {
      // Accès aux deux valeurs (nouvelle et ancienne)
      historique.value.push({
        de: ancienneVal,
        vers: nouvelleVal,
        heure: new Date().toLocaleTimeString()
      });
      console.log(\`Compteur : \${ancienneVal} → \${nouvelleVal}\`);
    });

    // watch avec options
    watch(compteur, (val) => {
      document.title = \`Compteur : \${val}\`;
    }, {
      immediate: true  // s'exécute aussi au premier rendu
    });

    function incrementer() { compteur.value++; }

    return { compteur, historique, incrementer };
  }
}).mount('#app');`,

  6: `const { createApp, ref, watchEffect } = Vue;

createApp({
  setup() {
    const recherche  = ref('');
    const userId     = ref(1);
    const statut     = ref('En attente...');

    // watchEffect s'exécute IMMÉDIATEMENT et se ré-exécute
    // chaque fois qu'une dépendance (ref lue) change
    const stop = watchEffect(() => {
      // Vue détecte automatiquement que recherche.value est lue ici
      if (recherche.value.length > 2) {
        statut.value = \`Recherche : "\${recherche.value}"...\`;
      } else {
        statut.value = 'Tapez 3 caractères minimum';
      }
    });

    // watchEffect retourne une fonction pour stopper l'observation
    function arreter() { stop(); statut.value = 'Observation arrêtée.'; }

    return { recherche, userId, statut, arreter };
  }
}).mount('#app');

// Différence clé :
// watch() → dépendances déclarées, ancienne valeur disponible
// watchEffect() → dépendances auto-détectées, s'exécute immédiatement`,

  7: `const { createApp, reactive, toRefs } = Vue;

createApp({
  setup() {
    const etat = reactive({
      nom: 'Alice',
      age: 28,
      ville: 'Paris',
      estActif: true
    });

    // ❌ Sans toRefs : perd la réactivité
    // const { nom, age } = etat; // Mauvais !

    // ✅ toRefs : chaque propriété devient une ref liée à etat
    const { nom, age, ville, estActif } = toRefs(etat);

    // Modifier via la ref OU via l'objet reactive → même effet
    function anniversaire() {
      age.value++;     // équivalent à etat.age++
    }
    function deplacer(newVille) {
      ville.value = newVille; // équivalent à etat.ville = newVille
    }

    // Retourner avec spread pour exposer toutes les propriétés
    return {
      ...toRefs(etat),  // nom, age, ville, estActif — toutes réactives
      anniversaire,
      deplacer,
      etat              // aussi disponible si besoin
    };
  }
}).mount('#app');`,

  8: `const { createApp, ref, reactive } = Vue;

createApp({
  setup() {
    // ref() pour les primitives
    const titre    = ref('Mon Application');
    const compteur = ref(0);
    const estPret  = ref(false);

    // reactive() pour un objet complexe (formulaire)
    const form = reactive({
      prenom: '',
      email: '',
      age: 18,
      accepteCGU: false,
      preferences: {
        theme: 'dark',
        langue: 'fr'
      }
    });

    // Quand utiliser lequel ?
    // ref()      → string, number, boolean (primitives)
    // reactive() → objets avec plusieurs champs liés

    function soumettreForm() {
      if (!form.accepteCGU) return;
      console.log('Soumis :', form.prenom, form.email);
      estPret.value = true;
    }

    return { titre, compteur, estPret, form, soumettreForm };
  }
}).mount('#app');`,

  9: `const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const articles = ref([
      { id: 1, titre: 'Introduction Vue 3',     categorie: 'Vue',  publie: true  },
      { id: 2, titre: 'Composition API guide',   categorie: 'Vue',  publie: true  },
      { id: 3, titre: 'React vs Vue 2024',        categorie: 'Comp', publie: false },
      { id: 4, titre: 'JavaScript ES2024',         categorie: 'JS',   publie: true  },
      { id: 5, titre: 'TypeScript avancé',         categorie: 'TS',   publie: true  }
    ]);

    const recherche  = ref('');
    const categFiltre = ref('Tous');

    // computed filtrée : dépend de articles, recherche ET categFiltre
    const articlesFiltres = computed(() => {
      return articles.value
        .filter(a => a.publie)
        .filter(a => {
          if (categFiltre.value === 'Tous') return true;
          return a.categorie === categFiltre.value;
        })
        .filter(a =>
          a.titre.toLowerCase().includes(recherche.value.toLowerCase())
        );
    });

    const totalPublies = computed(() =>
      articles.value.filter(a => a.publie).length
    );

    return { articles, recherche, categFiltre, articlesFiltres, totalPublies };
  }
}).mount('#app');`,

  10: `const { createApp, ref, reactive, computed, watch } = Vue;

createApp({
  setup() {
    // ── État réactif ──────────────────────────────────
    const titre = ref('Ma To-Do List');

    const form = reactive({
      texte: '',
      priorite: 'normale'
    });

    const taches = ref([
      { id: 1, texte: 'Apprendre ref()',      priorite: 'haute',   faite: false },
      { id: 2, texte: 'Maîtriser reactive()', priorite: 'haute',   faite: false },
      { id: 3, texte: 'Pratiquer computed()', priorite: 'normale', faite: true  }
    ]);

    const filtreStatut = ref('toutes');

    // ── Computed ──────────────────────────────────────
    const tachesFiltrees = computed(() => {
      return taches.value.filter(t => {
        if (filtreStatut.value === 'actives') return !t.faite;
        if (filtreStatut.value === 'faites')  return t.faite;
        return true;
      });
    });

    const totalFaites = computed(() =>
      taches.value.filter(t => t.faite).length
    );

    const progression = computed(() => {
      if (!taches.value.length) return 0;
      return Math.round(totalFaites.value / taches.value.length * 100);
    });

    // ── Watch ─────────────────────────────────────────
    watch(totalFaites, (val, old) => {
      if (val > old) console.log(\`✅ Tâche complétée ! Total : \${val}/\${taches.value.length}\`);
    });

    watch(progression, (val) => {
      if (val === 100) titre.value = '🎉 Tout accompli !';
    });

    // ── Méthodes ──────────────────────────────────────
    let nextId = ref(taches.value.length + 1);

    function ajouterTache() {
      if (!form.texte.trim()) return;
      taches.value.push({
        id: nextId.value++,
        texte: form.texte.trim(),
        priorite: form.priorite,
        faite: false
      });
      form.texte = '';
    }

    function toggleTache(id) {
      const t = taches.value.find(t => t.id === id);
      if (t) t.faite = !t.faite;
    }

    function supprimerTache(id) {
      taches.value = taches.value.filter(t => t.id !== id);
    }

    // ── Retourner tout au template ────────────────────
    return {
      titre, form, taches,
      filtreStatut, tachesFiltrees,
      totalFaites, progression,
      ajouterTache, toggleTache, supprimerTache
    };
  }
}).mount('#app');`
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
  a.download = 'v03-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
