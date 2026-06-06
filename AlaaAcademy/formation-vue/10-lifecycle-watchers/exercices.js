/* ═══════════════════════════════════════════════════════════
   Formation Vue 3 — V10 : Lifecycle & Watchers
   Exercices interactifs (évaluation côté client)
   ═══════════════════════════════════════════════════════════ */

'use strict';

window.EXO_V10 = [

  /* ── EXO 01 ── onMounted fetch ───────────────────────── */
  {
    id: 'v10-01',
    title: 'onMounted — Charger des données au montage',
    description: 'Écris un composant qui charge une liste d\'utilisateurs depuis <code>https://jsonplaceholder.typicode.com/users</code> dans <code>onMounted</code> et les affiche.',
    starter: `<script setup>
import { ref, onMounted } from 'vue'

const users = ref([])
const loading = ref(true)

// TODO : charger les users dans onMounted
// fetch('https://jsonplaceholder.typicode.com/users')

</script>

<template>
  <div>
    <p v-if="loading">Chargement...</p>
    <ul v-else>
      <li v-for="u in users" :key="u.id">{{ u.name }}</li>
    </ul>
  </div>
</template>`,
    solution: `<script setup>
import { ref, onMounted } from 'vue'

const users = ref([])
const loading = ref(true)

onMounted(async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  users.value = await res.json()
  loading.value = false
})
</script>

<template>
  <div>
    <p v-if="loading">Chargement...</p>
    <ul v-else>
      <li v-for="u in users" :key="u.id">{{ u.name }}</li>
    </ul>
  </div>
</template>`,
    validate(code) {
      return code.includes('onMounted') &&
             code.includes('fetch(') &&
             code.includes('users.value') &&
             code.includes('loading.value = false');
    },
    hint: 'Utilise onMounted(async () => { ... }) avec await fetch(). Pense à passer loading.value à false une fois les données chargées.'
  },

  /* ── EXO 02 ── onUnmounted cleanup ───────────────────── */
  {
    id: 'v10-02',
    title: 'onUnmounted — Arrêter un timer',
    description: 'Complète le composant horloge : démarre un <code>setInterval</code> dans <code>onMounted</code> et nettoie-le dans <code>onUnmounted</code>.',
    starter: `<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const time = ref(new Date().toLocaleTimeString())
let timer = null

// TODO : démarre setInterval dans onMounted
// TODO : nettoie avec clearInterval dans onUnmounted
</script>

<template>
  <p>Heure : {{ time }}</p>
</template>`,
    solution: `<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const time = ref(new Date().toLocaleTimeString())
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    time.value = new Date().toLocaleTimeString()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <p>Heure : {{ time }}</p>
</template>`,
    validate(code) {
      return code.includes('onMounted') &&
             code.includes('onUnmounted') &&
             code.includes('setInterval') &&
             code.includes('clearInterval');
    },
    hint: 'Stocke l\'ID du timer dans une variable (let timer = null). Utilise clearInterval(timer) dans onUnmounted.'
  },

  /* ── EXO 03 ── watch deep ────────────────────────────── */
  {
    id: 'v10-03',
    title: 'watch deep — Surveiller un objet imbriqué',
    description: 'Surveille un objet <code>user</code> avec <code>{ deep: true }</code>. Quand <code>user.address.city</code> change, affiche un message de confirmation.',
    starter: `<script setup>
import { reactive, watch } from 'vue'

const user = reactive({
  name: 'Alice',
  address: { city: 'Paris' }
})
const message = ref('')

// TODO : watch user avec deep: true
// afficher message quand user.address.city change
</script>

<template>
  <input v-model="user.address.city" placeholder="Ville" />
  <p>{{ message }}</p>
</template>`,
    solution: `<script setup>
import { reactive, ref, watch } from 'vue'

const user = reactive({
  name: 'Alice',
  address: { city: 'Paris' }
})
const message = ref('')

watch(user, (newUser) => {
  message.value = 'Ville mise à jour : ' + newUser.address.city
}, { deep: true })
</script>

<template>
  <input v-model="user.address.city" placeholder="Ville" />
  <p>{{ message }}</p>
</template>`,
    validate(code) {
      return code.includes('watch(') &&
             code.includes('deep: true') &&
             code.includes('reactive(');
    },
    hint: 'Passe { deep: true } en troisième argument de watch(). Pour un reactive(), Vue peut détecter automatiquement, mais c\'est une bonne pratique de le préciser.'
  },

  /* ── EXO 04 ── watch immediate ───────────────────────── */
  {
    id: 'v10-04',
    title: 'watch immediate — Exécuter au montage',
    description: 'Crée un watcher sur une ref <code>userId</code> avec <code>{ immediate: true }</code> pour déclencher un fetch dès le montage ET à chaque changement.',
    starter: `<script setup>
import { ref, watch } from 'vue'

const userId = ref(1)
const user = ref(null)

// TODO : watch userId avec immediate: true
// appelle fetchUser(userId.value) à chaque changement

function fetchUser(id) {
  // Simuler un fetch
  user.value = { id, name: 'Utilisateur #' + id }
}
</script>

<template>
  <input v-model.number="userId" type="number" min="1" max="10" />
  <p v-if="user">{{ user.name }}</p>
</template>`,
    solution: `<script setup>
import { ref, watch } from 'vue'

const userId = ref(1)
const user = ref(null)

watch(userId, (id) => {
  fetchUser(id)
}, { immediate: true })

function fetchUser(id) {
  user.value = { id, name: 'Utilisateur #' + id }
}
</script>

<template>
  <input v-model.number="userId" type="number" min="1" max="10" />
  <p v-if="user">{{ user.name }}</p>
</template>`,
    validate(code) {
      return code.includes('immediate: true') &&
             code.includes('watch(userId');
    },
    hint: 'Ajoute { immediate: true } comme troisième argument. Le callback sera appelé immédiatement avec la valeur courante de userId.'
  },

  /* ── EXO 05 ── watchEffect ───────────────────────────── */
  {
    id: 'v10-05',
    title: 'watchEffect — Tracking automatique',
    description: 'Utilise <code>watchEffect</code> pour afficher dans une div la valeur de <code>firstName</code> et <code>lastName</code> concaténées à chaque modification.',
    starter: `<script setup>
import { ref, watchEffect } from 'vue'

const firstName = ref('Alice')
const lastName  = ref('Martin')
const fullName  = ref('')

// TODO : utilise watchEffect pour mettre à jour fullName
// automatiquement quand firstName ou lastName change
</script>

<template>
  <input v-model="firstName" placeholder="Prénom" />
  <input v-model="lastName" placeholder="Nom" />
  <p>Nom complet : {{ fullName }}</p>
</template>`,
    solution: `<script setup>
import { ref, watchEffect } from 'vue'

const firstName = ref('Alice')
const lastName  = ref('Martin')
const fullName  = ref('')

watchEffect(() => {
  fullName.value = firstName.value + ' ' + lastName.value
})
</script>

<template>
  <input v-model="firstName" placeholder="Prénom" />
  <input v-model="lastName" placeholder="Nom" />
  <p>Nom complet : {{ fullName }}</p>
</template>`,
    validate(code) {
      return code.includes('watchEffect(') &&
             code.includes('firstName.value') &&
             code.includes('lastName.value');
    },
    hint: 'Dans watchEffect, lis firstName.value et lastName.value. Vue détecte automatiquement ces dépendances et relancera le callback quand elles changent.'
  },

  /* ── EXO 06 ── nextTick ──────────────────────────────── */
  {
    id: 'v10-06',
    title: 'nextTick — Focus après ajout dynamique',
    description: 'Quand l\'utilisateur clique sur "Ajouter input", affiche un champ texte et place le focus dessus automatiquement avec <code>nextTick</code>.',
    starter: `<script setup>
import { ref, nextTick } from 'vue'

const show = ref(false)
const inputEl = ref(null)

async function addInput() {
  show.value = true
  // TODO : utilise nextTick pour focus sur inputEl
}
</script>

<template>
  <button @click="addInput">Ajouter input</button>
  <input v-if="show" ref="inputEl" placeholder="Tapez ici..." />
</template>`,
    solution: `<script setup>
import { ref, nextTick } from 'vue'

const show = ref(false)
const inputEl = ref(null)

async function addInput() {
  show.value = true
  await nextTick()
  inputEl.value?.focus()
}
</script>

<template>
  <button @click="addInput">Ajouter input</button>
  <input v-if="show" ref="inputEl" placeholder="Tapez ici..." />
</template>`,
    validate(code) {
      return code.includes('nextTick') &&
             code.includes('await nextTick()') &&
             code.includes('focus()');
    },
    hint: 'Après show.value = true, appelle await nextTick() avant inputEl.value?.focus(). Sans nextTick, l\'input n\'est pas encore dans le DOM.'
  },

  /* ── EXO 07 ── watch plusieurs sources ───────────────── */
  {
    id: 'v10-07',
    title: 'watch plusieurs sources — Tableau [ref1, ref2]',
    description: 'Observe simultanément <code>prix</code> et <code>quantite</code> pour recalculer <code>total</code> quand l\'une ou l\'autre change.',
    starter: `<script setup>
import { ref, watch } from 'vue'

const prix     = ref(10)
const quantite = ref(2)
const total    = ref(0)

// TODO : watch [prix, quantite] pour recalculer total
</script>

<template>
  <input v-model.number="prix"     type="number" placeholder="Prix" />
  <input v-model.number="quantite" type="number" placeholder="Quantité" />
  <p>Total : {{ total }} €</p>
</template>`,
    solution: `<script setup>
import { ref, watch } from 'vue'

const prix     = ref(10)
const quantite = ref(2)
const total    = ref(0)

watch([prix, quantite], ([p, q]) => {
  total.value = p * q
}, { immediate: true })
</script>

<template>
  <input v-model.number="prix"     type="number" placeholder="Prix" />
  <input v-model.number="quantite" type="number" placeholder="Quantité" />
  <p>Total : {{ total }} €</p>
</template>`,
    validate(code) {
      return code.includes('watch([prix, quantite]') &&
             code.includes('total.value');
    },
    hint: 'Passe un tableau [prix, quantite] comme première source. Le callback reçoit ([newPrix, newQuantite], [oldPrix, oldQuantite]).'
  },

  /* ── EXO 08 ── KeepAlive état ────────────────────────── */
  {
    id: 'v10-08',
    title: 'KeepAlive — Conserver un compteur entre vues',
    description: 'Enveloppe une vue dynamique dans <code>&lt;KeepAlive&gt;</code> pour que le compteur interne ne soit pas remis à zéro lors du changement de tab.',
    starter: `<script setup>
import { ref } from 'vue'

// Composant inline avec compteur
const TabA = {
  template: '<div><button @click="n++">+</button> Count: {{ n }}</div>',
  setup() {
    const n = ref(0)
    return { n }
  }
}
const TabB = {
  template: '<div><em>Onglet B — pas de compteur</em></div>',
  setup() { return {} }
}

const current = ref('A')
</script>

<template>
  <button @click="current = 'A'">Onglet A</button>
  <button @click="current = 'B'">Onglet B</button>

  <!-- TODO : enveloppe dans KeepAlive -->
  <component :is="current === 'A' ? TabA : TabB" />
</template>`,
    solution: `<script setup>
import { ref } from 'vue'

const TabA = {
  name: 'TabA',
  template: '<div><button @click="n++">+</button> Count: {{ n }}</div>',
  setup() {
    const n = ref(0)
    return { n }
  }
}
const TabB = {
  name: 'TabB',
  template: '<div><em>Onglet B — pas de compteur</em></div>',
  setup() { return {} }
}

const current = ref('A')
</script>

<template>
  <button @click="current = 'A'">Onglet A</button>
  <button @click="current = 'B'">Onglet B</button>

  <KeepAlive>
    <component :is="current === 'A' ? TabA : TabB" />
  </KeepAlive>
</template>`,
    validate(code) {
      return code.includes('<KeepAlive>') &&
             code.includes('</KeepAlive>');
    },
    hint: 'Enveloppe <component :is="..."> dans <KeepAlive>...</KeepAlive>. Attention : le composant doit avoir un nom pour que include/exclude fonctionnent.'
  },

  /* ── EXO 09 ── Teleport modal ────────────────────────── */
  {
    id: 'v10-09',
    title: 'Teleport — Modal rendu dans body',
    description: 'Crée un bouton qui affiche un modal. Le contenu du modal doit être téléporté dans <code>body</code> via <code>&lt;Teleport to="body"&gt;</code>.',
    starter: `<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <div style="overflow:hidden; height:80px; border:1px solid #333; position:relative">
    <button @click="open = true">Ouvrir Modal</button>
    <p>Ce conteneur a overflow:hidden — sans Teleport, le modal serait coupé !</p>

    <!-- TODO : utilise Teleport to="body" pour le modal -->
    <div v-if="open" style="position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center">
      <div style="background:#1a1a2e;padding:2rem;border-radius:12px">
        <p>Je suis un modal !</p>
        <button @click="open = false">Fermer</button>
      </div>
    </div>
  </div>
</template>`,
    solution: `<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <div style="overflow:hidden; height:80px; border:1px solid #333; position:relative">
    <button @click="open = true">Ouvrir Modal</button>
    <p>Ce conteneur a overflow:hidden — sans Teleport, le modal serait coupé !</p>

    <Teleport to="body">
      <div v-if="open" style="position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center">
        <div style="background:#1a1a2e;padding:2rem;border-radius:12px">
          <p>Je suis un modal téléporté dans body !</p>
          <button @click="open = false">Fermer</button>
        </div>
      </div>
    </Teleport>
  </div>
</template>`,
    validate(code) {
      return code.includes('<Teleport') &&
             code.includes('to="body"') &&
             code.includes('</Teleport>');
    },
    hint: 'Enveloppe le div du modal dans <Teleport to="body">. Le contenu sera rendu directement dans document.body.'
  },

  /* ── EXO 10 ── Lifecycle complet ─────────────────────── */
  {
    id: 'v10-10',
    title: 'Lifecycle complet — Logger chaque hook',
    description: 'Implémente les 6 hooks de cycle de vie (onBeforeMount, onMounted, onBeforeUpdate, onUpdated, onBeforeUnmount, onUnmounted) et affiche leurs logs dans une liste.',
    starter: `<script setup>
import {
  ref,
  onBeforeMount, onMounted,
  onBeforeUpdate, onUpdated,
  onBeforeUnmount, onUnmounted
} from 'vue'

const count = ref(0)
const logs  = ref([])

function log(msg) {
  logs.value.push(new Date().toLocaleTimeString() + ' — ' + msg)
}

// TODO : implémenter les 6 hooks, chacun appelle log()
</script>

<template>
  <button @click="count++">count = {{ count }}</button>
  <ul>
    <li v-for="(l, i) in logs" :key="i" style="font-size:0.8rem;font-family:monospace">{{ l }}</li>
  </ul>
</template>`,
    solution: `<script setup>
import {
  ref,
  onBeforeMount, onMounted,
  onBeforeUpdate, onUpdated,
  onBeforeUnmount, onUnmounted
} from 'vue'

const count = ref(0)
const logs  = ref([])

function log(msg) {
  logs.value.push(new Date().toLocaleTimeString() + ' — ' + msg)
}

onBeforeMount(()  => log('onBeforeMount'))
onMounted(()      => log('onMounted'))
onBeforeUpdate(() => log('onBeforeUpdate'))
onUpdated(()      => log('onUpdated'))
onBeforeUnmount(()=> log('onBeforeUnmount'))
onUnmounted(()    => log('onUnmounted'))
</script>

<template>
  <button @click="count++">count = {{ count }}</button>
  <ul>
    <li v-for="(l, i) in logs" :key="i" style="font-size:0.8rem;font-family:monospace">{{ l }}</li>
  </ul>
</template>`,
    validate(code) {
      return code.includes('onBeforeMount') &&
             code.includes('onMounted') &&
             code.includes('onBeforeUpdate') &&
             code.includes('onUpdated') &&
             code.includes('onBeforeUnmount') &&
             code.includes('onUnmounted');
    },
    hint: 'Appelle chacun des 6 hooks avec () => log("nomDuHook"). Observe l\'ordre dans la liste quand tu cliques sur le bouton.'
  }
];
