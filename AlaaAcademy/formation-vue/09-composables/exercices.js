// V09 — Composables — Exercices
// Validation, solutions, téléchargement

function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('function use') && !code.includes('const use')) return '❌ Le composable doit commencer par "use" (convention) : function useToggle()';
    if (!code.includes('ref(') ) return '❌ Utiliser ref() pour créer le state booléen';
    if (!code.includes('return')) return '❌ Le composable doit retourner ses valeurs et fonctions';
    return '✅ useToggle composable créé avec ref() et convention use !';
  },
  2(code) {
    if (!code.includes('useLocalStorage') && !code.includes('function use')) return '❌ Créer le composable useLocalStorage(key, valeurDefaut)';
    if (!code.includes('localStorage')) return '❌ Utiliser localStorage.setItem() et localStorage.getItem()';
    if (!code.includes('watch')) return '❌ Synchroniser avec watch() pour sauvegarder à chaque changement';
    return '✅ useLocalStorage avec synchronisation automatique par watch !';
  },
  3(code) {
    if (!code.includes('function use') && !code.includes('const use')) return '❌ Créer le composable useFetch(url)';
    if (!code.includes('fetch(') && !code.includes('fetch ')) return '❌ Utiliser fetch() pour faire la requête HTTP';
    if (!code.includes('loading')) return '❌ Gérer l\'état loading (ref(false) → true pendant le fetch)';
    if (!code.includes('error')) return '❌ Gérer les erreurs avec une ref error';
    return '✅ useFetch avec gestion de loading et error !';
  },
  4(code) {
    if (!code.includes('function use') && !code.includes('const use')) return '❌ Créer le composable useDebounce(source, delai)';
    if (!code.includes('setTimeout')) return '❌ Utiliser setTimeout() pour retarder la mise à jour';
    if (!code.includes('clearTimeout')) return '❌ Utiliser clearTimeout() pour annuler le timer précédent avant d\'en créer un nouveau';
    return '✅ useDebounce avec setTimeout et clearTimeout !';
  },
  5(code) {
    if (!code.includes('function use') && !code.includes('const use')) return '❌ Créer le composable useWindowSize()';
    if (!code.includes('window.innerWidth') || !code.includes('window.innerHeight')) return '❌ Lire window.innerWidth et window.innerHeight';
    if (!code.includes('resize')) return '❌ Écouter l\'événement "resize" de window';
    return '✅ useWindowSize avec écoute de l\'événement resize !';
  },
  6(code) {
    if (!code.includes('function use') && !code.includes('const use')) return '❌ Créer le composable useKeyPress(touche)';
    if (!code.includes('keydown') && !code.includes('keyup')) return '❌ Écouter l\'événement keydown ou keyup sur window';
    if (!code.includes('e.key') && !code.includes('event.key')) return '❌ Vérifier event.key pour détecter la touche';
    return '✅ useKeyPress avec écoute de keydown/keyup !';
  },
  7(code) {
    if (!code.includes('addEventListener') || !code.includes('removeEventListener')) return '❌ Utiliser addEventListener ET removeEventListener (cleanup)';
    if (!code.includes('onUnmounted') && !code.includes('onMounted')) return '❌ Utiliser onMounted (setup) et onUnmounted (cleanup)';
    return '✅ useClickOutside avec addEventListener/removeEventListener et cleanup !';
  },
  8(code) {
    if (!code.includes('setInterval') && !code.includes('setTimeout')) return '❌ Utiliser setInterval() pour répéter une action';
    if (!code.includes('clearInterval') && !code.includes('clearTimeout')) return '❌ Nettoyer avec clearInterval() dans onUnmounted (sinon fuite mémoire !)';
    if (!code.includes('onUnmounted')) return '❌ Obligatoire : appeler clearInterval dans onUnmounted';
    return '✅ useInterval avec setInterval et clearInterval dans onUnmounted !';
  },
  9(code) {
    const fnMatches = code.match(/function use\w+/g) || [];
    if (fnMatches.length < 2) return '❌ Créer au moins 2 composables distincts et les utiliser ensemble';
    if (!code.includes('setup(')) return '❌ Utiliser les composables dans un setup() de composant Vue';
    return '✅ Bibliothèque de 2+ composables utilisés ensemble !';
  },
  10(code) {
    if (!code.includes('function use') && !code.includes('const use')) return '❌ Créer le composable useSearch(items, options)';
    if (!code.includes('filter') && !code.includes('computed')) return '❌ Filtrer les résultats avec filter() ou computed';
    if (!code.includes('setTimeout') && !code.includes('debounce')) return '❌ Ajouter le debounce avec setTimeout pour retarder la recherche';
    if (!code.includes('loading')) return '❌ Gérer l\'état loading pendant la recherche';
    return '✅ useSearch avancé avec filtrage + debounce + loading !';
  },
};

