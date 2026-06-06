// ============================================================
// store.js — Store réactif global
// MODULE 08 : Proxy pour la réactivité automatique
// MODULE 09 : Singleton + Observer (EventEmitter)
// ============================================================

// ─── EventEmitter (MODULE 09 : Observer) ───────────────────
class EventEmitter {
  #listeners = {};

  on(event, fn) {
    if (!this.#listeners[event]) this.#listeners[event] = [];
    this.#listeners[event].push(fn);
    return () => this.off(event, fn); // retourne un "unsubscribe"
  }

  off(event, fn) {
    if (!this.#listeners[event]) return;
    this.#listeners[event] = this.#listeners[event].filter((l) => l !== fn);
  }

  emit(event, ...args) {
    this.#listeners[event]?.forEach((fn) => fn(...args));
  }
}

// ─── Store (MODULE 09 : Singleton) ─────────────────────────
class AppStore extends EventEmitter {
  static #instance = null;

  // MODULE 08 : Proxy pour détecter automatiquement les changements d'état
  #state = new Proxy(
    {
      actifs:   [],       // tableau d'instances Actif
      favoris:  new Set(JSON.parse(localStorage.getItem('veille-favoris') || '[]')),
      filtre:   'tout',   // 'tout' | 'favori' | 'hausse' | 'baisse'
      recherche:'',
      chargement: false,
      erreur:   null,
      derniereMaj: null,
    },
    {
      set: (cible, prop, valeur) => {
        cible[prop] = valeur;
        // Notifie automatiquement tous les abonnés à ce champ
        this.emit(`change:${prop}`, valeur);
        this.emit('change', this.getState());
        return true;
      },
    }
  );

  static getInstance() {
    if (!AppStore.#instance) AppStore.#instance = new AppStore();
    return AppStore.#instance;
  }

  // ── Lecture ──────────────────────────────────────────────
  getState() {
    return {
      actifs:      this.#state.actifs,
      favoris:     this.#state.favoris,
      filtre:      this.#state.filtre,
      recherche:   this.#state.recherche,
      chargement:  this.#state.chargement,
      erreur:      this.#state.erreur,
      derniereMaj: this.#state.derniereMaj,
    };
  }

  get actifsFiltres() {
    const { actifs, filtre, recherche, favoris } = this.#state;
    return actifs.filter((a) => {
      const matchRecherche =
        !recherche ||
        a.nom.toLowerCase().includes(recherche.toLowerCase()) ||
        a.symbole.toLowerCase().includes(recherche.toLowerCase());

      if (!matchRecherche) return false;
      if (filtre === 'favori') return favoris.has(a.id);
      if (filtre === 'hausse') return a.variation >= 0;
      if (filtre === 'baisse') return a.variation < 0;
      return true;
    });
  }

  get meilleurActif() {
    return this.#state.actifs.reduce(
      (best, a) => ((a.variation ?? -Infinity) > (best?.variation ?? -Infinity) ? a : best),
      null
    );
  }

  estFavori(id) { return this.#state.favoris.has(id); }

  // ── Actions (MODULE 09 : Immutabilité — on crée toujours de nouveaux objets) ──
  setActifs(actifs) {
    this.#state.actifs      = actifs; // Proxy détecte le changement
    this.#state.derniereMaj = new Date().toLocaleTimeString('fr-FR');
    this.#state.erreur      = null;
  }

  setChargement(val) { this.#state.chargement = val; }
  setErreur(msg)     { this.#state.erreur = msg; }
  setFiltre(val)     { this.#state.filtre = val; }
  setRecherche(val)  { this.#state.recherche = val; }

  toggleFavori(id) {
    const favoris = new Set(this.#state.favoris); // copie — immutabilité
    if (favoris.has(id)) favoris.delete(id);
    else favoris.add(id);
    this.#state.favoris = favoris;
    localStorage.setItem('veille-favoris', JSON.stringify([...favoris]));
  }
}

// Export du Singleton
export const store = AppStore.getInstance();
