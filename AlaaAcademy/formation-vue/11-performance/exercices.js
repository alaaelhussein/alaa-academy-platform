/* ═══════════════════════════════════════════════════════════
   Formation Vue 3 — V11 : Performance & Optimisation
   Exercices interactifs (évaluation côté client)
   ═══════════════════════════════════════════════════════════ */

'use strict';

window.EXO_V11 = [

  /* ── EXO 01 ── v-memo liste ──────────────────────────── */
  {
    id: 'v11-01',
    title: 'v-memo — Mémoïser des lignes de liste',
    description: 'Ajoute <code>v-memo</code> sur chaque <code>&lt;li&gt;</code> pour que Vue ne le re-rende que si <code>item.id === selectedId</code> change.',
    starter: `<script setup>
import { ref } from 'vue'

const items = ref([
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
])
const selectedId = ref(null)
</script>

<template>
  <ul>
    <!-- TODO : ajouter v-memo pour mémoïser chaque li -->
    <li
      v-for="item in items"
      :key="item.id"
      @click="selectedId = item.id"
      :style="{ color: item.id === selectedId ? '#42b883' : '' }"
    >
      {{ item.name }} {{ item.id === selectedId ? '✓' : '' }}
    </li>
  </ul>
</template>`,
    solution: `<script setup>
import { ref } from 'vue'

const items = ref([
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
])
const selectedId = ref(null)
</script>

<template>
  <ul>
    <li
      v-for="item in items"
      :key="item.id"
      v-memo="[item.id === selectedId]"
      @click="selectedId = item.id"
      :style="{ color: item.id === selectedId ? '#42b883' : '' }"
    >
      {{ item.name }} {{ item.id === selectedId ? '✓' : '' }}
    </li>
  </ul>
</template>`,
    validate(code) {
      return code.includes('v-memo') &&
             code.includes('selectedId') &&
             code.includes(':key="item.id"');
    },
    hint: 'Ajoute v-memo="[item.id === selectedId]" sur le <li>. Vue ne re-rend ce li que si le résultat booléen change.'
  },

  /* ── EXO 02 ── shallowRef objet lourd ────────────────── */
  {
    id: 'v11-02',
    title: 'shallowRef — Objet lourd sans réactivité profonde',
    description: 'Utilise <code>shallowRef</code> au lieu de <code>ref</code> pour stocker un tableau de 1000 objets. Affiche sa taille et utilise <code>triggerRef</code> pour forcer le re-rendu après mutation.',
    starter: `<script setup>
import { ref, shallowRef, triggerRef } from 'vue'

// TODO : remplace ref par shallowRef
const bigList = ref(
  Array.from({ length: 1000 }, (_, i) => ({ id: i, value: Math.random() }))
)

function shuffle() {
  // Muter le tableau directement
  bigList.value.sort(() => Math.random() - 0.5)
  // TODO : forcer le re-rendu avec triggerRef
}
</script>

<template>
  <p>Taille : {{ bigList.length }}</p>
  <button @click="shuffle">Mélanger</button>
  <p>Premier item : {{ bigList[0]?.id }}</p>
</template>`,
    solution: `<script setup>
import { shallowRef, triggerRef } from 'vue'

const bigList = shallowRef(
  Array.from({ length: 1000 }, (_, i) => ({ id: i, value: Math.random() }))
)

function shuffle() {
  bigList.value.sort(() => Math.random() - 0.5)
  triggerRef(bigList)
}
</script>

<template>
  <p>Taille : {{ bigList.length }}</p>
  <button @click="shuffle">Mélanger</button>
  <p>Premier item : {{ bigList[0]?.id }}</p>
</template>`,
    validate(code) {
      return code.includes('shallowRef(') &&
             code.includes('triggerRef(');
    },
    hint: 'shallowRef ne surveille pas les changements internes. Après avoir muté bigList.value (sort, push...), appelle triggerRef(bigList) pour forcer Vue à re-rendre.'
  },

  /* ── EXO 03 ── defineAsyncComponent ──────────────────── */
  {
    id: 'v11-03',
    title: 'defineAsyncComponent — Composant asynchrone simulé',
    description: 'Crée un composant asynchrone avec <code>defineAsyncComponent</code> qui simule un chargement de 1 seconde. Affiche "Chargement..." pendant ce temps.',
    starter: `<script setup>
import { defineAsyncComponent, ref } from 'vue'

const show = ref(false)

// TODO : crée un AsyncComp avec defineAsyncComponent
// Simule 1s de chargement avec new Promise + setTimeout
// const AsyncComp = defineAsyncComponent(...)
</script>

<template>
  <button @click="show = true">Charger le composant</button>
  <!-- TODO : affiche AsyncComp quand show = true -->
</template>`,
    solution: `<script setup>
import { defineAsyncComponent, ref } from 'vue'

const show = ref(false)

const AsyncComp = defineAsyncComponent({
  loader: () => new Promise(resolve => {
    setTimeout(() => {
      resolve({ template: '<div style="color:#42b883">✓ Composant chargé !</div>' })
    }, 1000)
  }),
  loadingComponent: { template: '<div style="color:#8b949e">⏳ Chargement...</div>' },
  delay: 0
})
</script>

<template>
  <button @click="show = true">Charger le composant</button>
  <Suspense v-if="show">
    <AsyncComp />
    <template #fallback>⏳ Chargement...</template>
  </Suspense>
</template>`,
    validate(code) {
      return code.includes('defineAsyncComponent(') &&
             (code.includes('Promise') || code.includes('import('));
    },
    hint: 'defineAsyncComponent accepte une fonction qui retourne une Promise. Utilise new Promise(resolve => setTimeout(...)) pour simuler le chargement.'
  },

  /* ── EXO 04 ── Clés stables ──────────────────────────── */
  {
    id: 'v11-04',
    title: 'Clés stables — ID vs index dans v-for',
    description: 'Corrige la liste pour utiliser <code>item.id</code> comme clé au lieu de l\'index. Puis ajoute un item au début pour observer la différence.',
    starter: `<script setup>
import { ref } from 'vue'

let nextId = 10
const items = ref([
  { id: 1, name: 'Premier' },
  { id: 2, name: 'Deuxième' },
  { id: 3, name: 'Troisième' }
])

function addFirst() {
  items.value.unshift({ id: nextId++, name: 'Nouveau' })
}
</script>

<template>
  <button @click="addFirst">+ Ajouter au début</button>
  <!-- ❌ Corrige : remplace :key="index" par :key="item.id" -->
  <ul>
    <li v-for="(item, index) in items" :key="index">
      {{ item.name }}
      <input :placeholder="'input pour ' + item.name" />
    </li>
  </ul>
</template>`,
    solution: `<script setup>
import { ref } from 'vue'

let nextId = 10
const items = ref([
  { id: 1, name: 'Premier' },
  { id: 2, name: 'Deuxième' },
  { id: 3, name: 'Troisième' }
])

function addFirst() {
  items.value.unshift({ id: nextId++, name: 'Nouveau' })
}
</script>

<template>
  <button @click="addFirst">+ Ajouter au début</button>
  <ul>
    <li v-for="item in items" :key="item.id">
      {{ item.name }}
      <input :placeholder="'input pour ' + item.name" />
    </li>
  </ul>
</template>`,
    validate(code) {
      return code.includes(':key="item.id"') &&
             !code.includes(':key="index"');
    },
    hint: 'Remplace :key="index" par :key="item.id". Avec l\'ID stable, Vue sait exactement quel li correspond à quel item, même si l\'ordre change.'
  },

  /* ── EXO 05 ── computed vs method benchmark ───────────── */
  {
    id: 'v11-05',
    title: 'computed vs method — Observer la différence',
    description: 'Remplace l\'appel de méthode dans le template par un <code>computed</code> pour éviter les recalculs inutiles. Observe le log dans la console.',
    starter: `<script setup>
import { ref } from 'vue'

const items = ref(['Alice', 'Bob', 'Charlie', 'David'])
const query = ref('')
const unrelated = ref(0)

// ❌ Méthode : appelée à chaque re-rendu
function filteredItems() {
  console.log('filteredItems() appelée')
  return items.value.filter(n => n.toLowerCase().includes(query.value.toLowerCase()))
}

// TODO : crée un computed filteredComputed qui fait la même chose
</script>

<template>
  <input v-model="query" placeholder="Rechercher..." />
  <button @click="unrelated++">Action non liée ({{ unrelated }}x)</button>
  <!-- Utilise filteredComputed au lieu de filteredItems() -->
  <ul>
    <li v-for="name in filteredItems()" :key="name">{{ name }}</li>
  </ul>
</template>`,
    solution: `<script setup>
import { ref, computed } from 'vue'

const items = ref(['Alice', 'Bob', 'Charlie', 'David'])
const query = ref('')
const unrelated = ref(0)

const filteredComputed = computed(() => {
  console.log('filteredComputed recalculé')
  return items.value.filter(n => n.toLowerCase().includes(query.value.toLowerCase()))
})
</script>

<template>
  <input v-model="query" placeholder="Rechercher..." />
  <button @click="unrelated++">Action non liée ({{ unrelated }}x)</button>
  <ul>
    <li v-for="name in filteredComputed" :key="name">{{ name }}</li>
  </ul>
</template>`,
    validate(code) {
      return code.includes('computed(') &&
             code.includes('filteredComputed') &&
             !code.includes('filteredItems()');
    },
    hint: 'Crée const filteredComputed = computed(() => items.value.filter(...)). Dans le template, utilise filteredComputed (sans parenthèses) à la place de filteredItems().'
  },

  /* ── EXO 06 ── v-once ────────────────────────────────── */
  {
    id: 'v11-06',
    title: 'v-once — Afficher une valeur une seule fois',
    description: 'Utilise <code>v-once</code> sur un titre pour qu\'il soit rendu une seule fois et ne change plus même si la valeur réactive est mise à jour.',
    starter: `<script setup>
import { ref } from 'vue'
const title = ref('Titre initial')
const content = ref('Contenu dynamique')
</script>

<template>
  <!-- TODO : ajoute v-once sur ce h1 -->
  <h1>{{ title }}</h1>
  <p>{{ content }}</p>
  <button @click="title = 'Titre modifié'">Modifier titre</button>
  <button @click="content = 'Nouveau contenu'">Modifier contenu</button>
</template>`,
    solution: `<script setup>
import { ref } from 'vue'
const title = ref('Titre initial')
const content = ref('Contenu dynamique')
</script>

<template>
  <!-- Rendu une seule fois, jamais mis à jour même si title change -->
  <h1 v-once>{{ title }}</h1>
  <p>{{ content }}</p>
  <button @click="title = 'Titre modifié'">Modifier titre</button>
  <button @click="content = 'Nouveau contenu'">Modifier contenu</button>
</template>`,
    validate(code) {
      return code.includes('v-once') &&
             code.includes('<h1 v-once>');
    },
    hint: 'Ajoute simplement v-once comme attribut sur le <h1>. Vue rend cet élément une fois lors du montage, puis ne le met plus jamais à jour.'
  },

  /* ── EXO 07 ── markRaw ───────────────────────────────── */
  {
    id: 'v11-07',
    title: 'markRaw — Empêcher Vue de rendre un objet réactif',
    description: 'Utilise <code>markRaw</code> pour stocker un "objet lourd" dans un <code>reactive()</code> sans que Vue ne traverse récursivement ses propriétés.',
    starter: `<script setup>
import { reactive, markRaw } from 'vue'

// Simule un objet lourd (ex: instance Chart.js, Three.js...)
class HeavyLib {
  constructor() {
    this.data = Array.from({ length: 1000 }, (_, i) => i)
    this.config = { /* énorme config */ }
  }
  render() { return 'Rendu !' }
}

const state = reactive({
  count: 0,
  // TODO : utilise markRaw pour éviter la réactivité sur heavyLib
  heavyLib: new HeavyLib()
})
</script>

<template>
  <p>Count: {{ state.count }}</p>
  <p>{{ state.heavyLib.render() }}</p>
  <button @click="state.count++">+</button>
</template>`,
    solution: `<script setup>
import { reactive, markRaw } from 'vue'

class HeavyLib {
  constructor() {
    this.data = Array.from({ length: 1000 }, (_, i) => i)
    this.config = {}
  }
  render() { return 'Rendu !' }
}

const state = reactive({
  count: 0,
  heavyLib: markRaw(new HeavyLib()) // Vue ignore les propriétés internes
})
</script>

<template>
  <p>Count: {{ state.count }}</p>
  <p>{{ state.heavyLib.render() }}</p>
  <button @click="state.count++">+</button>
</template>`,
    validate(code) {
      return code.includes('markRaw(') &&
             code.includes('reactive(');
    },
    hint: 'Enveloppe new HeavyLib() dans markRaw(). Vue ne créera pas de proxies réactifs pour les propriétés internes de cet objet.'
  },

  /* ── EXO 08 ── triggerRef ────────────────────────────── */
  {
    id: 'v11-08',
    title: 'triggerRef — Forcer la mise à jour d\'une shallowRef',
    description: 'Utilise <code>shallowRef</code> pour un objet. Mute une propriété interne, puis appelle <code>triggerRef</code> pour forcer Vue à se re-rendre.',
    starter: `<script setup>
import { shallowRef, triggerRef } from 'vue'

const state = shallowRef({ name: 'Alice', score: 0 })

function incrementScore() {
  // Mutation directe (shallowRef ne détecte pas ça automatiquement)
  state.value.score++
  // TODO : appelle triggerRef pour forcer le re-rendu
}
</script>

<template>
  <p>{{ state.name }} — Score: {{ state.score }}</p>
  <button @click="incrementScore">+ Score</button>
</template>`,
    solution: `<script setup>
import { shallowRef, triggerRef } from 'vue'

const state = shallowRef({ name: 'Alice', score: 0 })

function incrementScore() {
  state.value.score++
  triggerRef(state) // force le re-rendu
}
</script>

<template>
  <p>{{ state.name }} — Score: {{ state.score }}</p>
  <button @click="incrementScore">+ Score</button>
</template>`,
    validate(code) {
      return code.includes('shallowRef(') &&
             code.includes('triggerRef(');
    },
    hint: 'Après avoir muté state.value.score, appelle triggerRef(state). Sans ça, Vue ne sait pas que shallowRef a changé en profondeur.'
  },

  /* ── EXO 09 ── Grande liste optimisée ────────────────── */
  {
    id: 'v11-09',
    title: 'Grande liste optimisée — v-memo + :key stable',
    description: 'Optimise l\'affichage d\'une liste de 500 items en combinant <code>:key="item.id"</code> et <code>v-memo</code> pour ne re-rendre que les items sélectionnés.',
    starter: `<script setup>
import { ref, computed } from 'vue'

const items = ref(
  Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: 'Item #' + (i + 1) }))
)
const selectedId = ref(null)
const query = ref('')

const filtered = computed(() =>
  items.value.filter(i => i.name.toLowerCase().includes(query.value.toLowerCase()))
)
</script>

<template>
  <input v-model="query" placeholder="Rechercher..." />
  <p>{{ filtered.length }} résultats</p>
  <ul style="max-height:300px;overflow-y:auto">
    <!-- TODO : ajoute v-memo="[item.id === selectedId]" -->
    <li
      v-for="item in filtered"
      :key="item.id"
      @click="selectedId = item.id"
      :style="{ color: item.id === selectedId ? '#42b883' : '' }"
    >
      {{ item.name }} {{ item.id === selectedId ? '✓' : '' }}
    </li>
  </ul>
</template>`,
    solution: `<script setup>
import { ref, computed } from 'vue'

const items = ref(
  Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: 'Item #' + (i + 1) }))
)
const selectedId = ref(null)
const query = ref('')

const filtered = computed(() =>
  items.value.filter(i => i.name.toLowerCase().includes(query.value.toLowerCase()))
)
</script>

<template>
  <input v-model="query" placeholder="Rechercher..." />
  <p>{{ filtered.length }} résultats</p>
  <ul style="max-height:300px;overflow-y:auto">
    <li
      v-for="item in filtered"
      :key="item.id"
      v-memo="[item.id === selectedId]"
      @click="selectedId = item.id"
      :style="{ color: item.id === selectedId ? '#42b883' : '' }"
    >
      {{ item.name }} {{ item.id === selectedId ? '✓' : '' }}
    </li>
  </ul>
</template>`,
    validate(code) {
      return code.includes('v-memo') &&
             code.includes(':key="item.id"') &&
             code.includes('computed(');
    },
    hint: 'Combine :key="item.id" (clé stable) avec v-memo="[item.id === selectedId]" (mémoïsation). Le computed pour le filtre évite aussi les recalculs inutiles.'
  },

  /* ── EXO 10 ── Application complète optimisée ────────── */
  {
    id: 'v11-10',
    title: 'Application complète optimisée — Toutes les techniques',
    description: 'Crée une todo-list qui utilise : <code>:key</code> stable avec ID, <code>computed</code> pour le filtre, <code>v-memo</code> par item, et <code>v-once</code> pour le titre.',
    starter: `<script setup>
import { ref, computed } from 'vue'

let nextId = 1
const todos = ref([
  { id: nextId++, text: 'Apprendre v-memo', done: false },
  { id: nextId++, text: 'Utiliser computed', done: true },
  { id: nextId++, text: 'Maîtriser shallowRef', done: false }
])
const filter = ref('all') // 'all' | 'active' | 'done'
const newText = ref('')
const appTitle = 'Todo List Optimisée'

// TODO 1 : computed pour la liste filtrée
// TODO 2 : fonction add qui utilise nextId++

</script>

<template>
  <!-- TODO 3 : v-once sur le titre -->
  <h2>{{ appTitle }}</h2>

  <form @submit.prevent="/* TODO add() */">
    <input v-model="newText" placeholder="Nouvelle tâche..." />
    <button type="submit">+</button>
  </form>

  <div>
    <button @click="filter = 'all'">Toutes</button>
    <button @click="filter = 'active'">À faire</button>
    <button @click="filter = 'done'">Terminées</button>
  </div>

  <ul>
    <!-- TODO 4 : :key stable + v-memo sur chaque li -->
    <li v-for="todo in todos" :key="todo.id">
      <input type="checkbox" v-model="todo.done" />
      {{ todo.text }}
    </li>
  </ul>
</template>`,
    solution: `<script setup>
import { ref, computed } from 'vue'

let nextId = 1
const todos = ref([
  { id: nextId++, text: 'Apprendre v-memo', done: false },
  { id: nextId++, text: 'Utiliser computed', done: true },
  { id: nextId++, text: 'Maîtriser shallowRef', done: false }
])
const filter = ref('all')
const newText = ref('')
const appTitle = 'Todo List Optimisée'

const filtered = computed(() => {
  if (filter.value === 'active') return todos.value.filter(t => !t.done)
  if (filter.value === 'done')   return todos.value.filter(t => t.done)
  return todos.value
})

function add() {
  if (!newText.value.trim()) return
  todos.value.push({ id: nextId++, text: newText.value.trim(), done: false })
  newText.value = ''
}
</script>

<template>
  <h2 v-once>{{ appTitle }}</h2>

  <form @submit.prevent="add">
    <input v-model="newText" placeholder="Nouvelle tâche..." />
    <button type="submit">+</button>
  </form>

  <div>
    <button @click="filter = 'all'">Toutes ({{ todos.length }})</button>
    <button @click="filter = 'active'">À faire</button>
    <button @click="filter = 'done'">Terminées</button>
  </div>

  <ul>
    <li
      v-for="todo in filtered"
      :key="todo.id"
      v-memo="[todo.done, todo.text]"
    >
      <input type="checkbox" v-model="todo.done" />
      {{ todo.text }}
    </li>
  </ul>
</template>`,
    validate(code) {
      return code.includes('computed(') &&
             code.includes(':key="todo.id"') &&
             code.includes('v-memo') &&
             code.includes('v-once') &&
             code.includes('nextId++');
    },
    hint: 'Utilise : (1) computed pour filtered, (2) :key="todo.id" avec un ID auto-incrémenté, (3) v-memo="[todo.done, todo.text]" sur le <li>, (4) v-once sur le <h2>.'
  }
];