const solutions = {
  1: `// EX1 — useToggle composable
const { ref } = Vue;

function useToggle(valeurInitiale = false) {
  const valeur = ref(valeurInitiale);

  function basculer() {
    valeur.value = !valeur.value;
  }

  function activer() {
    valeur.value = true;
  }

  function desactiver() {
    valeur.value = false;
  }

  return { valeur, basculer, activer, desactiver };
}

// Utilisation dans un composant
const MonComposant = {
  setup() {
    const { valeur: visible, basculer } = useToggle(false);
    const { valeur: dark, basculer: toggleTheme } = useToggle(true);

    return { visible, basculer, dark, toggleTheme };
  },
  template: \`
    <div>
      <button @click="basculer">{{ visible ? 'Masquer' : 'Afficher' }}</button>
      <p v-if="visible">Contenu visible !</p>
      <button @click="toggleTheme">Thème : {{ dark ? '🌙' : '☀️' }}</button>
    </div>
  \`
};`,

  2: `// EX2 — useLocalStorage
const { ref, watch } = Vue;

function useLocalStorage(key, valeurDefaut) {
  function lire() {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : valeurDefaut;
    } catch {
      return valeurDefaut;
    }
  }

  const data = ref(lire());

  watch(data, (nouvelleValeur) => {
    try {
      if (nouvelleValeur === null || nouvelleValeur === undefined) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(nouvelleValeur));
      }
    } catch {}
  }, { deep: true });

  return data;
}

// Utilisation
const compteur    = useLocalStorage('ex2-compteur', 0);
const preferences = useLocalStorage('ex2-prefs', { theme: 'dark', langue: 'fr' });

// Modifier → sauvegarde automatique
function incrementer() { compteur.value++; }
function changerTheme() { preferences.value.theme = preferences.value.theme === 'dark' ? 'light' : 'dark'; }`,

  3: `// EX3 — useFetch avec loading et error
const { ref, isRef, watch } = Vue;

function useFetch(url) {
  const data    = ref(null);
  const loading = ref(false);
  const error   = ref(null);

  async function fetchData() {
    const urlValue = isRef(url) ? url.value : url;
    if (!urlValue) return;

    loading.value = true;
    error.value   = null;

    try {
      const response = await fetch(urlValue);
      if (!response.ok) throw new Error('Erreur HTTP : ' + response.status);
      data.value = await response.json();
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  if (isRef(url)) {
    watch(url, fetchData, { immediate: true });
  } else {
    fetchData();
  }

  return { data, loading, error, refetch: fetchData };
}

// Utilisation
const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/todos/1');`,

  4: `// EX4 — useDebounce
const { ref, watch, isRef } = Vue;

function useDebounce(source, delai = 300) {
  const initiale = isRef(source) ? source.value : source;
  const debounced = ref(initiale);
  let timer = null;

  watch(
    isRef(source) ? source : () => source,
    (nouvelleValeur) => {
      clearTimeout(timer);  // Annuler le timer précédent
      timer = setTimeout(() => {
        debounced.value = nouvelleValeur;
      }, delai);
    }
  );

  return debounced;
}

// Utilisation — champ de recherche
const MonComposant = {
  setup() {
    const saisie   = ref('');
    const saisiDB  = useDebounce(saisie, 400); // 400ms de délai

    watch(saisiDB, (valeur) => {
      console.log('Recherche (debounced) :', valeur);
      // Ici on appellerait l'API
    });

    return { saisie, saisiDB };
  },
  template: \`
    <div>
      <input v-model="saisie" placeholder="Rechercher..." />
      <p>Saisie : {{ saisie }}</p>
      <p>Debounced (après 400ms) : {{ saisiDB }}</p>
    </div>
  \`
};`,

  5: `// EX5 — useWindowSize
const { ref, onMounted, onUnmounted } = Vue;

function useWindowSize() {
  const width  = ref(window.innerWidth);
  const height = ref(window.innerHeight);

  function onResize() {
    width.value  = window.innerWidth;
    height.value = window.innerHeight;
  }

  // Ajouter le listener au montage, le retirer au démontage
  onMounted(()  => window.addEventListener('resize', onResize));
  onUnmounted(() => window.removeEventListener('resize', onResize));

  return { width, height };
}

// Utilisation
const MonComposant = {
  setup() {
    const { width, height } = useWindowSize();
    const isMobile = computed(() => width.value < 768);
    return { width, height, isMobile };
  },
  template: \`
    <div>
      <p>Fenêtre : {{ width }} × {{ height }}px</p>
      <p>Mode : {{ isMobile ? '📱 Mobile' : '🖥️ Desktop' }}</p>
    </div>
  \`
};`,

  6: `// EX6 — useKeyPress
const { ref, onMounted, onUnmounted } = Vue;

function useKeyPress(touche) {
  const appuyee    = ref(false);
  const derniereTouche = ref('');

  function onKeyDown(e) {
    derniereTouche.value = e.key;
    if (touche && e.key === touche) {
      appuyee.value = true;
    }
  }

  function onKeyUp(e) {
    if (touche && e.key === touche) {
      appuyee.value = false;
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
  });

  onUnmounted(() => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  });

  return { appuyee, derniereTouche };
}

// Utilisation
const MonComposant = {
  setup() {
    const { appuyee: escape } = useKeyPress('Escape');
    const { derniereTouche }  = useKeyPress(); // Détecter toutes les touches
    return { escape, derniereTouche };
  },
};`,

  7: `// EX7 — useClickOutside
const { onMounted, onUnmounted, isRef } = Vue;

function useClickOutside(elementRef, callback) {
  function handler(event) {
    const el = isRef(elementRef) ? elementRef.value : elementRef;
    if (el && !el.contains(event.target)) {
      callback(event);
    }
  }

  onMounted(()  => document.addEventListener('click', handler));
  onUnmounted(() => document.removeEventListener('click', handler));
}

// Utilisation — fermer un menu dropdown
const MonMenu = {
  setup() {
    const menuRef = ref(null);
    const ouvert  = ref(false);

    useClickOutside(menuRef, () => {
      ouvert.value = false;  // Fermer si clic en dehors
    });

    return { menuRef, ouvert };
  },
  template: \`
    <div ref="menuRef">
      <button @click="ouvert = !ouvert">Menu</button>
      <ul v-if="ouvert" style="position:absolute;background:#222;padding:0.5rem">
        <li>Option 1</li>
        <li>Option 2</li>
      </ul>
    </div>
  \`
};`,

  8: `// EX8 — useInterval
const { ref, onMounted, onUnmounted } = Vue;

function useInterval(callback, delai = 1000) {
  let intervalId = null;

  // Démarrer au montage
  onMounted(() => {
    intervalId = setInterval(callback, delai);
  });

  // Nettoyer au démontage — OBLIGATOIRE pour éviter les fuites mémoire
  onUnmounted(() => {
    if (intervalId !== null) {
      clearInterval(intervalId);
    }
  });
}

// Utilisation — horloge en temps réel
const Horloge = {
  setup() {
    const heure = ref(new Date().toLocaleTimeString('fr-FR'));

    useInterval(() => {
      heure.value = new Date().toLocaleTimeString('fr-FR');
    }, 1000); // Toutes les secondes

    return { heure };
  },
  template: \`<div>🕐 {{ heure }}</div\`
};`,

  9: `// EX9 — 2 composables utilisés ensemble
const { ref, computed, onMounted, onUnmounted } = Vue;

// Composable 1 — useToggle
function useToggle(init = false) {
  const valeur = ref(init);
  const basculer = () => { valeur.value = !valeur.value; };
  return { valeur, basculer };
}

// Composable 2 — useLocalStorage
function useLocalStorage(key, defaut) {
  const data = ref((() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : defaut; } catch { return defaut; }
  })());
  watch(data, v => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, { deep: true });
  return data;
}

// Composant qui utilise LES DEUX ensemble
const MonComposant = {
  setup() {
    // Toggle pour l'affichage
    const { valeur: panneauOuvert, basculer: togglePanneau } = useToggle(false);

    // Compteur persistant
    const compteur = useLocalStorage('ex9-compteur', 0);

    return { panneauOuvert, togglePanneau, compteur };
  },
  template: \`
    <div>
      <button @click="togglePanneau">{{ panneauOuvert ? 'Fermer' : 'Ouvrir' }} panneau</button>
      <div v-if="panneauOuvert" style="padding:1rem;border:1px solid #42b883;margin-top:0.5rem">
        <p>Compteur persistant : {{ compteur }}</p>
        <button @click="compteur++">+1</button>
        <button @click="compteur = 0">Reset</button>
      </div>
    </div>
  \`
};`,

  10: `// EX10 — useSearch avancé (filtrage + debounce + loading)
const { ref, computed, watch } = Vue;

function useSearch(items, options = {}) {
  const { delai = 300, champs = ['nom', 'titre'] } = options;

  const query       = ref('');
  const queryDB     = ref('');
  const loading     = ref(false);
  const resultats   = ref([]);
  let timer = null;

  // Debounce sur la query
  watch(query, (nouvelleQuery) => {
    clearTimeout(timer);
    loading.value = true;
    timer = setTimeout(() => {
      queryDB.value = nouvelleQuery;
    }, delai);
  });

  // Filtrage réel après debounce
  watch(queryDB, (q) => {
    const liste = typeof items === 'function' ? items() :
                  (Array.isArray(items) ? items : items.value || []);
    if (!q.trim()) {
      resultats.value = liste;
    } else {
      const lower = q.toLowerCase();
      resultats.value = liste.filter(item =>
        champs.some(champ =>
          String(item[champ] || '').toLowerCase().includes(lower)
        )
      );
    }
    loading.value = false;
  }, { immediate: true });

  const nbResultats = computed(() => resultats.value.length);

  return { query, loading, resultats, nbResultats };
}

// Utilisation
const DATA = [
  { id: 1, nom: 'Vue.js', categorie: 'Framework' },
  { id: 2, nom: 'React',  categorie: 'Bibliothèque' },
  { id: 3, nom: 'Vite',   categorie: 'Build tool' },
];

const MonComposant = {
  setup() {
    const { query, loading, resultats, nbResultats } = useSearch(DATA, {
      delai: 300,
      champs: ['nom', 'categorie']
    });
    return { query, loading, resultats, nbResultats };
  },
};`,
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
  a.download = 'v09-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
