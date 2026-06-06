// ============================================================
// Formation Librairies Essentielles — Données QCM complètes
// Modules L01–L04 + LFINAL (10 questions chacun)
// ============================================================

const QUIZ_DATA = {

  // ══════════════════════════════════════════════════════════
  // L01 — Axios — Client HTTP
  // ══════════════════════════════════════════════════════════
  L01: {
    emoji: '📡',
    title: 'Axios — Client HTTP',
    questions: [
      {
        q: "Après un appel `axios.get(url)`, que contient `response.data` ?",
        options: [
          'Le corps brut de la réponse HTTP sous forme de texte',
          'Le corps de la réponse déjà parsé en objet JavaScript (JSON)',
          'Le code de statut HTTP (200, 404…)',
          'Les en-têtes de la réponse HTTP'
        ],
        correct: 1,
        explication: 'Axios parse automatiquement la réponse JSON et la place dans `response.data`. Contrairement à `fetch()`, il n\'est pas nécessaire d\'appeler `.json()` manuellement.'
      },
      {
        q: "Comment ajouter un paramètre de requête `?limit=5` avec Axios ?",
        options: [
          'axios.get(url + "?limit=5")',
          'axios.get(url, { query: { limit: 5 } })',
          'axios.get(url, { params: { limit: 5 } })',
          'axios.get(url, { search: "limit=5" })'
        ],
        correct: 2,
        explication: 'L\'option `params` dans la configuration Axios encode automatiquement les paramètres en query string. Axios s\'occupe de l\'encodage URL, ce qui est plus sûr qu\'une concaténation manuelle.'
      },
      {
        q: "Quelle méthode Axios utilise-t-on pour REMPLACER intégralement une ressource existante ?",
        options: [
          'axios.post() — pour envoyer de nouvelles données',
          'axios.patch() — mise à jour partielle des champs',
          'axios.put() — remplace la ressource complète',
          'axios.update() — méthode de mise à jour générique'
        ],
        correct: 2,
        explication: '`axios.put()` correspond à la méthode HTTP PUT qui remplace la ressource entière. `axios.patch()` est pour les mises à jour partielles (seulement les champs envoyés sont modifiés).'
      },
      {
        q: "Comment définir une `baseURL` par défaut pour toutes les requêtes d\'une instance Axios ?",
        options: [
          'axios.setBaseURL("https://api.example.com")',
          'axios.defaults.baseURL = "https://api.example.com"',
          'const api = axios.create({ baseURL: "https://api.example.com" })',
          'axios.config({ base: "https://api.example.com" })'
        ],
        correct: 2,
        explication: '`axios.create({ baseURL: "..." })` crée une instance personnalisée avec des paramètres par défaut. C\'est la pratique recommandée pour ne pas modifier l\'instance globale Axios et pouvoir avoir plusieurs instances avec des configs différentes.'
      },
      {
        q: "Lorsqu\'un serveur retourne une erreur 404, que contient `error.response` dans le bloc `catch` d\'Axios ?",
        options: [
          'null — Axios ne remplit pas error.response pour les erreurs HTTP',
          'L\'objet réponse avec `status`, `data`, `headers` de la réponse du serveur',
          'Uniquement le code de statut HTTP sous forme de nombre',
          'Un objet Error JavaScript standard'
        ],
        correct: 1,
        explication: '`error.response` contient l\'objet réponse complet (status, data, headers) quand le serveur a répondu avec un code d\'erreur HTTP (4xx, 5xx). Si la requête n\'a pas pu être envoyée, `error.request` est défini à la place.'
      },
      {
        q: "Comment ajouter automatiquement un header `Authorization` à toutes les requêtes Axios ?",
        options: [
          'axios.setHeader("Authorization", token)',
          'axios.interceptors.request.use(config => { config.headers.Authorization = token; return config; })',
          'axios.defaults.Authorization = token',
          'axios.globalHeaders({ Authorization: token })'
        ],
        correct: 1,
        explication: 'Les intercepteurs de requête (`axios.interceptors.request.use`) permettent de modifier la configuration avant chaque envoi. C\'est le pattern idéal pour ajouter un token JWT ou tout header commun à toutes les requêtes.'
      },
      {
        q: "Quelle est la différence principale entre `axios.get()` et `fetch()` pour gérer le JSON ?",
        options: [
          'Aucune différence — ils fonctionnent exactement de la même façon',
          'Axios retourne une Promise, fetch retourne directement les données',
          'Axios parse automatiquement le JSON dans `.data`, fetch nécessite un appel `.json()` supplémentaire',
          'fetch supporte plus de formats que Axios'
        ],
        correct: 2,
        explication: 'Axios transforme automatiquement la réponse JSON en objet JavaScript dans `response.data`. Avec `fetch()`, il faut d\'abord attendre la réponse puis appeler `.json()` sur celle-ci pour obtenir les données parsées.'
      },
      {
        q: "Comment annuler une requête Axios en cours d\'exécution ?",
        options: [
          'axios.cancel(requestId)',
          'response.abort()',
          'Créer un AbortController et passer son `signal` dans la config : `{ signal: controller.signal }`',
          'axios.get(url, { cancelToken: "unique-id" })'
        ],
        correct: 2,
        explication: 'Depuis Axios v0.22, on utilise l\'API standard `AbortController` du navigateur. On crée `const controller = new AbortController()` et on passe `signal: controller.signal` à Axios. Pour annuler : `controller.abort()`.'
      },
      {
        q: "Que fait `Promise.all([axios.get(url1), axios.get(url2)])` ?",
        options: [
          'Lance les deux requêtes en séquence, l\'une après l\'autre',
          'Lance les deux requêtes en parallèle et attend que les deux soient terminées',
          'Retourne uniquement le résultat de la première requête qui réussit',
          'Retourne le résultat de la requête la plus rapide et annule l\'autre'
        ],
        correct: 1,
        explication: '`Promise.all()` lance toutes les Promises simultanément (en parallèle) et attend que toutes soient résolues. C\'est beaucoup plus efficace que des `await` séquentiels quand les requêtes sont indépendantes.'
      },
      {
        q: "Quel code de statut HTTP `axios.post()` reçoit-il typiquement après une création réussie ?",
        options: [
          '200 OK — succès générique',
          '201 Created — ressource créée avec succès',
          '204 No Content — opération réussie sans corps de réponse',
          '202 Accepted — traitement différé accepté'
        ],
        correct: 1,
        explication: 'La convention REST veut que la création d\'une ressource retourne `201 Created`. Axios ne lève pas d\'erreur pour 201 — il considère tous les codes 2xx comme des succès. `response.status === 201` confirme la création.'
      }
    ]
  },

  // ══════════════════════════════════════════════════════════
  // L02 — Lodash — Utilitaires JS
  // ══════════════════════════════════════════════════════════
  L02: {
    emoji: '🔧',
    title: 'Lodash — Utilitaires JS',
    questions: [
      {
        q: "Quel est le résultat de `_.map([1, 2, 3], x => x * 2)` ?",
        options: [
          '[1, 2, 3] — la liste originale inchangée',
          '6 — la somme des éléments doublés',
          '[2, 4, 6] — chaque élément multiplié par 2',
          '[[2], [4], [6]] — tableau de tableaux'
        ],
        correct: 2,
        explication: '`_.map()` applique une fonction à chaque élément et retourne un nouveau tableau. Ici `x => x * 2` double chaque valeur, produisant `[2, 4, 6]`. Lodash retourne toujours un nouveau tableau sans modifier l\'original.'
      },
      {
        q: "Quelle est la différence entre `_.cloneDeep(obj)` et `{ ...obj }` ?",
        options: [
          'Aucune différence — les deux produisent une copie identique',
          '`_.cloneDeep` copie aussi les objets imbriqués (copie profonde), `{ ...obj }` copie seulement le premier niveau (copie superficielle)',
          '`{ ...obj }` est plus lent que `_.cloneDeep`',
          '`_.cloneDeep` ne fonctionne que sur les tableaux'
        ],
        correct: 1,
        explication: 'L\'opérateur spread `{ ...obj }` crée une copie superficielle (shallow copy) : les propriétés imbriquées restent des références. `_.cloneDeep()` crée une copie profonde (deep copy) récursive : les objets et tableaux imbriqués sont aussi clonés.'
      },
      {
        q: "Quel est le résultat de `_.groupBy(['one', 'two', 'three'], 'length')` ?",
        options: [
          '{ "one": 1, "two": 2, "three": 3 }',
          '{ 3: ["one", "two"], 5: ["three"] }',
          '["one", "two", "three"] trié par longueur',
          '{ short: ["one", "two"], long: ["three"] }'
        ],
        correct: 1,
        explication: '`_.groupBy()` regroupe les éléments par la valeur du critère. Ici `"length"` accède à la propriété `length` de chaque chaîne. "one" et "two" ont `length === 3`, "three" a `length === 5`.'
      },
      {
        q: "Qu\'est-ce que `_.debounce(fn, 300)` fait exactement ?",
        options: [
          'Exécute `fn` immédiatement, puis attend 300ms avant toute nouvelle exécution',
          'Exécute `fn` toutes les 300ms, en ignorant les appels intermédiaires',
          'Retarde l\'exécution de `fn` de 300ms et annule si un nouvel appel survient pendant cette période',
          'Exécute `fn` maximum 300 fois par seconde'
        ],
        correct: 2,
        explication: '`_.debounce` reporte l\'exécution d\'une fonction jusqu\'à ce qu\'il n\'y ait plus d\'appels pendant la durée spécifiée. Utile pour la recherche : on attend que l\'utilisateur arrête de taper (300ms de silence) avant de lancer la requête.'
      },
      {
        q: "Quel est le résultat de `_.chunk([1, 2, 3, 4, 5], 2)` ?",
        options: [
          '[1, 2, 3, 4, 5] — inchangé',
          '[[1, 2], [3, 4], [5]] — groupes de 2, le dernier peut être plus petit',
          '[[1, 2], [3, 4]] — le dernier élément est ignoré',
          '[[1, 3, 5], [2, 4]] — éléments pairs et impairs séparés'
        ],
        correct: 1,
        explication: '`_.chunk()` découpe un tableau en groupes de taille `n`. Si le tableau ne se divise pas exactement, le dernier groupe contient les éléments restants. Ici `[1,2,3,4,5]` divisé par 2 donne `[[1,2],[3,4],[5]]`.'
      },
      {
        q: "Quel est le résultat de `_.pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])` ?",
        options: [
          '{ b: 2 } — la propriété non sélectionnée',
          '["a", "c"] — les clés sélectionnées',
          '{ a: 1, c: 3 } — seulement les propriétés choisies',
          '{ a: 1, b: 2, c: 3 } — l\'objet complet inchangé'
        ],
        correct: 2,
        explication: '`_.pick()` retourne un nouvel objet avec seulement les propriétés spécifiées. Ici on sélectionne `a` et `c`, donc le résultat est `{ a: 1, c: 3 }`. L\'opposé est `_.omit()` qui exclut des propriétés.'
      },
      {
        q: "Que retourne `_.merge({ a: 1, b: { x: 1 } }, { b: { y: 2 }, c: 3 })` ?",
        options: [
          '{ a: 1, b: { y: 2 }, c: 3 } — le second objet écrase le premier',
          '{ a: 1, b: { x: 1, y: 2 }, c: 3 } — fusion récursive profonde',
          '{ a: 1, b: { x: 1 }, c: 3 } — les propriétés conflictuelles du premier objet sont conservées',
          'Une erreur — les objets imbriqués ne peuvent pas être fusionnés'
        ],
        correct: 1,
        explication: '`_.merge()` fusionne récursivement les objets source dans l\'objet de destination. Les objets imbriqués sont fusionnés (pas remplacés). Ici `b` reçoit la fusion de `{ x: 1 }` et `{ y: 2 }` pour donner `{ x: 1, y: 2 }`.'
      },
      {
        q: "Dans `_.chain([3, 1, 2]).sortBy().value()`, à quoi sert `.value()` ?",
        options: [
          'Retourne la longueur du tableau résultat',
          'Exécute toutes les opérations de la chaîne et retourne le résultat JavaScript',
          'Valide que les données sont correctes',
          'Convertit le résultat en chaîne de caractères'
        ],
        correct: 1,
        explication: '`_.chain()` crée une séquence chainée (lazy) où les opérations sont mises en file. `.value()` déclenche l\'exécution de toute la chaîne et retourne le résultat JavaScript final. Sans `.value()`, on obtient un wrapper Lodash, pas le tableau.'
      },
      {
        q: "Quel est le résultat de `_.uniq([1, 2, 2, 3, 3, 3])` ?",
        options: [
          '[1, 2, 3, 3] — garde un doublon',
          '[1, 2, 2, 3] — garde les deux premiers de chaque',
          '[1, 2, 3] — éléments uniques dans l\'ordre d\'apparition',
          '[3, 2, 1] — éléments uniques triés décroissant'
        ],
        correct: 2,
        explication: '`_.uniq()` supprime les doublons en conservant la première occurrence de chaque valeur, dans l\'ordre d\'apparition. Pour des objets ou des critères complexes, on utilise `_.uniqBy()` ou `_.uniqWith()`.'
      },
      {
        q: "Quelle est la différence entre `_.throttle` et `_.debounce` ?",
        options: [
          'Aucune différence — les deux limitent la fréquence d\'exécution',
          '`_.throttle` exécute la fonction à intervalles réguliers maximum, `_.debounce` attend un silence avant d\'exécuter',
          '`_.debounce` exécute à intervalles réguliers, `_.throttle` attend un silence',
          '`_.throttle` s\'utilise sur les événements, `_.debounce` s\'utilise sur les requêtes HTTP'
        ],
        correct: 1,
        explication: '`_.throttle(fn, 300)` garantit que `fn` est appelée au maximum une fois toutes les 300ms (utile pour scroll/resize). `_.debounce(fn, 300)` attend 300ms de silence pour exécuter (utile pour la saisie). Throttle = régularité, Debounce = attente.'
      }
    ]
  },

  // ══════════════════════════════════════════════════════════
  // L03 — Day.js — Manipulation de dates
  // ══════════════════════════════════════════════════════════
  L03: {
    emoji: '📅',
    title: 'Day.js — Manipulation de dates',
    questions: [
      {
        q: "Que retourne `dayjs('2024-03-15').format('DD/MM/YYYY')` ?",
        options: [
          '"2024-03-15" — format ISO inchangé',
          '"15/03/2024" — format jour/mois/année',
          '"03/15/2024" — format américain mois/jour/année',
          '"March 15, 2024" — format littéral anglais'
        ],
        correct: 1,
        explication: 'Les tokens de format Day.js sont : `DD` = jour sur 2 chiffres, `MM` = mois sur 2 chiffres, `YYYY` = année sur 4 chiffres. Donc `DD/MM/YYYY` pour le 15 mars 2024 donne `"15/03/2024"`.'
      },
      {
        q: "Comment ajouter 7 jours à la date d\'aujourd\'hui avec Day.js ?",
        options: [
          'dayjs().plus(7, "days")',
          'dayjs().addDays(7)',
          'dayjs().add(7, "day")',
          'dayjs() + 7 * 86400000'
        ],
        correct: 2,
        explication: '`dayjs().add(n, unit)` ajoute `n` unités à la date. Les unités acceptées incluent `"day"`, `"month"`, `"year"`, `"hour"`, `"minute"`, etc. Day.js retourne toujours un NOUVEAU objet (immuabilité).'
      },
      {
        q: "Quel plugin Day.js fournit la méthode `.fromNow()` pour afficher \"il y a 3 heures\" ?",
        options: [
          'Le plugin `duration` — pour les durées',
          'Le plugin `relativeTime` — pour les temps relatifs',
          'Le plugin `humanize` — pour les affichages humains',
          'Day.js inclut `.fromNow()` par défaut, sans plugin'
        ],
        correct: 1,
        explication: '`.fromNow()` fait partie du plugin `relativeTime`. Il faut l\'activer avec `dayjs.extend(relativeTime)`. En combinant avec `dayjs.locale("fr")`, on obtient des affichages comme "il y a 3 heures" en français.'
      },
      {
        q: "Quel est le résultat de `dayjs('2024-01-01').diff(dayjs('2023-01-01'), 'year')` ?",
        options: [
          '365 — nombre de jours entre les deux dates',
          '12 — nombre de mois entre les deux dates',
          '1 — nombre d\'années complètes entre les deux dates',
          '-1 — car la première date est après la seconde'
        ],
        correct: 2,
        explication: '`diff()` calcule la différence dans l\'unité spécifiée. Entre le 01/01/2024 et le 01/01/2023, il y a exactement 1 année. Si la date cible est dans le passé, le résultat est positif (2024 - 2023 = 1).'
      },
      {
        q: "Comment vérifier qu\'une chaîne de date est valide avec Day.js ?",
        options: [
          'dayjs.isValid("2024-13-45")',
          'dayjs("2024-13-45").isValid()',
          'Date.parse("2024-13-45") !== NaN',
          'dayjs.check("2024-13-45")'
        ],
        correct: 1,
        explication: '`dayjs(dateString).isValid()` retourne `true` si la chaîne représente une date valide, `false` sinon. Par exemple, `dayjs("2024-13-45").isValid()` retourne `false` car le mois 13 n\'existe pas.'
      },
      {
        q: "Que retourne `dayjs().startOf('month')` ?",
        options: [
          'Le premier jour du mois prochain à 00:00:00',
          'Le premier jour du mois courant à 00:00:00',
          'Le milieu du mois courant',
          'Le dernier jour du mois précédent'
        ],
        correct: 1,
        explication: '`startOf("month")` retourne un nouvel objet Day.js représentant le début du mois courant (1er jour, 00:00:00.000). Équivalent à `endOf("month")` pour le dernier instant du mois. Utile pour les plages de dates.'
      },
      {
        q: "Comment afficher une date en français (ex: \"15 mars 2024\") avec Day.js ?",
        options: [
          'dayjs().format("DD MMMM YYYY") suffit, Day.js est en français par défaut',
          'dayjs.setLocale("fr") puis dayjs().format("DD MMMM YYYY")',
          'Importer le fichier de locale `locale/fr.js` et appeler `dayjs.locale("fr")`, puis utiliser `.format()`',
          'dayjs().locale("fr").format("DD MMMM YYYY") — sans import préalable'
        ],
        correct: 2,
        explication: 'Day.js utilise l\'anglais par défaut. Pour le français, il faut : 1) importer le fichier de locale (CDN : `dayjs/locale/fr.js`), 2) appeler `dayjs.locale("fr")` pour l\'activer globalement, 3) utiliser `.format("DD MMMM YYYY")`.'
      },
      {
        q: "Les dates Day.js sont immuables. Qu\'est-ce que cela signifie concrètement ?",
        options: [
          'On ne peut pas créer deux objets Day.js différents',
          '`.add()` modifie l\'objet original en place et retourne `this`',
          '`.add()` retourne un NOUVEL objet Day.js — l\'original n\'est pas modifié',
          'Les dates Day.js ne peuvent pas être comparées entre elles'
        ],
        correct: 2,
        explication: 'L\'immuabilité est une garantie clé de Day.js : toutes les opérations (`.add()`, `.subtract()`, `.startOf()`) retournent un NOUVEAU objet sans modifier l\'original. Cela évite les bugs liés aux mutations accidentelles de dates.'
      },
      {
        q: "Quel est le résultat de `dayjs().isBefore(dayjs().add(1, 'day'))` ?",
        options: [
          'false — les deux dates sont trop proches pour être comparées',
          'undefined — la méthode `.isBefore()` n\'existe pas sans plugin',
          'true — la date actuelle est bien avant demain',
          'Une erreur — on ne peut pas comparer des objets Day.js avec des dates calculées'
        ],
        correct: 2,
        explication: '`dayjs().add(1, "day")` crée une date qui est demain. `dayjs().isBefore(demain)` retourne `true` car aujourd\'hui est bien avant demain. `.isBefore()`, `.isAfter()` et `.isSame()` sont disponibles sans plugin.'
      },
      {
        q: "Comment calculer l\'âge d\'une personne en années à partir de sa date de naissance ?",
        options: [
          'dayjs().year() - dayjs(birthdate).year()',
          'dayjs(birthdate).diff(dayjs(), "year")',
          'Math.abs(dayjs(birthdate).diff(dayjs(), "year"))',
          'dayjs().diff(dayjs(birthdate), "year")'
        ],
        correct: 3,
        explication: '`dayjs().diff(dayjs(birthdate), "year")` calcule la différence entre maintenant et la date de naissance en années. Puisqu\'on part de `dayjs()` (maintenant) vers le passé (birthdate), le résultat est positif et représente bien l\'âge.'
      }
    ]
  },

  // ══════════════════════════════════════════════════════════
  // L04 — Zod — Validation de schémas
  // ══════════════════════════════════════════════════════════
  L04: {
    emoji: '🛡️',
    title: 'Zod — Validation de schémas',
    questions: [
      {
        q: "Quelle est la différence entre `.parse()` et `.safeParse()` dans Zod ?",
        options: [
          'Aucune différence — les deux retournent les mêmes résultats',
          '`.parse()` lève une `ZodError` si la validation échoue ; `.safeParse()` retourne `{ success, data }` ou `{ success: false, error }` sans lever d\'exception',
          '`.safeParse()` est plus rapide que `.parse()`',
          '`.parse()` s\'utilise pour les objets, `.safeParse()` pour les types primitifs'
        ],
        correct: 1,
        explication: '`.parse()` lève une exception `ZodError` en cas d\'échec — il faut un `try/catch`. `.safeParse()` ne lève jamais d\'exception : il retourne toujours `{ success: true, data }` ou `{ success: false, error }`. Pour la production, `.safeParse()` est plus robuste.'
      },
      {
        q: "Que valide `z.string().min(3).max(20)` ?",
        options: [
          'Un nombre entre 3 et 20',
          'Un tableau avec entre 3 et 20 éléments',
          'Une chaîne de caractères ayant entre 3 et 20 caractères inclus',
          'Une chaîne dont la valeur numérique est entre 3 et 20'
        ],
        correct: 2,
        explication: '`z.string()` valide que la valeur est une chaîne. `.min(3)` exige au moins 3 caractères. `.max(20)` limite à 20 caractères maximum. Les deux contraintes sont combinées : une chaîne de 1 ou 25 caractères sera rejetée.'
      },
      {
        q: "Comment rendre un champ optionnel dans un schéma Zod ?",
        options: [
          'z.optional(z.string())',
          'z.string().nullable()',
          'z.string().optional()',
          'z.string().required(false)'
        ],
        correct: 2,
        explication: '`.optional()` rend le champ optionnel : la valeur peut être `undefined` ou absente. Le type résultant est `string | undefined`. À ne pas confondre avec `.nullable()` qui autorise `null` (mais pas `undefined`).'
      },
      {
        q: "Que valide `z.string().email()` ?",
        options: [
          'Que la chaîne est un nom d\'utilisateur valide',
          'Que la chaîne contient un @ mais sans autre vérification',
          'Que la chaîne respecte le format d\'une adresse email valide',
          'Que la chaîne est un domaine web valide'
        ],
        correct: 2,
        explication: '`z.string().email()` applique une validation du format email. Elle vérifie qu\'il y a un `@`, un domaine, et une extension. Elle rejettera `"pas-un-email"` ou `"@sans-nom.com"` mais acceptera `"user@example.com"`.'
      },
      {
        q: "Après un `safeParse()` qui échoue, que contient `result.error.issues` ?",
        options: [
          'Un message d\'erreur unique sous forme de chaîne',
          'Un tableau d\'objets décrivant chaque erreur de validation (avec `path`, `message`, `code`)',
          'Le nombre total d\'erreurs de validation',
          'L\'objet original non valide'
        ],
        correct: 1,
        explication: '`error.issues` est un tableau de `ZodIssue`. Chaque issue contient : `path` (chemin vers le champ en erreur), `message` (description humaine), `code` (type d\'erreur Zod). Cela permet d\'afficher des erreurs précises par champ dans un formulaire.'
      },
      {
        q: "Quelle est la différence entre `.optional()` et `.nullable()` dans Zod ?",
        options: [
          'Aucune différence — les deux autorisent l\'absence de valeur',
          '`.optional()` autorise `undefined`, `.nullable()` autorise `null` — ce sont deux valeurs JavaScript distinctes',
          '`.nullable()` autorise `undefined`, `.optional()` autorise `null`',
          '`.optional()` est déprécié, il faut utiliser `.nullable()`'
        ],
        correct: 1,
        explication: 'En JavaScript, `null` et `undefined` sont différents. `.optional()` signifie que la clé peut être absente (valeur `undefined`). `.nullable()` signifie que la valeur peut être explicitement `null`. On peut combiner les deux avec `.optional().nullable()`.'
      },
      {
        q: "Que valide `z.array(z.string())` ?",
        options: [
          'Une chaîne de caractères contenant des virgules',
          'Un tableau JavaScript dont chaque élément est une chaîne de caractères',
          'Un objet avec des clés numériques et des valeurs string',
          'Un tableau de n\'importe quel type'
        ],
        correct: 1,
        explication: '`z.array(schema)` valide un tableau où chaque élément doit correspondre au schéma passé en argument. Ici, `z.array(z.string())` accepte `["a", "b"]` mais rejette `[1, 2]` ou `["a", 42]` car les nombres ne sont pas des strings.'
      },
      {
        q: "Comment ajouter une validation personnalisée (custom) à un schéma Zod ?",
        options: [
          'z.string().validate(val => val.length > 0)',
          'z.string().custom(val => val !== "")',
          'z.string().refine(val => val.length > 0, "La chaîne ne peut pas être vide")',
          'z.string().check(val => val.length > 0)'
        ],
        correct: 2,
        explication: '`.refine(fn, message)` permet d\'ajouter n\'importe quelle logique de validation personnalisée. La fonction doit retourner `true` si la valeur est valide. Le second argument est le message d\'erreur affiché si la validation échoue.'
      },
      {
        q: "Comment transformer des données lors de la validation avec Zod ?",
        options: [
          '.format(val => transformation)',
          '.convert(val => transformation)',
          '.transform(val => transformation)',
          '.map(val => transformation)'
        ],
        correct: 2,
        explication: '`.transform(fn)` permet de transformer la valeur après validation réussie. Par exemple, `z.string().transform(s => s.toLowerCase())` valide que c\'est une chaîne, puis la convertit en minuscules. Le type TypeScript inféré correspond au type de retour de la fonction.'
      },
      {
        q: "Quelle est la différence entre `z.object({}).strict()` et `z.object({})` (par défaut) ?",
        options: [
          'Aucune différence — `strict()` est un alias sans effet',
          '`strict()` rejette les objets contenant des clés non définies dans le schéma ; par défaut Zod les supprime silencieusement',
          '`strict()` est plus rapide pour les validations',
          '`z.object({})` sans `strict()` accepte uniquement les objets vides'
        ],
        correct: 1,
        explication: 'Par défaut (`strip`), Zod accepte les objets avec des clés supplémentaires mais les retire du résultat parsé. `.strict()` lève une erreur si des clés inconnues sont présentes. Il y a aussi `.passthrough()` qui conserve les clés supplémentaires.'
      }
    ]
  },

  // ══════════════════════════════════════════════════════════
  // LFINAL — QCM Final — Librairies JS
  // ══════════════════════════════════════════════════════════
  LFINAL: {
    emoji: '🏆',
    title: 'QCM Final — Librairies JS',
    questions: [
      {
        q: "Vous devez récupérer des données depuis une API REST externe. Quelle librairie utilisez-vous ?",
        options: [
          'Lodash — pour la manipulation de données',
          'Day.js — pour les timestamps des requêtes',
          'Axios — client HTTP pour envoyer des requêtes GET/POST',
          'Zod — pour valider l\'URL de l\'API'
        ],
        correct: 2,
        explication: 'Axios est le client HTTP. Il simplifie les requêtes réseau avec une API claire, la gestion automatique du JSON, et des fonctionnalités avancées comme les intercepteurs. C\'est lui qui "va chercher" les données depuis une API.'
      },
      {
        q: "Quelle librairie permet de valider la structure d\'un objet à l\'exécution (runtime) ?",
        options: [
          'Lodash — avec `_.conformsTo(object, source)`',
          'Day.js — avec `.isValid()`',
          'Axios — avec la configuration `validateStatus`',
          'Zod — avec `schema.safeParse(data)` et `schema.parse(data)`'
        ],
        correct: 3,
        explication: 'Zod est la librairie de validation de schémas. Elle vérifie à l\'exécution que les données correspondent à une structure attendue. Indispensable pour valider les données d\'API, les formulaires ou toute entrée utilisateur non fiable.'
      },
      {
        q: "Quelle fonction Lodash regroupe un tableau d\'objets selon une propriété commune ?",
        options: [
          '_.partition() — divise en deux groupes',
          '_.groupBy() — groupe par valeur d\'une propriété',
          '_.sortBy() — trie selon une propriété',
          '_.chunk() — découpe en morceaux de taille fixe'
        ],
        correct: 1,
        explication: '`_.groupBy(collection, iteratee)` regroupe les éléments par valeur de la propriété. Par exemple, `_.groupBy(products, "category")` retourne un objet où chaque clé est une catégorie et la valeur est le tableau de produits correspondants.'
      },
      {
        q: "Pour afficher \"il y a 3 heures\" en français, quels outils utilisez-vous ?",
        options: [
          'Lodash — `_.formatTime(date, "fr")`',
          'Day.js avec le plugin `relativeTime` + locale `fr` → `.fromNow()`',
          'Axios — récupère l\'heure locale du serveur',
          'Zod — valide que la date est dans le passé puis l\'affiche'
        ],
        correct: 1,
        explication: 'Day.js combine le plugin `relativeTime` (pour `.fromNow()`) et la locale française (`dayjs.locale("fr")`). `.fromNow()` calcule et affiche automatiquement la durée relative : "il y a quelques secondes", "il y a 3 heures", "il y a 2 jours".'
      },
      {
        q: "Bonne pratique : après avoir récupéré des données avec Axios, que doit-on faire avant de les utiliser ?",
        options: [
          'Les cloner avec `_.cloneDeep()` pour éviter les mutations',
          'Les formater avec Day.js pour normaliser les dates',
          'Les valider avec Zod pour s\'assurer qu\'elles respectent le schéma attendu',
          'Rien — Axios garantit que les données sont correctes'
        ],
        correct: 2,
        explication: 'Les données d\'API sont des entrées non fiables. Valider avec Zod (`schema.safeParse(response.data)`) avant utilisation garantit la cohérence des types et détecte les changements d\'API. C\'est le pipeline recommandé : Axios → Zod → traitement.'
      },
      {
        q: "`_.debounce(searchFn, 300)` sur un champ de recherche résout quel problème ?",
        options: [
          'Il empêche les erreurs réseau lors des requêtes',
          'Il met en cache les résultats de recherche précédents',
          'Il évite de déclencher une requête API à chaque frappe clavier, en attendant que l\'utilisateur s\'arrête de taper',
          'Il trie les résultats de recherche par pertinence'
        ],
        correct: 2,
        explication: 'Sans debounce, une requête API serait envoyée à chaque touche pressée (10+ requêtes pour un mot de 10 lettres). `_.debounce(fn, 300)` reporte l\'appel jusqu\'à 300ms de silence — une seule requête est envoyée quand l\'utilisateur a fini de taper.'
      },
      {
        q: "Comment afficher une date en français avec Day.js ?",
        options: [
          'dayjs("2024-03-15").format("DD MMMM YYYY") — Day.js est en français par défaut',
          'dayjs("2024-03-15").toLocaleDateString("fr-FR")',
          'Importer `dayjs/locale/fr.js`, appeler `dayjs.locale("fr")`, puis `.format("DD MMMM YYYY")`',
          'dayjs("2024-03-15").locale("fr").format("DD MMMM YYYY") — sans aucun import'
        ],
        correct: 2,
        explication: 'Day.js utilise l\'anglais par défaut. Il faut : 1) charger le fichier de locale (via CDN ou import), 2) activer avec `dayjs.locale("fr")`, 3) utiliser `.format("DD MMMM YYYY")`. Le résultat sera "15 mars 2024" au lieu de "15 March 2024".'
      },
      {
        q: "`z.object({ name: z.string() }).safeParse({ name: 123 })` — quel est le résultat ?",
        options: [
          '`{ success: true, data: { name: "123" } }` — Zod convertit automatiquement le nombre en chaîne',
          '`{ success: false, error: ... }` — échec car `name` doit être une string, pas un nombre',
          '`{ success: true, data: { name: 123 } }` — Zod accepte les nombres pour les champs string',
          'Une erreur JavaScript lancée immédiatement'
        ],
        correct: 1,
        explication: '`z.string()` n\'accepte que les vraies chaînes de caractères. Un nombre `123` ne satisfait pas `z.string()`, donc `safeParse` retourne `{ success: false, error }` sans lever d\'exception. Pour accepter nombres ET chaînes, il faudrait `z.union([z.string(), z.number()])`.'
      },
      {
        q: "Quand `_.cloneDeep` est-il absolument nécessaire ?",
        options: [
          'Quand on veut copier un tableau de nombres ou de chaînes',
          'Quand on veut une vraie copie d\'un objet imbriqué sans partager les références des sous-objets',
          'Quand on veut copier une fonction JavaScript',
          'Quand on utilise Axios pour cloner une réponse API'
        ],
        correct: 1,
        explication: '`_.cloneDeep` est nécessaire quand l\'objet contient des objets ou tableaux imbriqués. Avec `{ ...obj }` ou `Object.assign()`, les propriétés imbriquées restent des références partagées — modifier la copie modifie l\'original. `_.cloneDeep` évite complètement ce problème.'
      },
      {
        q: "Dans un pipeline complet, lequel de ces rôles est INCORRECTEMENT attribué ?",
        options: [
          'Axios → récupère les données depuis une API REST ✓',
          'Zod → valide la structure et les types des données reçues ✓',
          'Lodash → formate les dates en \"il y a X heures\" ✗',
          'Day.js → manipule et formate les dates et durées ✓'
        ],
        correct: 2,
        explication: 'Lodash ne gère pas les dates ! C\'est Day.js qui s\'occupe du formatage temporel (`.format()`, `.fromNow()`). Lodash est une librairie d\'utilitaires pour les collections, objets, chaînes et fonctions. Ce rôle est clairement celui de Day.js.'
      }
    ]
  }

};
