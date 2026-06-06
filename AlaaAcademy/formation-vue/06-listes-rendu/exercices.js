/* ═══════════════════════════════════════════════════
   Formation Vue 3 — V06 Listes & Rendu Conditionnel — Exercices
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
    if (!code.includes('v-for')) return '❌ Utilisez v-for pour itérer sur le tableau.';
    if (!code.includes(':key') && !code.includes('v-bind:key')) return '❌ Ajoutez :key à chaque élément v-for.';
    const hasArr = code.includes('[') && (code.includes("'") || code.includes('"'));
    if (!hasArr && !code.includes('data()') && !code.includes('data:')) return '❌ Déclarez un tableau dans data().';
    return '✅ Bravo ! v-for sur tableau avec :key.';
  },
  2(code) {
    if (!code.includes('v-for')) return '❌ Utilisez v-for pour itérer sur l\'objet.';
    const hasObjIteration = code.includes('in objet') || code.includes('in user') || code.includes('in personne') || code.includes('in profil') || /v-for=.*in\s+\w+/.test(code);
    if (!hasObjIteration) return '❌ Itérez sur un objet avec v-for="(valeur, cle) in monObjet".';
    if (!code.includes('cle') && !code.includes('key') && !code.includes('prop') && !code.includes(',')) return '❌ Récupérez aussi la clé : v-for="(val, cle) in objet".';
    return '✅ Parfait ! v-for sur objet avec clé et valeur.';
  },
  3(code) {
    if (!code.includes(':key') && !code.includes('v-bind:key')) return '❌ Ajoutez :key à chaque item.';
    const hasId = code.includes('.id') || code.includes('id:') || code.includes('uuid') || code.includes('Date.now');
    if (!hasId) return '❌ Utilisez un identifiant stable (:key="item.id") plutôt que l\'index.';
    if (code.includes(':key="i"') || code.includes(':key="index"')) return '❌ Évitez :key="i" ou :key="index" pour les listes dynamiques — utilisez un ID stable.';
    return '✅ Excellent ! :key stable avec ID unique.';
  },
  4(code) {
    if (!code.includes('computed') && !code.includes('filter')) return '❌ Utilisez une computed property ou filter() pour filtrer la liste.';
    if (!code.includes('filter')) return '❌ Utilisez Array.filter() dans votre computed pour filtrer.';
    return '✅ Super ! Filtrage avec computed réactif.';
  },
  5(code) {
    if (!code.includes('sort') && !code.includes('computed')) return '❌ Utilisez Array.sort() dans une computed property.';
    if (!code.includes('sort')) return '❌ Utilisez [...tableau].sort() pour trier sans muter l\'original.';
    if (!code.includes('[...') && !code.includes('slice()') && !code.includes('.slice(0)') && !code.includes('concat()')) {
      return '⚠ Attention : copiez le tableau avant de trier pour éviter de muter l\'original (ex: [...this.items].sort(...)).';
    }
    return '✅ Parfait ! Tri avec computed sans mutation de l\'original.';
  },
  6(code) {
    if (!code.includes('push') && !code.includes('filter') && !code.includes('splice')) return '❌ Utilisez push() pour ajouter et filter() ou splice() pour supprimer.';
    const hasAdd = code.includes('push') || code.includes('unshift');
    const hasRemove = code.includes('filter') || code.includes('splice');
    if (!hasAdd) return '❌ Implémentez l\'ajout avec push().';
    if (!hasRemove) return '❌ Implémentez la suppression avec filter() ou splice().';
    return '✅ CRUD de base : ajouter et supprimer fonctionnent.';
  },
  7(code) {
    if (!code.includes('v-if') || !code.includes('v-for')) return '❌ Utilisez à la fois v-for et v-if dans cet exercice.';
    const hasTemplate = code.includes('<template') || code.includes('template>');
    if (!hasTemplate && code.split('v-for').length > 1 && code.split('v-if').length > 1) {
      // Vérifie si v-if est sur le même élément que v-for
      const lines = code.split('\n');
      for (const line of lines) {
        if (line.includes('v-for') && line.includes('v-if')) {
          return '⚠ Préférez utiliser <template v-for> et mettre v-if sur l\'élément enfant.';
        }
      }
    }
    return '✅ Excellent ! v-if dans v-for avec séparation propre.';
  },
  8(code) {
    if (!code.includes('v-model')) return '❌ Utilisez v-model pour lier l\'input de recherche.';
    if (!code.includes('computed')) return '❌ Utilisez une computed property pour le filtrage réactif.';
    if (!code.includes('includes') && !code.includes('filter')) return '❌ Filtrez la liste avec includes() ou filter() dans la computed.';
    return '✅ Super ! Recherche filtrée avec v-model + computed.';
  },
  9(code) {
    if (!code.includes('pageCourante') && !code.includes('page')) return '❌ Gérez la page courante avec une variable data (ex: pageCourante).';
    if (!code.includes('slice')) return '❌ Utilisez Array.slice() pour découper la liste par page.';
    if (!code.includes('computed')) return '❌ Calculez les items de la page courante dans une computed property.';
    return '✅ Parfait ! Pagination avec computed.';
  },
  10(code) {
    const hasSearch = code.includes('recherche') || code.includes('search') || code.includes('filtre');
    const hasSort   = code.includes('sort') || code.includes('tri');
    const hasPage   = code.includes('page') || code.includes('Page');
    if (!hasSearch) return '❌ Ajoutez la recherche par texte.';
    if (!hasSort)   return '❌ Ajoutez le tri par colonne.';
    if (!hasPage)   return '❌ Ajoutez la pagination.';
    if (!code.includes('computed')) return '❌ Enchaînez tout dans des computed (filtre → tri → pagination).';
    return '✅ Liste complète avec recherche + tri + pagination ! Excellente architecture.';
  }
};

const solutions = {
  1: `const app = Vue.createApp({
  data() {
    return {
      fruits: ['Pomme', 'Banane', 'Cerise', 'Mangue', 'Fraise']
    };
  },
  template: \`
    <div>
      <h3 style="color:#42b883;margin-bottom:0.75rem">Ma liste de fruits</h3>
      <ul style="list-style:none;padding:0">
        <li
          v-for="(fruit, index) in fruits"
          :key="index"
          style="padding:0.4rem 0.75rem;margin:0.3rem 0;background:rgba(66,184,131,0.08);border:1px solid rgba(66,184,131,0.2);border-radius:6px;display:flex;align-items:center;gap:0.5rem"
        >
          <span style="color:#8b949e;font-size:0.8rem">{{ index + 1 }}</span>
          <span>🍎 {{ fruit }}</span>
        </li>
      </ul>
      <p style="color:#8b949e;font-size:0.82rem;margin-top:0.5rem">{{ fruits.length }} fruits au total</p>
    </div>\`
});`,

  2: `const app = Vue.createApp({
  data() {
    return {
      profil: {
        nom: 'Alice Dupont',
        email: 'alice@example.fr',
        role: 'Développeur Vue',
        ville: 'Paris',
        experience: '3 ans'
      }
    };
  },
  template: \`
    <div style="max-width:320px">
      <h3 style="color:#42b883;margin-bottom:0.75rem">Profil utilisateur</h3>
      <div
        v-for="(valeur, cle, index) in profil"
        :key="cle"
        style="display:flex;justify-content:space-between;padding:0.5rem 0;border-bottom:1px solid rgba(255,255,255,0.06)"
      >
        <span style="color:#8b949e;font-size:0.85rem;text-transform:capitalize">{{ cle }}</span>
        <span style="color:#e6edf3;font-size:0.85rem;font-weight:500">{{ valeur }}</span>
      </div>
    </div>\`
});`,

  3: `const app = Vue.createApp({
  data() {
    return {
      taches: [
        { id: 1, texte: 'Apprendre Vue 3', priorite: 'haute' },
        { id: 2, texte: 'Maîtriser v-for', priorite: 'haute' },
        { id: 3, texte: 'Comprendre :key', priorite: 'moyenne' },
        { id: 4, texte: 'Faire les exercices', priorite: 'normale' }
      ],
      nouvelleTexte: ''
    };
  },
  methods: {
    ajouter() {
      if (!this.nouvelleTexte.trim()) return;
      this.taches.push({
        id: Date.now(),  // ID stable et unique
        texte: this.nouvelleTexte,
        priorite: 'normale'
      });
      this.nouvelleTexte = '';
    },
    supprimer(id) {
      this.taches = this.taches.filter(t => t.id !== id);
    }
  },
  template: \`
    <div style="max-width:360px">
      <div style="display:flex;gap:0.5rem;margin-bottom:1rem">
        <input
          v-model="nouvelleTexte"
          @keyup.enter="ajouter"
          placeholder="Nouvelle tâche..."
          style="flex:1;padding:0.5rem;border:1px solid rgba(255,255,255,0.15);background:#0d1117;color:#e6edf3;border-radius:6px"
        />
        <button @click="ajouter" style="padding:0.5rem 0.75rem;background:#42b883;color:#0a0e1a;border:none;border-radius:6px;cursor:pointer">+</button>
      </div>
      <!-- :key="tache.id" — clé stable, pas l'index ! -->
      <div v-for="tache in taches" :key="tache.id"
        style="display:flex;align-items:center;justify-content:space-between;padding:0.5rem 0.75rem;margin-bottom:0.3rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:6px"
      >
        <span style="font-size:0.88rem">{{ tache.texte }}</span>
        <button @click="supprimer(tache.id)" style="background:none;border:none;color:#f85149;cursor:pointer;padding:0.2rem 0.4rem">✕</button>
      </div>
    </div>\`
});`,

  4: `const app = Vue.createApp({
  data() {
    return {
      produits: [
        { id: 1, nom: 'Vue 3 Mastery', prix: 49, dispo: true },
        { id: 2, nom: 'React Advanced', prix: 59, dispo: false },
        { id: 3, nom: 'TypeScript Pro', prix: 39, dispo: true },
        { id: 4, nom: 'Node.js Guide', prix: 29, dispo: false },
        { id: 5, nom: 'Pinia & Router', prix: 35, dispo: true }
      ]
    };
  },
  computed: {
    produitsDisponibles() {
      return this.produits.filter(p => p.dispo);
    },
    produitsEpuises() {
      return this.produits.filter(p => !p.dispo);
    }
  },
  template: \`
    <div>
      <div style="margin-bottom:1rem">
        <h4 style="color:#3fb950;margin-bottom:0.5rem">✅ Disponibles ({{ produitsDisponibles.length }})</h4>
        <div v-for="p in produitsDisponibles" :key="p.id"
          style="padding:0.4rem 0.75rem;margin:0.25rem 0;background:rgba(63,185,80,0.06);border:1px solid rgba(63,185,80,0.2);border-radius:6px;font-size:0.88rem;display:flex;justify-content:space-between"
        >
          <span>{{ p.nom }}</span>
          <span style="color:#42b883">{{ p.prix }}€</span>
        </div>
      </div>
      <div>
        <h4 style="color:#f85149;margin-bottom:0.5rem">❌ Épuisés ({{ produitsEpuises.length }})</h4>
        <div v-for="p in produitsEpuises" :key="p.id"
          style="padding:0.4rem 0.75rem;margin:0.25rem 0;background:rgba(248,81,73,0.06);border:1px solid rgba(248,81,73,0.2);border-radius:6px;font-size:0.88rem;display:flex;justify-content:space-between;opacity:0.7"
        >
          <span>{{ p.nom }}</span>
          <span style="text-decoration:line-through;color:#8b949e">{{ p.prix }}€</span>
        </div>
      </div>
    </div>\`
});`,

  5: `const app = Vue.createApp({
  data() {
    return {
      etudiants: [
        { id: 1, nom: 'Alice Martin', note: 18 },
        { id: 2, nom: 'Bob Dupont', note: 12 },
        { id: 3, nom: 'Charlie Wang', note: 15 },
        { id: 4, nom: 'Diana Morel', note: 9 },
        { id: 5, nom: 'Evan Bernard', note: 20 }
      ],
      triPar: 'note',
      ordre: 'desc'
    };
  },
  computed: {
    etudiantsTries() {
      // Copier avec [...] pour ne pas muter l'original
      return [...this.etudiants].sort((a, b) => {
        const va = a[this.triPar];
        const vb = b[this.triPar];
        const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
        return this.ordre === 'asc' ? cmp : -cmp;
      });
    }
  },
  methods: {
    changerTri(champ) {
      if (this.triPar === champ) {
        this.ordre = this.ordre === 'asc' ? 'desc' : 'asc';
      } else {
        this.triPar = champ;
        this.ordre = 'asc';
      }
    }
  },
  template: \`
    <div>
      <div style="display:flex;gap:0.5rem;margin-bottom:0.75rem">
        <button @click="changerTri('nom')" style="padding:0.3rem 0.7rem;border:1px solid rgba(66,184,131,0.3);background:transparent;color:#42b883;border-radius:6px;cursor:pointer;font-size:0.82rem">
          Nom {{ triPar==='nom' ? (ordre==='asc' ? '↑' : '↓') : '' }}
        </button>
        <button @click="changerTri('note')" style="padding:0.3rem 0.7rem;border:1px solid rgba(66,184,131,0.3);background:transparent;color:#42b883;border-radius:6px;cursor:pointer;font-size:0.82rem">
          Note {{ triPar==='note' ? (ordre==='asc' ? '↑' : '↓') : '' }}
        </button>
      </div>
      <div v-for="(e, i) in etudiantsTries" :key="e.id"
        style="display:flex;align-items:center;justify-content:space-between;padding:0.45rem 0.75rem;margin:0.25rem 0;background:rgba(255,255,255,0.03);border-radius:6px;font-size:0.88rem"
      >
        <div style="display:flex;align-items:center;gap:0.5rem">
          <span style="color:#8b949e;width:1.2rem">{{ i+1 }}</span>
          <span>{{ e.nom }}</span>
        </div>
        <span :style="{ color: e.note >= 15 ? '#3fb950' : e.note >= 10 ? '#f0c419' : '#f85149', fontWeight: 700 }">
          {{ e.note }}/20
        </span>
      </div>
    </div>\`
});`,

  6: `const app = Vue.createApp({
  data() {
    return {
      items: [
        { id: 1, texte: 'Comprendre v-for' },
        { id: 2, texte: 'Maîtriser :key' },
        { id: 3, texte: 'CRUD réactif' }
      ],
      nouveauTexte: ''
    };
  },
  methods: {
    ajouter() {
      if (!this.nouveauTexte.trim()) return;
      this.items.push({ id: Date.now(), texte: this.nouveauTexte.trim() });
      this.nouveauTexte = '';
    },
    supprimer(id) {
      this.items = this.items.filter(i => i.id !== id);
    }
  },
  template: \`
    <div style="max-width:380px">
      <div style="display:flex;gap:0.5rem;margin-bottom:0.75rem">
        <input
          v-model="nouveauTexte"
          @keyup.enter="ajouter"
          placeholder="Nouvel item..."
          style="flex:1;padding:0.5rem;border:1px solid rgba(255,255,255,0.12);background:#0d1117;color:#e6edf3;border-radius:6px;font-size:0.88rem"
        />
        <button @click="ajouter"
          style="padding:0.5rem 1rem;background:#42b883;color:#0a0e1a;border:none;border-radius:6px;cursor:pointer;font-weight:600">
          + Ajouter
        </button>
      </div>
      <div
        v-for="item in items"
        :key="item.id"
        style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;margin-bottom:0.35rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:8px"
      >
        <span style="font-size:0.88rem">{{ item.texte }}</span>
        <button
          @click="supprimer(item.id)"
          style="background:none;border:none;color:#f85149;cursor:pointer;font-size:1rem;padding:0.1rem 0.4rem;border-radius:4px;transition:background 0.2s"
          @mouseenter="$event.target.style.background='rgba(248,81,73,0.1)'"
          @mouseleave="$event.target.style.background='none'"
        >✕</button>
      </div>
      <p style="color:#8b949e;font-size:0.78rem;margin-top:0.5rem">{{ items.length }} item(s)</p>
    </div>\`
});`,

  7: `const app = Vue.createApp({
  data() {
    return {
      notifications: [
        { id: 1, type: 'info', message: 'Nouveau module disponible', lu: false },
        { id: 2, type: 'succes', message: 'Exercice complété !', lu: false },
        { id: 3, type: 'avertissement', message: 'Session expire bientôt', lu: false },
        { id: 4, type: 'erreur', message: 'Connexion perdue', lu: false },
        { id: 5, type: 'info', message: 'Mise à jour disponible', lu: true }
      ]
    };
  },
  methods: {
    marquerLu(id) {
      const n = this.notifications.find(n => n.id === id);
      if (n) n.lu = true;
    }
  },
  template: \`
    <div style="max-width:400px">
      <template v-for="notif in notifications" :key="notif.id">
        <!-- v-if sur l'enfant, pas sur le même élément que v-for -->
        <div
          v-if="!notif.lu"
          :style="{
            padding: '0.6rem 0.8rem',
            marginBottom: '0.4rem',
            borderRadius: '8px',
            fontSize: '0.86rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: notif.type === 'erreur' ? 'rgba(248,81,73,0.08)' : notif.type === 'succes' ? 'rgba(63,185,80,0.08)' : notif.type === 'avertissement' ? 'rgba(240,196,25,0.08)' : 'rgba(121,192,255,0.08)',
            border: '1px solid ' + (notif.type === 'erreur' ? 'rgba(248,81,73,0.2)' : notif.type === 'succes' ? 'rgba(63,185,80,0.2)' : notif.type === 'avertissement' ? 'rgba(240,196,25,0.2)' : 'rgba(121,192,255,0.2)')
          }"
        >
          <span>{{ notif.message }}</span>
          <button @click="marquerLu(notif.id)" style="background:none;border:none;color:#8b949e;cursor:pointer;font-size:0.8rem">✓ Lu</button>
        </div>
      </template>
      <p style="color:#8b949e;font-size:0.82rem;margin-top:0.5rem">
        {{ notifications.filter(n => !n.lu).length }} non lues
      </p>
    </div>\`
});`,

  8: `const app = Vue.createApp({
  data() {
    return {
      recherche: '',
      pays: [
        { id: 1, nom: 'France', capital: 'Paris', pop: 68 },
        { id: 2, nom: 'Allemagne', capital: 'Berlin', pop: 84 },
        { id: 3, nom: 'Espagne', capital: 'Madrid', pop: 47 },
        { id: 4, nom: 'Italie', capital: 'Rome', pop: 60 },
        { id: 5, nom: 'Portugal', capital: 'Lisbonne', pop: 10 },
        { id: 6, nom: 'Belgique', capital: 'Bruxelles', pop: 11 }
      ]
    };
  },
  computed: {
    paysFiltres() {
      const q = this.recherche.toLowerCase().trim();
      if (!q) return this.pays;
      return this.pays.filter(p =>
        p.nom.toLowerCase().includes(q) ||
        p.capital.toLowerCase().includes(q)
      );
    }
  },
  template: \`
    <div style="max-width:400px">
      <input
        v-model="recherche"
        placeholder="🔍 Rechercher un pays ou capitale..."
        style="width:100%;padding:0.6rem;border:1px solid rgba(66,184,131,0.3);background:#0d1117;color:#e6edf3;border-radius:8px;box-sizing:border-box;font-size:0.88rem;margin-bottom:0.75rem"
      />
      <p style="color:#8b949e;font-size:0.78rem;margin-bottom:0.5rem">
        {{ paysFiltres.length }} / {{ pays.length }} pays
      </p>
      <div
        v-for="pays in paysFiltres"
        :key="pays.id"
        style="display:flex;justify-content:space-between;align-items:center;padding:0.55rem 0.75rem;margin-bottom:0.3rem;background:rgba(255,255,255,0.03);border-radius:8px;font-size:0.87rem"
      >
        <div>
          <span style="font-weight:600">{{ pays.nom }}</span>
          <span style="color:#8b949e;margin-left:0.5rem;font-size:0.8rem">{{ pays.capital }}</span>
        </div>
        <span style="color:#42b883;font-size:0.8rem">{{ pays.pop }}M hab.</span>
      </div>
      <p v-if="paysFiltres.length === 0" style="color:#8b949e;text-align:center;padding:1rem;font-size:0.88rem">
        Aucun résultat pour "{{ recherche }}"
      </p>
    </div>\`
});`,

  9: `const app = Vue.createApp({
  data() {
    return {
      items: Array.from({ length: 23 }, (_, i) => ({ id: i+1, texte: 'Item ' + (i+1) })),
      pageCourante: 1,
      itemsParPage: 5
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.items.length / this.itemsParPage);
    },
    itemsPage() {
      const debut = (this.pageCourante - 1) * this.itemsParPage;
      return this.items.slice(debut, debut + this.itemsParPage);
    },
    pages() {
      return Array.from({ length: this.totalPages }, (_, i) => i + 1);
    }
  },
  methods: {
    allerPage(n) {
      if (n >= 1 && n <= this.totalPages) {
        this.pageCourante = n;
      }
    }
  },
  template: \`
    <div style="max-width:320px">
      <div style="margin-bottom:0.75rem">
        <div
          v-for="item in itemsPage"
          :key="item.id"
          style="padding:0.45rem 0.75rem;margin-bottom:0.3rem;background:rgba(255,255,255,0.03);border-radius:6px;font-size:0.87rem;display:flex;align-items:center;gap:0.5rem"
        >
          <span style="color:#42b883;font-size:0.75rem;font-weight:600">{{ item.id }}</span>
          {{ item.texte }}
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap">
        <button @click="allerPage(pageCourante-1)" :disabled="pageCourante===1"
          style="padding:0.3rem 0.6rem;border:1px solid rgba(255,255,255,0.12);background:transparent;color:#8b949e;border-radius:6px;cursor:pointer;font-size:0.8rem;disabled:opacity(0.4)">
          ←
        </button>
        <button
          v-for="p in pages" :key="p"
          @click="allerPage(p)"
          :style="{ padding:'0.3rem 0.6rem', border:'1px solid', borderColor: p===pageCourante ? '#42b883' : 'rgba(255,255,255,0.12)', background: p===pageCourante ? 'rgba(66,184,131,0.15)' : 'transparent', color: p===pageCourante ? '#42b883' : '#8b949e', borderRadius:'6px', cursor:'pointer', fontSize:'0.8rem' }"
        >{{ p }}</button>
        <button @click="allerPage(pageCourante+1)" :disabled="pageCourante===totalPages"
          style="padding:0.3rem 0.6rem;border:1px solid rgba(255,255,255,0.12);background:transparent;color:#8b949e;border-radius:6px;cursor:pointer;font-size:0.8rem">
          →
        </button>
      </div>
      <p style="color:#8b949e;font-size:0.75rem;margin-top:0.5rem">
        Page {{ pageCourante }} / {{ totalPages }} — {{ items.length }} items
      </p>
    </div>\`
});`,

  10: `const app = Vue.createApp({
  data() {
    return {
      contacts: [
        { id: 1, nom: 'Alice Martin', email: 'alice@test.fr', dept: 'Dev', date: '2024-01-10' },
        { id: 2, nom: 'Bob Dupont', email: 'bob@test.fr', dept: 'Design', date: '2024-02-15' },
        { id: 3, nom: 'Claire Wang', email: 'claire@test.fr', dept: 'Dev', date: '2024-01-20' },
        { id: 4, nom: 'David Morel', email: 'david@test.fr', dept: 'Marketing', date: '2024-03-05' },
        { id: 5, nom: 'Eva Bernard', email: 'eva@test.fr', dept: 'Dev', date: '2024-02-28' },
        { id: 6, nom: 'Frank Dubois', email: 'frank@test.fr', dept: 'Design', date: '2024-01-30' },
        { id: 7, nom: 'Grace Liu', email: 'grace@test.fr', dept: 'Marketing', date: '2024-03-12' }
      ],
      recherche: '',
      triChamp: 'nom',
      triOrdre: 'asc',
      pageCourante: 1,
      parPage: 3
    };
  },
  computed: {
    // Étape 1 : filtre
    filtres() {
      const q = this.recherche.toLowerCase().trim();
      if (!q) return this.contacts;
      return this.contacts.filter(c =>
        c.nom.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.dept.toLowerCase().includes(q)
      );
    },
    // Étape 2 : tri
    tries() {
      return [...this.filtres].sort((a, b) => {
        const va = a[this.triChamp], vb = b[this.triChamp];
        const cmp = String(va).localeCompare(String(vb));
        return this.triOrdre === 'asc' ? cmp : -cmp;
      });
    },
    // Étape 3 : pagination
    totalPages() {
      return Math.max(1, Math.ceil(this.tries.length / this.parPage));
    },
    pageItems() {
      const d = (this.pageCourante - 1) * this.parPage;
      return this.tries.slice(d, d + this.parPage);
    }
  },
  watch: {
    recherche() { this.pageCourante = 1; }
  },
  methods: {
    tri(champ) {
      if (this.triChamp === champ) {
        this.triOrdre = this.triOrdre === 'asc' ? 'desc' : 'asc';
      } else {
        this.triChamp = champ;
        this.triOrdre = 'asc';
      }
      this.pageCourante = 1;
    }
  },
  template: \`
    <div style="max-width:500px">
      <input v-model="recherche" placeholder="🔍 Rechercher..."
        style="width:100%;padding:0.5rem;border:1px solid rgba(66,184,131,0.3);background:#0d1117;color:#e6edf3;border-radius:6px;box-sizing:border-box;margin-bottom:0.75rem;font-size:0.87rem" />
      <div style="display:flex;gap:0.4rem;margin-bottom:0.75rem;flex-wrap:wrap">
        <button v-for="col in ['nom','email','dept','date']" :key="col"
          @click="tri(col)"
          :style="{ padding:'0.3rem 0.7rem', border:'1px solid', borderColor: triChamp===col?'#42b883':'rgba(255,255,255,0.12)', background: triChamp===col?'rgba(66,184,131,0.12)':'transparent', color: triChamp===col?'#42b883':'#8b949e', borderRadius:'6px', cursor:'pointer', fontSize:'0.78rem', textTransform:'capitalize' }">
          {{ col }} {{ triChamp===col?(triOrdre==='asc'?'↑':'↓'):'' }}
        </button>
      </div>
      <div v-for="c in pageItems" :key="c.id"
        style="padding:0.6rem 0.8rem;margin-bottom:0.35rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:8px;font-size:0.84rem"
      >
        <div style="display:flex;justify-content:space-between">
          <strong>{{ c.nom }}</strong>
          <span style="background:rgba(66,184,131,0.1);color:#42b883;padding:1px 8px;border-radius:20px;font-size:0.75rem">{{ c.dept }}</span>
        </div>
        <div style="color:#8b949e;margin-top:0.2rem">{{ c.email }}</div>
      </div>
      <div v-if="tries.length === 0" style="text-align:center;color:#8b949e;padding:1.5rem;font-size:0.88rem">Aucun résultat</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.75rem;font-size:0.82rem">
        <span style="color:#8b949e">{{ filtres.length }} / {{ contacts.length }} contacts · Page {{ pageCourante }}/{{ totalPages }}</span>
        <div style="display:flex;gap:0.3rem">
          <button @click="pageCourante > 1 && pageCourante--" :disabled="pageCourante===1"
            style="padding:0.25rem 0.6rem;border:1px solid rgba(255,255,255,0.12);background:transparent;color:#8b949e;border-radius:6px;cursor:pointer">←</button>
          <button @click="pageCourante < totalPages && pageCourante++" :disabled="pageCourante===totalPages"
            style="padding:0.25rem 0.6rem;border:1px solid rgba(255,255,255,0.12);background:transparent;color:#8b949e;border-radius:6px;cursor:pointer">→</button>
        </div>
      </div>
    </div>\`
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
  a.download = 'v06-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
