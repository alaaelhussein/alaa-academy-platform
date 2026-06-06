// L02 — Lodash — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('_.map'))
      return '❌ Utilisez _.map() pour transformer chaque élément du tableau';
    if (!code.includes('nom') && !code.includes('name') && !code.includes('title') && !code.includes('prenom'))
      return '❌ Extrayez une propriété de nom (nom, name, prenom...) de chaque objet';
    return '✅ _.map() pour extraire des propriétés — parfait !';
  },
  2(code) {
    if (!code.includes('_.filter'))
      return '❌ Utilisez _.filter() pour filtrer les éléments selon une condition';
    if (!code.includes('>') && !code.includes('<') && !code.includes('===') && !code.includes('actif') && !code.includes('active'))
      return '❌ La condition de filtre doit vérifier une valeur (ex: age > 18, actif: true)';
    return '✅ _.filter() avec condition — excellente maîtrise !';
  },
  3(code) {
    if (!code.includes('_.groupBy'))
      return '❌ Utilisez _.groupBy() pour regrouper les éléments par catégorie';
    if (!code.includes('categorie') && !code.includes('category') && !code.includes('type') && !code.includes('dept'))
      return '❌ Groupez par une propriété catégorie (categorie, category, type...)';
    return '✅ _.groupBy() par catégorie — super !';
  },
  4(code) {
    if (!code.includes('_.sortBy') && !code.includes('_.orderBy'))
      return '❌ Utilisez _.sortBy() ou _.orderBy() pour trier le tableau';
    return '✅ Tri avec _.sortBy() / _.orderBy() — bien joué !';
  },
  5(code) {
    if (!code.includes('_.cloneDeep'))
      return '❌ Utilisez _.cloneDeep() pour créer une copie profonde indépendante';
    if (code.includes('= obj') && !code.includes('_.cloneDeep'))
      return '❌ L\'assignation simple (=) ne clone pas l\'objet, utilisez _.cloneDeep()';
    return '✅ Copie profonde avec _.cloneDeep() — modification indépendante !';
  },
  6(code) {
    if (!code.includes('_.pick') && !code.includes('_.omit'))
      return '❌ Utilisez _.pick() pour garder des propriétés ou _.omit() pour en exclure';
    return '✅ Sélection de propriétés avec _.pick() / _.omit() — parfait !';
  },
  7(code) {
    if (!code.includes('_.debounce'))
      return '❌ Utilisez _.debounce(fn, delai) pour limiter les appels répétés';
    if (!code.includes('300') && !code.includes('500') && !code.includes('400') && !code.includes('200') && !code.includes('1000'))
      return '❌ Précisez un délai en millisecondes comme 2ème argument de _.debounce()';
    return '✅ _.debounce() configuré — les appels sont maintenant limités !';
  },
  8(code) {
    if (!code.includes('_.chunk'))
      return '❌ Utilisez _.chunk(tableau, taille) pour découper en sous-tableaux';
    return '✅ Pagination avec _.chunk() — impeccable !';
  },
  9(code) {
    if (!code.includes('_.merge'))
      return '❌ Utilisez _.merge() pour fusionner récursivement deux objets';
    if (!code.includes('defaut') && !code.includes('default') && !code.includes('config') && !code.includes('base'))
      return '❌ Montrez la fusion d\'une config par défaut avec une config personnalisée';
    return '✅ Fusion récursive avec _.merge() — maîtrise avancée !';
  },
  10(code) {
    if (!code.includes('_.chain'))
      return '❌ Démarrez le pipeline avec _.chain(donnees)';
    if (!code.includes('.value()'))
      return '❌ Terminez toujours le pipeline avec .value() pour déclencher l\'exécution';
    const methodes = (code.match(/\.(filter|map|sortBy|groupBy|orderBy|reduce|uniq|flatMap)\(/g) || []).length;
    if (methodes < 2)
      return '❌ Enchaînez au moins 2 méthodes Lodash dans le pipeline (filter, map, sortBy...)';
    return '✅ Pipeline _.chain()...value() — maîtrise complète de Lodash !';
  }
};

