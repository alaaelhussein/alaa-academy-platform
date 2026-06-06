// L03 — Day.js — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour créer une date';
    if (!code.includes('.format'))
      return '❌ Utilisez .format() pour formater la date';
    if (!code.includes('DD') && !code.includes('MMMM') && !code.includes('YYYY'))
      return '❌ Utilisez les tokens DD, MMMM et YYYY dans le format';
    return '✅ Date formatée avec DD MMMM YYYY — parfait !';
  },
  2(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour créer une date de départ';
    if (!code.includes('.add'))
      return '❌ Utilisez .add() pour calculer la date future';
    if (!code.includes('30') || (!code.includes('day') && !code.includes('\'day\'')))
      return '❌ Ajoutez 30 jours avec .add(30, \'day\')';
    return '✅ Date dans 30 jours calculée avec .add() — correct !';
  },
  3(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour créer les dates';
    if (!code.includes('.diff'))
      return '❌ Utilisez .diff() pour calculer la différence';
    if (!code.includes('day') && !code.includes('\'day\''))
      return '❌ Calculez la différence en jours avec .diff(date, \'day\')';
    return '✅ Différence en jours calculée avec .diff() — bravo !';
  },
  4(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour créer les dates';
    if (!code.includes('.isBefore') && !code.includes('.isAfter'))
      return '❌ Utilisez .isBefore() ou .isAfter() pour comparer';
    return '✅ Comparaison de dates avec .isBefore()/.isAfter() — parfait !';
  },
  5(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour créer une date';
    if (!code.includes('.startOf') && !code.includes('.endOf'))
      return '❌ Utilisez .startOf() et/ou .endOf() pour les bornes du mois';
    if (!code.includes('month'))
      return '❌ Utilisez \'month\' comme unité pour trouver le début/fin du mois';
    return '✅ Premier et/ou dernier jour du mois trouvés — excellent !';
  },
  6(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour créer une date';
    if (!code.includes('.fromNow') && !code.includes('fromNow'))
      return '❌ Utilisez .fromNow() du plugin relativeTime';
    return '✅ Temps relatif avec .fromNow() — super !';
  },
  7(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour créer une date';
    if (!code.includes('.isValid'))
      return '❌ Utilisez .isValid() pour vérifier la validité d\'une date';
    return '✅ Validation de date avec .isValid() — correct !';
  },
  8(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour créer la date de naissance';
    if (!code.includes('.diff'))
      return '❌ Utilisez .diff() pour calculer l\'âge';
    if (!code.includes('year') && !code.includes('\'year\''))
      return '❌ Calculez la différence en années avec .diff(dayjs(), \'year\')';
    return '✅ Âge calculé correctement avec .diff(dayjs(), \'year\') — bravo !';
  },
  9(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() comme point de départ';
    if (!code.includes('.add'))
      return '❌ Utilisez .add() pour itérer sur les 7 prochains jours';
    if (!code.includes('.format') || (!code.includes('dddd') && !code.includes('ddd')))
      return '❌ Utilisez .format(\'dddd\') ou .format(\'ddd\') pour afficher le nom du jour';
    return '✅ Les 7 prochains jours avec leurs noms sont listés — parfait !';
  },
  10(code) {
    if (!code.includes('dayjs'))
      return '❌ Utilisez dayjs() pour traiter les dates';
    if (!code.includes('.isBefore') && !code.includes('.isAfter') && !code.includes('.diff') && !code.includes('reduce'))
      return '❌ Utilisez .isBefore(), .isAfter() ou reduce() pour trouver la date la plus récente';
    if (!code.includes('reduce') && !code.includes('sort') && !code.includes('for'))
      return '❌ Parcourez le tableau pour comparer les dates';
    return '✅ Date la plus récente trouvée dans le tableau — excellent !';
  }
};

