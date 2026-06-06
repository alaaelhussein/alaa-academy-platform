// ============================================================
// MODULE 09 — EXERCICES : Patterns & Architecture
// ============================================================

// ---------------------------------------------------------
// EXERCICE 1 🟢 Facile — EventEmitter personnalisé
// ---------------------------------------------------------
// Utilise la classe EventEmitter du cours pour créer un
// système de notifications :
//   - on('notification', fn) — s'abonner
//   - emit('notification', { titre, msg, type }) — déclencher
//   - Plusieurs abonnés doivent être notifiés

class EventEmitter {
  #listeners = {};
  on(event, fn) {
    if (!this.#listeners[event]) this.#listeners[event] = [];
    this.#listeners[event].push(fn);
    return this;
  }
  off(event, fn) {
    if (!this.#listeners[event]) return;
    this.#listeners[event] = this.#listeners[event].filter(l => l !== fn);
  }
  emit(event, ...args) {
    this.#listeners[event]?.forEach(fn => fn(...args));
  }
}

// TODO: crée un bus de notifications
const notifications = new EventEmitter();

// TODO: abonne un handler qui console.log la notification
// TODO: abonne un 2ème handler qui sauvegarde dans un tableau

const historique = [];

// TODO: émet 3 notifications de types différents
// Ex: { titre: "Succès", msg: "Sauvegardé !", type: "success" }

console.log("Historique :", historique);


// ---------------------------------------------------------
// EXERCICE 2 🟡 Moyen — Store réactif (Observer + Immutabilité)
// ---------------------------------------------------------
// Crée un mini-store (comme Redux simplifié) :
//   - state : { count: 0, user: null }
//   - subscribe(fn) : abonne une fonction aux changements
//   - dispatch(action) : applique une action et notifie
//   - getState() : retourne une copie de l'état

// TODO: crée la class Store
class Store {
  #state;
  #listeners = [];

  constructor(etatInitial) {
    this.#state = etatInitial;
  }

  // TODO: getState() → copie de l'état (pas la référence !)
  // TODO: subscribe(fn) → ajoute fn aux listeners
  // TODO: dispatch({ type, payload }) → met à jour l'état + notifie
  //   - type 'INCREMENT' : count++
  //   - type 'SET_USER'  : user = payload
  //   - type 'RESET'     : remet à l'état initial
}

const store = new Store({ count: 0, user: null });

// TODO: abonne 2 listeners
store.subscribe(state => console.log("Listener 1 :", state.count));
store.subscribe(state => console.log("Listener 2 — user:", state.user?.nom));

store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'SET_USER', payload: { nom: "Alice" } });
store.dispatch({ type: 'RESET' });


// ---------------------------------------------------------
// EXERCICE 3 🟡 Moyen — Factory avec validation
// ---------------------------------------------------------
// Crée une factory creerProduit({ nom, prix, categorie }) qui :
//   - valide : nom (min 2 car.), prix (> 0), categorie (enum)
//   - retourne un objet avec les méthodes appliquerTVA(taux) et toString()
//   - lance une TypeError explicite si invalide

const CATEGORIES = ['informatique', 'audio', 'accessoire'];

// TODO: écris creerProduit
function creerProduit({ nom, prix, categorie }) {
  // TODO: validations
  // TODO: retourne objet avec méthodes
}

try {
  const laptop = creerProduit({ nom: "Laptop", prix: 899, categorie: "informatique" });
  laptop.appliquerTVA(20); // prix = 899 * 1.2 = 1078.8
  console.log(laptop.toString()); // "Laptop — 1078.8€ (informatique)"
} catch (e) {
  console.error(e.message);
}

try {
  creerProduit({ nom: "X", prix: -5, categorie: "inconnu" }); // doit échouer
} catch (e) {
  console.error("Erreur attendue :", e.message);
}


// ---------------------------------------------------------
// EXERCICE 4 🔴 Difficile — State Machine pour un formulaire
// ---------------------------------------------------------
// Implémente une State Machine pour un formulaire d'inscription :
//   États : SAISIE → VALIDATION → ENVOI → SUCCES / ERREUR → SAISIE
//
// Chaque état doit avoir :
//   - une action autorisée (ex: depuis SAISIE, on peut aller à VALIDATION)
//   - une action onEnter() qui met à jour l'UI (console.log pour les tests)

// TODO: crée FormMachine avec les états et transitions
class FormMachine {
  // TODO
}

const form = new FormMachine();
console.log(form.etat); // SAISIE

form.valider();   // → VALIDATION
form.envoyer();   // → ENVOI
form.succes();    // → SUCCES
form.reset();     // → SAISIE

try {
  form.succes();  // ❌ impossible depuis SAISIE
} catch (e) {
  console.log("Erreur attendue :", e.message);
}
