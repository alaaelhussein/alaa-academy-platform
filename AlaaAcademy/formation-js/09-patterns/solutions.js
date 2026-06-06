// ============================================================
// MODULE 09 — SOLUTIONS
// ============================================================

class EventEmitter {
  #listeners = {};
  on(event, fn) { if (!this.#listeners[event]) this.#listeners[event] = []; this.#listeners[event].push(fn); return this; }
  off(event, fn) { this.#listeners[event] = this.#listeners[event]?.filter(l => l !== fn); }
  emit(event, ...args) { this.#listeners[event]?.forEach(fn => fn(...args)); }
}

// SOLUTION 1
const notifications = new EventEmitter();
const historique = [];

notifications
  .on('notification', n => console.log(`[${n.type.toUpperCase()}] ${n.titre}: ${n.msg}`))
  .on('notification', n => historique.push({ ...n, at: new Date().toISOString() }));

notifications.emit('notification', { titre: "Succès", msg: "Fichier sauvegardé", type: "success" });
notifications.emit('notification', { titre: "Attention", msg: "Stock bas", type: "warning" });
notifications.emit('notification', { titre: "Erreur", msg: "Connexion perdue", type: "error" });
console.log("Historique :", historique.length, "notifications");


// SOLUTION 2 — Store réactif
class Store {
  #state;
  #initial;
  #listeners = [];

  constructor(etatInitial) {
    this.#state   = { ...etatInitial };
    this.#initial = { ...etatInitial };
  }

  getState() { return { ...this.#state }; }

  subscribe(fn) { this.#listeners.push(fn); }

  dispatch({ type, payload }) {
    switch (type) {
      case 'INCREMENT':
        this.#state = { ...this.#state, count: this.#state.count + 1 };
        break;
      case 'SET_USER':
        this.#state = { ...this.#state, user: payload };
        break;
      case 'RESET':
        this.#state = { ...this.#initial };
        break;
      default:
        throw new Error(`Action inconnue : ${type}`);
    }
    this.#listeners.forEach(fn => fn(this.getState()));
  }
}

const store = new Store({ count: 0, user: null });
store.subscribe(s => console.log("count :", s.count));
store.subscribe(s => console.log("user  :", s.user?.nom ?? 'null'));
store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'SET_USER', payload: { nom: "Alice" } });
store.dispatch({ type: 'RESET' });


// SOLUTION 3 — Factory
const CATEGORIES = ['informatique', 'audio', 'accessoire'];

function creerProduit({ nom, prix, categorie }) {
  if (!nom || nom.trim().length < 2)      throw new TypeError("Nom trop court");
  if (typeof prix !== 'number' || prix <= 0) throw new TypeError("Prix invalide");
  if (!CATEGORIES.includes(categorie))    throw new TypeError(`Catégorie invalide. Choix : ${CATEGORIES.join(', ')}`);

  let _prix = prix;

  return {
    nom: nom.trim(),
    categorie,
    get prix() { return _prix; },
    appliquerTVA(taux) {
      _prix = parseFloat((_prix * (1 + taux / 100)).toFixed(2));
    },
    toString() {
      return `${this.nom} — ${_prix}€ (${categorie})`;
    }
  };
}

const laptop = creerProduit({ nom: "Laptop", prix: 899, categorie: "informatique" });
laptop.appliquerTVA(20);
console.log(laptop.toString()); // "Laptop — 1078.8€ (informatique)"


// SOLUTION 4 — State Machine formulaire
class FormMachine {
  #transitions = {
    SAISIE:     { valider: 'VALIDATION' },
    VALIDATION: { envoyer: 'ENVOI' },
    ENVOI:      { succes: 'SUCCES', erreur: 'ERREUR' },
    SUCCES:     { reset: 'SAISIE' },
    ERREUR:     { reset: 'SAISIE', valider: 'VALIDATION' },
  };
  #etat = 'SAISIE';

  get etat() { return this.#etat; }

  #aller(action) {
    const transition = this.#transitions[this.#etat];
    if (!transition || !transition[action]) {
      throw new Error(`Action "${action}" impossible depuis l'état "${this.#etat}"`);
    }
    this.#etat = transition[action];
    console.log(`→ ${this.#etat}`);
    return this;
  }

  valider()  { return this.#aller('valider'); }
  envoyer()  { return this.#aller('envoyer'); }
  succes()   { return this.#aller('succes'); }
  erreur()   { return this.#aller('erreur'); }
  reset()    { return this.#aller('reset'); }
}

const form = new FormMachine();
form.valider().envoyer().succes().reset();
try { form.succes(); } catch (e) { console.log("Bloqué :", e.message); }
