/* ═══════════════════════════════════════════════════
   Formation Vue 3 — V05 Événements & Formulaires — Exercices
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
    if (!code.includes('@click') && !code.includes('v-on:click')) return '❌ Utilisez @click pour écouter le clic.';
    if (!code.includes('compteur') && !code.includes('count')) return '❌ Créez un compteur (ex: data: { compteur: 0 }).';
    if (!code.includes('++') && !code.includes('+= 1') && !code.includes('+ 1')) return '❌ Incrémentez le compteur à chaque clic.';
    return '✅ Bravo ! Compteur avec @click fonctionnel.';
  },
  2(code) {
    if (!code.includes('@submit') && !code.includes('v-on:submit')) return '❌ Écoutez l\'événement submit du formulaire.';
    if (!code.includes('.prevent')) return '❌ Ajoutez le modificateur .prevent pour empêcher le rechargement (@submit.prevent).';
    return '✅ Parfait ! @submit.prevent empêche le rechargement de page.';
  },
  3(code) {
    if (!code.includes('@keyup') && !code.includes('v-on:keyup')) return '❌ Utilisez @keyup pour écouter le clavier.';
    if (!code.includes('.enter')) return '❌ Ajoutez le modificateur .enter pour réagir à la touche Entrée.';
    return '✅ Super ! @keyup.enter fonctionne correctement.';
  },
  4(code) {
    if (!code.includes('.stop') && !code.includes('.prevent')) return '❌ Utilisez .stop ou .prevent pour contrôler la propagation.';
    const hasBoth = code.includes('.stop') || code.includes('.prevent');
    if (!hasBoth) return '❌ Démontrez l\'utilisation d\'au moins un modificateur (.stop, .prevent).';
    return '✅ Excellent ! Modificateurs de propagation utilisés.';
  },
  5(code) {
    if (!code.includes('v-model')) return '❌ Utilisez v-model pour lier l\'input à une donnée.';
    if (!code.includes('data()') && !code.includes('data:')) return '❌ Déclarez la variable dans data().';
    return '✅ Bravo ! v-model sur input texte.';
  },
  6(code) {
    const types = ['textarea', 'select', 'checkbox', 'radio'].filter(t => code.includes(t));
    if (types.length < 2) return '❌ Utilisez v-model sur au moins 2 types différents (textarea, select, checkbox, radio).';
    if (!code.includes('v-model')) return '❌ Utilisez v-model sur chaque champ.';
    return '✅ Parfait ! v-model sur plusieurs types de champs.';
  },
  7(code) {
    if (!code.includes('v-if') && !code.includes('v-show')) return '❌ Affichez un message d\'erreur avec v-if ou v-show.';
    if (!code.includes('.trim') && !code.includes('trim()') && !code.includes('required') && !code.includes("!= ''") && !code.includes('!== \'\'') && !code.includes('length')) {
      return '❌ Validez que le champ n\'est pas vide.';
    }
    return '✅ Super ! Validation champ requis avec message d\'erreur.';
  },
  8(code) {
    const hasRegex = code.includes('regex') || code.includes('test(') || code.includes('RegExp') || /\/[^/]+\//.test(code);
    if (!hasRegex) return '❌ Utilisez une regex pour valider le format email (ex: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/).';
    if (!code.includes('email')) return '❌ Appliquez la validation au champ email.';
    return '✅ Excellent ! Validation email par regex.';
  },
  9(code) {
    const fields = ['nom', 'email', 'message'].filter(f => code.includes(f));
    if (fields.length < 3) return '❌ Le formulaire doit avoir au moins 3 champs : nom, email, message.';
    if (!code.includes('v-model')) return '❌ Liez chaque champ avec v-model.';
    return '✅ Bravo ! Formulaire multi-champs correctement implémenté.';
  },
  10(code) {
    if (!code.includes('@submit.prevent') && !code.includes('submit.prevent')) return '❌ Utilisez @submit.prevent pour le formulaire.';
    if (!code.includes('succes') && !code.includes('success') && !code.includes('confirm')) return '❌ Affichez un feedback de succès après soumission.';
    if (!code.includes('erreur') && !code.includes('error') && !code.includes('invalid')) return '❌ Gérez aussi les cas d\'erreur.';
    return '✅ Formulaire complet avec gestion succès/erreur !';
  }
};

const solutions = {
  1: `const app = Vue.createApp({
  data() {
    return { compteur: 0 };
  },
  template: \`
    <div style="text-align:center;padding:2rem">
      <p style="font-size:3rem;font-weight:800;color:#42b883">{{ compteur }}</p>
      <div style="display:flex;gap:0.5rem;justify-content:center">
        <button @click="compteur--" style="padding:0.5rem 1rem;border:1px solid #f85149;color:#f85149;background:transparent;border-radius:6px;cursor:pointer;font-size:1.2rem">−</button>
        <button @click="compteur = 0" style="padding:0.5rem 1rem;border:1px solid #8b949e;color:#8b949e;background:transparent;border-radius:6px;cursor:pointer">Reset</button>
        <button @click="compteur++" style="padding:0.5rem 1rem;background:#42b883;color:#0a0e1a;border:none;border-radius:6px;cursor:pointer;font-size:1.2rem">+</button>
      </div>
    </div>\`
});
app.mount('#app');`,

  2: `const app = Vue.createApp({
  data() {
    return { nom: '', soumis: false };
  },
  methods: {
    soumettre() {
      // @submit.prevent a déjà empêché le rechargement
      console.log('Formulaire soumis, pas de rechargement !');
      this.soumis = true;
    }
  },
  template: \`
    <div>
      <form @submit.prevent="soumettre" style="display:flex;flex-direction:column;gap:0.75rem;max-width:300px">
        <input v-model="nom" placeholder="Votre nom" style="padding:0.5rem;border:1px solid rgba(255,255,255,0.15);background:#0d1117;color:#e6edf3;border-radius:6px" />
        <button type="submit" style="padding:0.5rem;background:#42b883;color:#0a0e1a;border:none;border-radius:6px;cursor:pointer;font-weight:600">Soumettre</button>
      </form>
      <p v-if="soumis" style="color:#42b883;margin-top:0.5rem">✅ Soumis sans rechargement ! Bonjour {{ nom }}</p>
    </div>\`
});`,

  3: `const app = Vue.createApp({
  data() {
    return { texte: '', messages: [] };
  },
  methods: {
    confirmer() {
      if (this.texte.trim()) {
        this.messages.push(this.texte);
        this.texte = '';
      }
    }
  },
  template: \`
    <div style="max-width:400px">
      <div style="display:flex;gap:0.5rem">
        <input
          v-model="texte"
          @keyup.enter="confirmer"
          placeholder="Tapez et appuyez sur Entrée..."
          style="flex:1;padding:0.5rem;border:1px solid rgba(255,255,255,0.15);background:#0d1117;color:#e6edf3;border-radius:6px"
        />
        <button @click="confirmer" style="padding:0.5rem 0.75rem;background:#42b883;color:#0a0e1a;border:none;border-radius:6px;cursor:pointer">↵</button>
      </div>
      <ul style="margin-top:0.75rem;padding-left:1.2rem">
        <li v-for="(m, i) in messages" :key="i" style="color:#e6edf3;margin:0.3rem 0">{{ m }}</li>
      </ul>
    </div>\`
});`,

  4: `const app = Vue.createApp({
  data() {
    return { clicsDiv: 0, clicsBtn: 0 };
  },
  template: \`
    <div>
      <div
        @click="clicsDiv++"
        style="padding:1.5rem;border:2px dashed rgba(66,184,131,0.3);border-radius:8px;cursor:pointer;margin-bottom:0.5rem"
      >
        Div parent cliqué {{ clicsDiv }}x
        <div style="margin-top:0.75rem">
          <!-- .stop empêche la propagation vers le div parent -->
          <button
            @click.stop="clicsBtn++"
            style="padding:0.4rem 0.8rem;background:#42b883;color:#0a0e1a;border:none;border-radius:6px;cursor:pointer"
          >
            Bouton avec .stop — cliqué {{ clicsBtn }}x
          </button>
        </div>
      </div>
      <p style="color:#8b949e;font-size:0.85rem">Le clic sur le bouton n'incrémente pas le compteur du div parent.</p>
    </div>\`
});`,

  5: `const app = Vue.createApp({
  data() {
    return { texte: '' };
  },
  template: \`
    <div style="max-width:400px">
      <label style="display:block;margin-bottom:0.5rem;color:#8b949e">Nom d'utilisateur</label>
      <input
        v-model="texte"
        placeholder="Tapez quelque chose..."
        style="width:100%;padding:0.5rem;border:1px solid rgba(255,255,255,0.15);background:#0d1117;color:#e6edf3;border-radius:6px;box-sizing:border-box"
      />
      <p style="margin-top:0.5rem;color:#42b883">
        Valeur liée : <strong>{{ texte || '(vide)' }}</strong>
      </p>
      <p style="color:#8b949e;font-size:0.82rem">Longueur : {{ texte.length }} caractères</p>
    </div>\`
});`,

  6: `const app = Vue.createApp({
  data() {
    return {
      texte: '',
      langages: [],
      niveau: 'debutant',
      newsletter: false,
      ville: ''
    };
  },
  template: \`
    <div style="max-width:400px;display:flex;flex-direction:column;gap:1rem">
      <div>
        <label style="color:#8b949e;font-size:0.85rem">Textarea</label>
        <textarea v-model="texte" rows="3" placeholder="Message..." style="width:100%;padding:0.5rem;border:1px solid rgba(255,255,255,0.1);background:#0d1117;color:#e6edf3;border-radius:6px;resize:vertical;box-sizing:border-box"></textarea>
      </div>
      <div>
        <label style="color:#8b949e;font-size:0.85rem">Checkboxes (tableau)</label><br>
        <label style="margin-right:1rem"><input type="checkbox" v-model="langages" value="js"> JS</label>
        <label style="margin-right:1rem"><input type="checkbox" v-model="langages" value="vue"> Vue</label>
        <label><input type="checkbox" v-model="langages" value="ts"> TS</label>
        <div style="color:#42b883;font-size:0.82rem">Sélectionnés : {{ langages.join(', ') || 'aucun' }}</div>
      </div>
      <div>
        <label style="color:#8b949e;font-size:0.85rem">Radio</label><br>
        <label style="margin-right:1rem"><input type="radio" v-model="niveau" value="debutant"> Débutant</label>
        <label style="margin-right:1rem"><input type="radio" v-model="niveau" value="intermediaire"> Intermédiaire</label>
        <label><input type="radio" v-model="niveau" value="avance"> Avancé</label>
        <div style="color:#42b883;font-size:0.82rem">Niveau : {{ niveau }}</div>
      </div>
      <div>
        <label style="color:#8b949e;font-size:0.85rem">Select</label>
        <select v-model="ville" style="padding:0.4rem;border:1px solid rgba(255,255,255,0.1);background:#0d1117;color:#e6edf3;border-radius:6px;display:block">
          <option value="">Choisir...</option>
          <option value="paris">Paris</option>
          <option value="lyon">Lyon</option>
          <option value="marseille">Marseille</option>
        </select>
        <div style="color:#42b883;font-size:0.82rem">Ville : {{ ville || '—' }}</div>
      </div>
    </div>\`
});`,

  7: `const app = Vue.createApp({
  data() {
    return { nom: '', touche: false };
  },
  computed: {
    erreur() {
      if (!this.nom.trim()) return 'Le nom est requis.';
      if (this.nom.trim().length < 2) return 'Minimum 2 caractères.';
      return null;
    }
  },
  template: \`
    <div style="max-width:300px">
      <label style="display:block;margin-bottom:0.3rem;color:#8b949e;font-size:0.85rem">Nom *</label>
      <input
        v-model="nom"
        @blur="touche = true"
        placeholder="Votre nom..."
        :style="{
          padding: '0.5rem',
          border: '1px solid ' + (touche && erreur ? '#f85149' : 'rgba(255,255,255,0.15)'),
          background: '#0d1117', color: '#e6edf3', borderRadius: '6px', width: '100%', boxSizing: 'border-box'
        }"
      />
      <p v-if="touche && erreur" style="color:#f85149;font-size:0.8rem;margin-top:0.3rem">⚠ {{ erreur }}</p>
      <p v-else-if="nom.trim().length >= 2" style="color:#3fb950;font-size:0.8rem;margin-top:0.3rem">✓ Nom valide</p>
    </div>\`
});`,

  8: `const app = Vue.createApp({
  data() {
    return { email: '', touche: false };
  },
  computed: {
    erreurEmail() {
      if (!this.email) return 'L\'email est requis.';
      const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if (!re.test(this.email)) return 'Format email invalide (ex: nom@domaine.fr)';
      return null;
    }
  },
  template: \`
    <div style="max-width:320px">
      <label style="display:block;margin-bottom:0.3rem;color:#8b949e;font-size:0.85rem">Email *</label>
      <input
        v-model.trim="email"
        @blur="touche = true"
        type="email"
        placeholder="vous@exemple.fr"
        :style="{
          padding:'0.5rem', width:'100%', boxSizing:'border-box',
          border:'1px solid ' + (touche && erreurEmail ? '#f85149' : 'rgba(255,255,255,0.15)'),
          background:'#0d1117', color:'#e6edf3', borderRadius:'6px'
        }"
      />
      <p v-if="touche && erreurEmail" style="color:#f85149;font-size:0.8rem;margin-top:0.3rem">{{ erreurEmail }}</p>
      <p v-else-if="email && !erreurEmail" style="color:#3fb950;font-size:0.8rem;margin-top:0.3rem">✓ Email valide !</p>
    </div>\`
});`,

  9: `const app = Vue.createApp({
  data() {
    return {
      form: { nom: '', email: '', message: '' },
      touche: {},
      soumis: false
    };
  },
  computed: {
    erreurs() {
      const e = {};
      if (!this.form.nom.trim()) e.nom = 'Nom requis';
      const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if (!this.form.email || !re.test(this.form.email)) e.email = 'Email invalide';
      if (this.form.message.length < 10) e.message = 'Message trop court (min 10 caractères)';
      return e;
    },
    valide() { return Object.keys(this.erreurs).length === 0; }
  },
  methods: {
    toucher(champ) { this.touche[champ] = true; },
    soumettre() {
      this.touche = { nom: true, email: true, message: true };
      if (!this.valide) return;
      this.soumis = true;
    }
  },
  template: \`
    <div style="max-width:380px">
      <div v-if="soumis" style="padding:1rem;background:rgba(63,185,80,0.1);border:1px solid #3fb950;border-radius:8px;color:#3fb950">
        ✅ Message envoyé ! Merci {{ form.nom }}.
        <button @click="soumis=false;form={nom:'',email:'',message:''};touche={}" style="display:block;margin-top:0.5rem;background:transparent;border:1px solid #3fb950;color:#3fb950;padding:0.3rem 0.7rem;border-radius:6px;cursor:pointer">Nouveau message</button>
      </div>
      <form v-else @submit.prevent="soumettre" style="display:flex;flex-direction:column;gap:0.75rem">
        <div>
          <input v-model="form.nom" @blur="toucher('nom')" placeholder="Nom *" style="width:100%;padding:0.5rem;border:1px solid rgba(255,255,255,0.15);background:#0d1117;color:#e6edf3;border-radius:6px;box-sizing:border-box" />
          <p v-if="touche.nom && erreurs.nom" style="color:#f85149;font-size:0.8rem;margin-top:0.2rem">{{ erreurs.nom }}</p>
        </div>
        <div>
          <input v-model="form.email" @blur="toucher('email')" placeholder="Email *" style="width:100%;padding:0.5rem;border:1px solid rgba(255,255,255,0.15);background:#0d1117;color:#e6edf3;border-radius:6px;box-sizing:border-box" />
          <p v-if="touche.email && erreurs.email" style="color:#f85149;font-size:0.8rem;margin-top:0.2rem">{{ erreurs.email }}</p>
        </div>
        <div>
          <textarea v-model="form.message" @blur="toucher('message')" placeholder="Message (min 10 car.) *" rows="4" style="width:100%;padding:0.5rem;border:1px solid rgba(255,255,255,0.15);background:#0d1117;color:#e6edf3;border-radius:6px;resize:vertical;box-sizing:border-box"></textarea>
          <p v-if="touche.message && erreurs.message" style="color:#f85149;font-size:0.8rem;margin-top:0.2rem">{{ erreurs.message }}</p>
        </div>
        <button type="submit" :disabled="!valide" style="padding:0.6rem;background:#42b883;color:#0a0e1a;border:none;border-radius:6px;cursor:pointer;font-weight:600;opacity:valide?1:0.5">Envoyer</button>
      </form>
    </div>\`
});`,

  10: `const app = Vue.createApp({
  data() {
    return {
      form: { nom: '', email: '', message: '' },
      touche: {},
      envoi: false,
      succes: false,
      erreurServeur: null
    };
  },
  computed: {
    erreurs() {
      const e = {};
      if (!this.form.nom.trim()) e.nom = 'Nom requis.';
      const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if (!this.form.email || !re.test(this.form.email)) e.email = 'Email invalide.';
      if (this.form.message.length < 10) e.message = 'Min 10 caractères.';
      return e;
    },
    formulaireValide() { return Object.keys(this.erreurs).length === 0; }
  },
  methods: {
    async soumettre() {
      this.touche = { nom: true, email: true, message: true };
      if (!this.formulaireValide) return;
      this.envoi = true;
      this.erreurServeur = null;
      try {
        await new Promise(r => setTimeout(r, 1500));
        // Simuler une erreur 10% du temps
        if (Math.random() < 0.1) throw new Error('Erreur simulée');
        this.succes = true;
        this.form = { nom: '', email: '', message: '' };
        this.touche = {};
      } catch {
        this.erreurServeur = 'Erreur réseau. Veuillez réessayer.';
      } finally {
        this.envoi = false;
      }
    }
  },
  template: \`
    <div style="max-width:400px">
      <div v-if="succes" style="padding:1.5rem;background:rgba(63,185,80,0.1);border:1px solid #3fb950;border-radius:8px;text-align:center">
        <div style="font-size:2.5rem">✅</div>
        <h3 style="color:#3fb950;margin:0.5rem 0">Message envoyé !</h3>
        <p style="color:#8b949e;font-size:0.88rem">Nous vous répondrons sous 48h.</p>
        <button @click="succes=false" style="margin-top:0.75rem;padding:0.4rem 1rem;background:transparent;border:1px solid #3fb950;color:#3fb950;border-radius:6px;cursor:pointer">Nouveau message</button>
      </div>
      <form v-else @submit.prevent="soumettre" style="display:flex;flex-direction:column;gap:0.75rem">
        <div v-if="erreurServeur" style="padding:0.75rem;background:rgba(248,81,73,0.1);border:1px solid #f85149;border-radius:6px;color:#f85149;font-size:0.88rem">{{ erreurServeur }}</div>
        <div v-for="[champ, label] in [['nom','Nom'],['email','Email'],['message','Message']]" :key="champ">
          <component
            :is="champ === 'message' ? 'textarea' : 'input'"
            v-model="form[champ]"
            @blur="touche[champ] = true"
            :placeholder="label + ' *'"
            :rows="champ === 'message' ? 4 : undefined"
            style="width:100%;padding:0.5rem;border:1px solid rgba(255,255,255,0.15);background:#0d1117;color:#e6edf3;border-radius:6px;box-sizing:border-box;resize:vertical"
          ></component>
          <p v-if="touche[champ] && erreurs[champ]" style="color:#f85149;font-size:0.8rem;margin-top:0.2rem">{{ erreurs[champ] }}</p>
        </div>
        <button type="submit" :disabled="!formulaireValide || envoi"
          style="padding:0.6rem;border:none;border-radius:6px;cursor:pointer;font-weight:600;transition:all 0.2s"
          :style="{ background: formulaireValide && !envoi ? '#42b883' : '#2a3a2d', color: formulaireValide && !envoi ? '#0a0e1a' : '#8b949e' }">
          {{ envoi ? '⏳ Envoi en cours…' : '✉ Envoyer le message' }}
        </button>
      </form>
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
  a.download = 'v05-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