const solutions = {
  1: `// EX1 — _.map() pour extraire des noms
const utilisateurs = [
  { id: 1, nom: 'Alice', age: 28 },
  { id: 2, nom: 'Bob', age: 35 },
  { id: 3, nom: 'Carol', age: 22 }
];

// Extraire tous les noms avec _.map
const noms = _.map(utilisateurs, 'nom');
console.log('Noms :', noms); // ['Alice', 'Bob', 'Carol']

// Avec transformation
const presentations = _.map(utilisateurs, u => \`\${u.nom} (\${u.age} ans)\`);
console.log('Présentations :', presentations);
// ['Alice (28 ans)', 'Bob (35 ans)', 'Carol (22 ans)']`,

  2: `// EX2 — _.filter() pour filtrer par condition
const utilisateurs = [
  { id: 1, nom: 'Alice', age: 28, actif: true },
  { id: 2, nom: 'Bob', age: 16, actif: true },
  { id: 3, nom: 'Carol', age: 35, actif: false },
  { id: 4, nom: 'Dave', age: 22, actif: true }
];

// Filtrer les adultes actifs
const adultes = _.filter(utilisateurs, u => u.age >= 18);
console.log('Adultes :', _.map(adultes, 'nom')); // ['Alice', 'Carol', 'Dave']

// Filtrer avec objet de correspondance
const actifsAdultes = _.filter(utilisateurs, u => u.age >= 18 && u.actif === true);
console.log('Actifs adultes :', _.map(actifsAdultes, 'nom')); // ['Alice', 'Dave']`,

  3: `// EX3 — _.groupBy() par catégorie
const produits = [
  { id: 1, nom: 'iPhone', categorie: 'Electronique', prix: 899 },
  { id: 2, nom: 'Jeans', categorie: 'Mode', prix: 59 },
  { id: 3, nom: 'Laptop', categorie: 'Electronique', prix: 1299 },
  { id: 4, nom: 'T-shirt', categorie: 'Mode', prix: 25 },
  { id: 5, nom: 'Casque', categorie: 'Electronique', prix: 199 },
  { id: 6, nom: 'Livre JS', categorie: 'Livres', prix: 35 }
];

const parCategorie = _.groupBy(produits, 'categorie');
console.log('Groupés par catégorie :', parCategorie);
// {
//   Electronique: [iPhone, Laptop, Casque],
//   Mode: [Jeans, T-shirt],
//   Livres: [Livre JS]
// }

// Compter par catégorie
const comptes = _.mapValues(parCategorie, items => items.length);
console.log('Comptes :', comptes); // { Electronique: 3, Mode: 2, Livres: 1 }`,

  4: `// EX4 — _.sortBy() et _.orderBy() pour trier
const produits = [
  { nom: 'Casque', categorie: 'Electronique', prix: 199 },
  { nom: 'Jeans', categorie: 'Mode', prix: 59 },
  { nom: 'Laptop', categorie: 'Electronique', prix: 1299 },
  { nom: 'T-shirt', categorie: 'Mode', prix: 25 },
  { nom: 'iPhone', categorie: 'Electronique', prix: 899 }
];

// Trier par prix croissant
const parPrix = _.sortBy(produits, 'prix');
console.log('Par prix :', _.map(parPrix, p => \`\${p.nom}: \${p.prix}€\`));

// Tri multi-critères : catégorie puis prix
const multiTri = _.sortBy(produits, ['categorie', 'prix']);
console.log('Par catégorie puis prix :', _.map(multiTri, 'nom'));

// Ordre décroissant avec _.orderBy
const plusCher = _.orderBy(produits, ['prix'], ['desc']);
console.log('Plus cher en premier :', _.map(plusCher, p => \`\${p.nom}: \${p.prix}€\`));`,

  5: `// EX5 — _.cloneDeep() pour une copie profonde
const configOriginal = {
  serveur: { host: 'localhost', port: 3000 },
  options: { debug: true, timeout: 5000 },
  tags: ['dev', 'local']
};

// ❌ Copie superficielle — partage les références internes
const copieShallow = { ...configOriginal };
copieShallow.serveur.host = 'production.com'; // MODIFIE aussi configOriginal !
console.log('Host original après copie shallow :', configOriginal.serveur.host);
// → 'production.com' (non voulu !)

// ✅ Copie profonde avec _.cloneDeep
const copieDeep = _.cloneDeep(configOriginal);
copieDeep.serveur.host = 'staging.com';
copieDeep.tags.push('staging');

console.log('Original préservé :', configOriginal.serveur.host); // 'localhost' ✅
console.log('Tags originaux :', configOriginal.tags); // ['dev', 'local'] ✅
console.log('Copie modifiée :', copieDeep.serveur.host); // 'staging.com'`,

  6: `// EX6 — _.pick() et _.omit() pour sélectionner des propriétés
const utilisateur = {
  id: 42,
  nom: 'Alice Dupont',
  email: 'alice@example.com',
  motDePasse: 'hash_bcrypt_secret',
  token: 'jwt_token_confidentiel',
  role: 'admin',
  createdAt: '2024-01-15'
};

// _.pick — garder seulement certaines propriétés
const profilPublic = _.pick(utilisateur, ['id', 'nom', 'role']);
console.log('Profil public :', profilPublic);
// { id: 42, nom: 'Alice Dupont', role: 'admin' }

// _.omit — exclure certaines propriétés sensibles
const sansDonneesSensibles = _.omit(utilisateur, ['motDePasse', 'token']);
console.log('Sans données sensibles :', sansDonneesSensibles);
// { id: 42, nom: '...', email: '...', role: '...', createdAt: '...' }

// Cas d'usage : API response cleaning
const dataAPI = _.omit(utilisateur, ['motDePasse', 'token']);
console.log('Données API sécurisées :', Object.keys(dataAPI));`,

  7: `// EX7 — _.debounce() pour limiter les appels
// Sans debounce : chaque frappe déclenche une requête API
function rechercherBrut(terme) {
  console.log('Requête envoyée pour :', terme);
  // axios.get('/api/search?q=' + terme)
}

// Avec _.debounce : attendre 300ms sans frappe avant d'envoyer
const rechercherDebounced = _.debounce(function(terme) {
  console.log('Requête envoyée pour :', terme);
  // La requête ne part que si l'utilisateur s'arrête de taper
}, 300);

// Simuler des frappes rapides
rechercherDebounced('j');
rechercherDebounced('ja');
rechercherDebounced('jav');
rechercherDebounced('java');
rechercherDebounced('javascript');
// → Seulement "javascript" sera envoyé après 300ms de silence

console.log('Debounce configuré avec 300ms de délai');
console.log('Type :', typeof rechercherDebounced); // function`,

  8: `// EX8 — _.chunk() pour la pagination
const tousLesProduits = _.range(1, 31).map(i => ({
  id: i,
  nom: \`Produit \${i}\`,
  prix: _.round(Math.random() * 500 + 10, 2)
}));

const PAGE_SIZE = 9;
const pages = _.chunk(tousLesProduits, PAGE_SIZE);

console.log('Nombre total de produits :', tousLesProduits.length); // 30
console.log('Nombre de pages :', pages.length); // 4 (3 pages de 9, 1 de 3)
console.log('Page 1 :', pages[0].length, 'produits');
console.log('Dernière page :', pages[pages.length - 1].length, 'produits');

// Afficher la page 1
const page1 = pages[0];
page1.forEach(p => console.log(\`  - \${p.nom}: \${p.prix}€\`));`,

  9: `// EX9 — _.merge() pour fusionner des configurations
const configDefaut = {
  serveur: { host: 'localhost', port: 3000, https: false },
  db: { host: 'localhost', port: 5432, pool: 5, timeout: 30000 },
  cache: { ttl: 3600, maxSize: 100 },
  debug: true
};

const configProduction = {
  serveur: { host: 'api.monsite.com', https: true },
  db: { host: 'db.monsite.com', pool: 20 },
  debug: false
};

// _.merge fusionne récursivement (ne supprime pas les clés non mentionnées)
const config = _.merge({}, configDefaut, configProduction);

console.log('Host serveur :', config.serveur.host); // 'api.monsite.com' (override)
console.log('Port serveur :', config.serveur.port); // 3000 (conservé du défaut !)
console.log('Pool DB :', config.db.pool); // 20 (override)
console.log('Timeout DB :', config.db.timeout); // 30000 (conservé !)
console.log('Debug :', config.debug); // false (override)`,

  10: `// EX10 — Pipeline _.chain()...value()
const employes = [
  { nom: 'Alice', dept: 'Dev', salaire: 4500, senior: true },
  { nom: 'Bob', dept: 'Design', salaire: 3800, senior: false },
  { nom: 'Carol', dept: 'Dev', salaire: 5200, senior: true },
  { nom: 'Dave', dept: 'Design', salaire: 4100, senior: true },
  { nom: 'Eve', dept: 'Dev', salaire: 4800, senior: false },
  { nom: 'Frank', dept: 'Marketing', salaire: 3500, senior: false }
];

// Pipeline lisible avec _.chain
const devsSeniors = _.chain(employes)
  .filter({ dept: 'Dev', senior: true }) // garder les devs seniors
  .sortBy('salaire')                      // trier par salaire croissant
  .map(e => \`\${e.nom}: \${e.salaire}€\`)  // formater
  .value();                               // déclencher le calcul

console.log('Devs seniors par salaire :', devsSeniors);
// ['Alice: 4500€', 'Carol: 5200€']

// Pipeline statistiques par département
const statsDept = _.chain(employes)
  .groupBy('dept')
  .mapValues(equipe => ({
    effectif: equipe.length,
    salaireMoyen: Math.round(_.meanBy(equipe, 'salaire'))
  }))
  .value();

console.log('Stats par département :', statsDept);`
};

function valider(num) {
  const code = document.getElementById('ed' + num).value.trim();
  if (!code) { show(num, '❌ Éditeur vide — écrivez du code !', false); return; }
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — étudiez-la puis réessayez !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'l02-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
