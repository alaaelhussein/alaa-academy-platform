// ============================================================
// Fonctions utilitaires à tester — Module 10
// ============================================================

// Calculs de base
export function additionner(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') throw new TypeError("Nombres requis");
  return a + b;
}

export function diviser(a, b) {
  if (b === 0) throw new Error("Division par zéro");
  return a / b;
}

// Validation
export function validerEmail(email) {
  if (typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validerAge(age) {
  if (typeof age !== 'number') throw new TypeError("L'âge doit être un nombre");
  if (!Number.isInteger(age)) throw new TypeError("L'âge doit être un entier");
  if (age < 0 || age > 150)   throw new RangeError("Âge hors limites (0-150)");
  return true;
}

// Manipulation de données
export function grouperPar(tableau, cle) {
  return tableau.reduce((acc, item) => {
    const valeur = item[cle];
    if (!acc[valeur]) acc[valeur] = [];
    acc[valeur].push(item);
    return acc;
  }, {});
}

export function paginer(tableau, page = 1, parPage = 10) {
  if (page < 1) throw new RangeError("Page doit être >= 1");
  const debut = (page - 1) * parPage;
  return {
    items:      tableau.slice(debut, debut + parPage),
    page,
    total:      tableau.length,
    totalPages: Math.ceil(tableau.length / parPage),
    hasNext:    debut + parPage < tableau.length,
    hasPrev:    page > 1,
  };
}

// Calculs financiers
export function calculerTVA(prixHT, taux = 20) {
  if (prixHT < 0) throw new RangeError("Prix négatif invalide");
  return parseFloat((prixHT * (1 + taux / 100)).toFixed(2));
}

export function calculerRemise(prix, pct) {
  if (pct < 0 || pct > 100) throw new RangeError("Remise doit être entre 0 et 100");
  return parseFloat((prix * (1 - pct / 100)).toFixed(2));
}

// Async (pour tester les Promises)
export async function fetchUser(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) throw new Error(`Utilisateur ${id} non trouvé`);
  return res.json();
}