const solutions = {
  1: `// EX1 — Formater la date du jour en français
// (nécessite dayjs.locale('fr') activé globalement)

const aujourd = dayjs();
const formatte = aujourd.format('DD MMMM YYYY');

console.log('Aujourd\\'hui :', formatte);
// Exemple : "15 juin 2024"`,

  2: `// EX2 — Calculer la date dans 30 jours
const aujourd = dayjs();
const dans30 = aujourd.add(30, 'day');

console.log('Aujourd\\'hui   :', aujourd.format('DD/MM/YYYY'));
console.log('Dans 30 jours :', dans30.format('DD/MM/YYYY'));`,

  3: `// EX3 — Nombre de jours depuis le 1er janvier 2024
const depart = dayjs('2024-01-01');
const maintenant = dayjs();
const jours = maintenant.diff(depart, 'day');

console.log('Jours écoulés depuis le 01/01/2024 :', jours);`,

  4: `// EX4 — Comparer deux dates
const dateA = dayjs('2024-01-15');
const dateB = dayjs('2024-06-30');

if (dateA.isBefore(dateB)) {
  console.log(dateA.format('DD/MM/YYYY') + ' est avant ' + dateB.format('DD/MM/YYYY'));
}
if (dateB.isAfter(dateA)) {
  console.log(dateB.format('DD/MM/YYYY') + ' est après ' + dateA.format('DD/MM/YYYY'));
}
if (dateA.isSame(dateB, 'year')) {
  console.log('Les deux dates sont dans la même année !');
}`,

  5: `// EX5 — Premier et dernier jour du mois courant
const maintenant = dayjs();
const premierJour = maintenant.startOf('month');
const dernierJour = maintenant.endOf('month');

console.log('Premier jour du mois :', premierJour.format('DD MMMM YYYY'));
console.log('Dernier jour du mois :', dernierJour.format('DD MMMM YYYY'));
console.log('Nombre de jours dans ce mois :', dernierJour.date());`,

  6: `// EX6 — Temps relatif avec relativeTime plugin
// (nécessite dayjs.extend(window.dayjs_plugin_relativeTime))

const maintenant = dayjs();
const ilYa3h  = maintenant.subtract(3, 'hour');
const ilYa2j  = maintenant.subtract(2, 'day');
const dans1s  = maintenant.add(1, 'week');

console.log(ilYa3h.fromNow());  // "il y a 3 heures"
console.log(ilYa2j.fromNow());  // "il y a 2 jours"
console.log(dans1s.fromNow());  // "dans 7 jours"`,

  7: `// EX7 — Vérifier si une date est valide
function verifierDate(str) {
  const d = dayjs(str);
  if (d.isValid()) {
    console.log('✅ Date valide :', d.format('DD/MM/YYYY'));
  } else {
    console.log('❌ Date invalide :', str);
  }
}

verifierDate('2024-06-15');   // ✅ valide
verifierDate('pas-une-date'); // ❌ invalide
verifierDate('2024-02-30');   // ❌ invalide (30 fév)
verifierDate('2024-12-31');   // ✅ valide`,

  8: `// EX8 — Calculer l'âge depuis une date de naissance
function calculerAge(dateNaissance) {
  const naissance = dayjs(dateNaissance);
  if (!naissance.isValid()) return 'Date invalide';
  const age = dayjs().diff(naissance, 'year');
  return age;
}

const age = calculerAge('1995-03-20');
console.log('Âge :', age, 'ans');

// Affichage détaillé
const naissance = dayjs('1995-03-20');
const annees = dayjs().diff(naissance, 'year');
const prochain = naissance.add(annees + 1, 'year');
const jours = prochain.diff(dayjs(), 'day');
console.log(\`Prochain anniversaire dans \${jours} jours\`);`,

  9: `// EX9 — Lister les 7 prochains jours avec leur nom
const jours = [];
for (let i = 0; i < 7; i++) {
  const jour = dayjs().add(i, 'day');
  jours.push({
    date: jour.format('DD/MM/YYYY'),
    nom: jour.format('dddd')
  });
}

jours.forEach(j => {
  console.log(j.nom + ' ' + j.date);
});
// lundi 16/06/2024
// mardi 17/06/2024
// ...`,

  10: `// EX10 — Trouver la date la plus récente dans un tableau
const dates = [
  '2024-03-15',
  '2024-07-22',
  '2024-01-05',
  '2024-11-30',
  '2024-05-18'
];

const plusRecente = dates.reduce((max, d) =>
  dayjs(d).isAfter(dayjs(max)) ? d : max
);

const plusAncienne = dates.reduce((min, d) =>
  dayjs(d).isBefore(dayjs(min)) ? d : min
);

console.log('La plus récente :', dayjs(plusRecente).format('DD MMMM YYYY'));
console.log('La plus ancienne :', dayjs(plusAncienne).format('DD MMMM YYYY'));`
};

window.valider = function(num) {
  const code = document.getElementById('ed' + num)?.value ?? '';
  if (!code.trim()) { show(num, '❌ Éditeur vide — écrivez du code !', false); return; }
  const msg = validations[num]?.(code) ?? '❌ Validation introuvable';
  show(num, msg, msg.startsWith('✅'));
};

window.solution = function(num) {
  const el = document.getElementById('ed' + num);
  if (el) el.value = solutions[num];
  show(num, '💡 Solution affichée — étudiez-la puis réessayez !', true);
};

window.telecharger = function(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'l03-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
};
