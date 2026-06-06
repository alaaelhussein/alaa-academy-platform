const QUIZ_DATA_TS = {
  T01: {
    label: "T01 — Types de base",
    color: "#3178c6",
    questions: [
      {
        q: "Quel type TypeScript correspond à une valeur qui ne peut jamais se produire ?",
        opts: ["void", "undefined", "never", "null"],
        correct: 2,
        expl: "'never' représente un type qui ne peut jamais avoir de valeur — utilisé pour les fonctions qui lancent toujours une erreur ou les boucles infinies."
      },
      {
        q: "Quelle est la différence entre 'unknown' et 'any' ?",
        opts: [
          "'any' est plus sûr car il force la vérification de type",
          "'unknown' est plus sûr car on doit vérifier le type avant de l'utiliser",
          "Il n'y a aucune différence",
          "'unknown' ne peut pas être assigné à d'autres variables"
        ],
        correct: 1,
        expl: "'unknown' est le pendant sûr de 'any'. Avec 'unknown', TypeScript force une vérification de type (typeof, instanceof) avant de permettre les opérations."
      },
      {
        q: "Comment déclarer un tuple TypeScript pour [string, number] ?",
        opts: [
          "let t: Array<string, number>",
          "let t: [string, number]",
          "let t: (string | number)[]",
          "let t: Tuple<string, number>"
        ],
        correct: 1,
        expl: "Les tuples utilisent la syntaxe crochet avec les types dans l'ordre : [string, number]. Contrairement à (string | number)[], l'ordre et la longueur sont fixés."
      },
      {
        q: "Qu'est-ce que l'inférence de type en TypeScript ?",
        opts: [
          "Forcer un type sur une valeur avec 'as'",
          "Déclarer un type explicitement avec ':'",
          "TypeScript déduit automatiquement le type sans annotation",
          "Convertir un type en un autre"
        ],
        correct: 2,
        expl: "L'inférence de type permet à TypeScript de déduire le type d'une variable sans annotation explicite. Ex: 'let x = 42' infère x comme 'number'."
      },
      {
        q: "Quelle assertion de type est considérée comme plus sûre ?",
        opts: [
          "valeur as Type",
          "<Type>valeur",
          "valeur satisfies Type",
          "Les deux 'as' et '<>' sont identiques"
        ],
        correct: 2,
        expl: "'satisfies' vérifie que la valeur correspond au type sans changer le type inféré. 'as' force le cast sans vérification. 'satisfies' est plus sûr car il preserve le type précis."
      },
      {
        q: "Que retourne 'typeof null' en JavaScript/TypeScript ?",
        opts: ["null", "undefined", "object", "never"],
        correct: 2,
        expl: "C'est un bug historique de JavaScript : typeof null === 'object'. En TypeScript, le type de null est 'null', mais typeof null au runtime donne 'object'."
      },
      {
        q: "Comment annoter un paramètre de fonction qui peut être string ou number ?",
        opts: [
          "param: string & number",
          "param: string | number",
          "param: (string, number)",
          "param: Union<string, number>"
        ],
        correct: 1,
        expl: "L'union type 'string | number' signifie que la valeur peut être l'un OU l'autre. L'intersection '&' signifie les deux à la fois (rare pour les primitifs)."
      },
      {
        q: "Qu'est-ce qu'un 'literal type' en TypeScript ?",
        opts: [
          "Un type pour les chaînes de caractères",
          "Un type dont la valeur est exactement une valeur spécifique",
          "Un type pour les valeurs null et undefined",
          "Un type créé avec 'literal'"
        ],
        correct: 1,
        expl: "Un literal type représente une valeur précise : 'left' | 'right', 42, true. Ils permettent de restreindre les valeurs acceptées à un ensemble fini."
      },
      {
        q: "Que signifie 'void' comme type de retour d'une fonction ?",
        opts: [
          "La fonction retourne null",
          "La fonction retourne undefined",
          "La fonction ne doit pas retourner de valeur utilisable",
          "La fonction peut retourner n'importe quoi"
        ],
        correct: 2,
        expl: "'void' indique qu'on ne doit pas utiliser la valeur retournée. Techniquement, une fonction void peut retourner undefined, mais la valeur ne doit pas être consommée."
      },
      {
        q: "Comment TypeScript traite-t-il les variables non initialisées avec 'strictNullChecks' ?",
        opts: [
          "Elles ont automatiquement le type 'any'",
          "Elles ont automatiquement le type 'null'",
          "TypeScript génère une erreur si elles pourraient être undefined",
          "Elles sont initialisées à 0 ou ''"
        ],
        correct: 2,
        expl: "Avec strictNullChecks, TypeScript vérifie que les variables sont initialisées avant utilisation. Une variable declarée mais non assignée a le type 'T | undefined' et son usage direct est une erreur."
      }
    ]
  },
  T02: {
    label: "T02 — Interfaces & Types",
    color: "#3178c6",
    questions: [
      {
        q: "Quelle est la principale différence entre 'interface' et 'type' en TypeScript ?",
        opts: [
          "interface est plus rapide à compiler",
          "type peut définir des unions et intersections, interface peut être étendue par fusion de déclarations",
          "interface supporte les génériques, type non",
          "Il n'y a aucune différence pratique"
        ],
        correct: 1,
        expl: "La différence clé : 'type' peut créer des unions/intersections et est plus flexible. 'interface' supporte la fusion de déclarations (declaration merging) — utile pour augmenter des types existants."
      },
      {
        q: "Comment rendre une propriété optionnelle dans une interface ?",
        opts: [
          "name!: string",
          "name?: string",
          "name: string | undefined",
          "optional name: string"
        ],
        correct: 1,
        expl: "Le '?' après le nom de la propriété la rend optionnelle. 'name?: string' signifie que name peut être string ou absent (undefined). 'name: string | undefined' oblige à le déclarer."
      },
      {
        q: "Comment définir une index signature pour accepter des clés string dynamiques ?",
        opts: [
          "{ key: string: string }",
          "{ [key: string]: string }",
          "{ dynamic key: string }",
          "Map<string, string>"
        ],
        correct: 1,
        expl: "La syntaxe '[key: string]: string' définit une index signature. Elle permet d'avoir des propriétés avec des clés inconnues à l'avance mais d'un type connu."
      },
      {
        q: "Qu'est-ce qu'un discriminated union ?",
        opts: [
          "Une union avec des types primitifs uniquement",
          "Une union dont les membres partagent une propriété littérale commune pour le narrowing",
          "Une union de plus de 2 types",
          "Une union avec des interfaces uniquement"
        ],
        correct: 1,
        expl: "Un discriminated union est une union dont chaque membre a une propriété littérale commune (le discriminant). Ex: { type: 'circle', radius } | { type: 'square', side }. TypeScript utilise cette propriété pour narrower le type."
      },
      {
        q: "Comment étendre une interface en TypeScript ?",
        opts: [
          "interface B implements A",
          "interface B : A",
          "interface B extends A",
          "interface B inherits A"
        ],
        correct: 2,
        expl: "'extends' permet à une interface d'hériter d'une autre. interface Employee extends Person ajoute les propriétés de Person à Employee. On peut étendre plusieurs interfaces avec une virgule."
      },
      {
        q: "Qu'est-ce que l'intersection de types (&) ?",
        opts: [
          "Un type qui peut être l'un OU l'autre",
          "Un type qui doit satisfaire les deux types simultanément",
          "La même chose qu'extends",
          "Un opérateur bit-à-bit"
        ],
        correct: 1,
        expl: "L'intersection 'A & B' crée un type qui doit satisfaire à la fois A et B. Utile pour combiner des types : type AdminUser = User & Admin combine toutes les propriétés des deux."
      },
      {
        q: "Comment définir un type pour une fonction dans une interface ?",
        opts: [
          "greet: Function",
          "greet(name: string): string",
          "greet: (name: string) => string",
          "Les deux B et C sont corrects"
        ],
        correct: 3,
        expl: "Dans une interface, on peut déclarer une méthode avec 'greet(name: string): string' (notation méthode) ou 'greet: (name: string) => string' (notation propriété fonction). Les deux sont valides."
      },
      {
        q: "Qu'est-ce que la fusion de déclarations (declaration merging) ?",
        opts: [
          "Fusionner deux fichiers TypeScript en un",
          "Combiner plusieurs déclarations d'interface avec le même nom",
          "Importer plusieurs types dans un seul import",
          "Merger des branches git"
        ],
        correct: 1,
        expl: "Si deux interfaces ont le même nom, TypeScript les fusionne automatiquement. Utilisé pour augmenter des types de bibliothèques (ex: ajouter user à Express.Request)."
      },
      {
        q: "Comment rendre toutes les propriétés d'une interface readonly ?",
        opts: [
          "Ajouter 'const' devant chaque propriété",
          "Utiliser Readonly<MonInterface>",
          "Ajouter 'final' devant l'interface",
          "Utiliser interface readonly MonInterface"
        ],
        correct: 1,
        expl: "L'utility type Readonly<T> transforme toutes les propriétés de T en readonly. On peut aussi ajouter 'readonly' devant chaque propriété manuellement."
      },
      {
        q: "Quelle syntaxe permet un type littéral de template ?",
        opts: [
          "`${string}Id`",
          "string + 'Id'",
          "Template<string, 'Id'>",
          "concat<string, 'Id'>"
        ],
        correct: 0,
        expl: "Les template literal types utilisent la syntaxe backtick : `${string}Id` représente n'importe quelle chaîne terminant par 'Id'. Ex: type EventName = `on${string}` accepte 'onClick', 'onChange', etc."
      }
    ]
  },
  T03: {
    label: "T03 — Fonctions & Génériques",
    color: "#3178c6",
    questions: [
      {
        q: "Comment déclarer une fonction générique en TypeScript ?",
        opts: [
          "function identity(arg: any): any",
          "function identity<T>(arg: T): T",
          "function identity[T](arg: T): T",
          "generic function identity(arg: T): T"
        ],
        correct: 1,
        expl: "Les génériques utilisent la syntaxe '<T>' après le nom de la fonction. T est un paramètre de type qui sera inféré ou précisé à l'appel : identity<string>('hello') ou identity('hello')."
      },
      {
        q: "Que signifie '<T extends object>' dans un générique ?",
        opts: [
          "T doit hériter d'object",
          "T doit être assignable à object (ne peut pas être primitif)",
          "T ne peut être que {} vide",
          "T doit implémenter l'interface object"
        ],
        correct: 1,
        expl: "'T extends object' est une contrainte de type : T doit être assignable à 'object', ce qui exclut les primitifs (string, number, boolean). Cela permet d'accéder aux propriétés de T en sécurité."
      },
      {
        q: "Qu'est-ce que la surcharge de fonctions (function overloading) ?",
        opts: [
          "Avoir plusieurs fonctions avec le même nom dans différents fichiers",
          "Déclarer plusieurs signatures pour une même fonction qui gère différents types",
          "Remplacer une méthode dans une sous-classe",
          "Appeler une fonction avec trop d'arguments"
        ],
        correct: 1,
        expl: "La surcharge permet à une fonction d'avoir plusieurs signatures. On déclare les variantes puis une implémentation qui les gère toutes. TypeScript vérifie que l'implémentation est compatible."
      },
      {
        q: "Que fait Partial<T> ?",
        opts: [
          "Rend toutes les propriétés de T requises",
          "Rend toutes les propriétés de T readonly",
          "Rend toutes les propriétés de T optionnelles",
          "Supprime certaines propriétés de T"
        ],
        correct: 2,
        expl: "Partial<T> transforme toutes les propriétés de T en optionnelles. Équivalent à { [K in keyof T]?: T[K] }. Utile pour les mises à jour partielles d'objets."
      },
      {
        q: "Quelle est la différence entre Pick<T, K> et Omit<T, K> ?",
        opts: [
          "Pick garde les propriétés K, Omit les retire",
          "Omit garde les propriétés K, Pick les retire",
          "Il n'y a pas de différence",
          "Pick est pour les interfaces, Omit pour les types"
        ],
        correct: 0,
        expl: "Pick<T, K> crée un type avec seulement les propriétés listées dans K. Omit<T, K> crée un type sans les propriétés listées dans K. Ils sont complémentaires."
      },
      {
        q: "Comment typer une fonction callback passée en paramètre ?",
        opts: [
          "callback: function",
          "callback: () => void",
          "callback: Function",
          "callback: any"
        ],
        correct: 1,
        expl: "On type les callbacks avec la notation flèche : '(param: Type) => ReturnType'. '() => void' pour un callback sans paramètre ni valeur de retour utile. 'Function' est trop permissif."
      },
      {
        q: "Que retourne ReturnType<T> ?",
        opts: [
          "Le type des paramètres de la fonction T",
          "Le type de retour de la fonction T",
          "Le type 'never' si T ne retourne rien",
          "Le type 'void' pour toutes les fonctions"
        ],
        correct: 1,
        expl: "ReturnType<T> extrait le type de retour d'une fonction. ReturnType<typeof maFonction> est utile pour typer des variables qui recevront le résultat sans dupliquer les types."
      },
      {
        q: "Comment contraindre un générique à avoir une propriété 'length' ?",
        opts: [
          "<T extends { length: number }>",
          "<T has length>",
          "<T where length>",
          "<T: Lengthable>"
        ],
        correct: 0,
        expl: "La contrainte structurelle '<T extends { length: number }>' assure que T a une propriété length de type number. TypeScript utilise le duck typing — pas besoin d'interface nommée."
      },
      {
        q: "Que fait Record<K, V> ?",
        opts: [
          "Enregistre des données en base",
          "Crée un objet avec des clés de type K et des valeurs de type V",
          "Transforme un tableau en objet",
          "Crée un Map TypeScript"
        ],
        correct: 1,
        expl: "Record<K, V> est équivalent à { [key in K]: V }. Utile pour créer des dictionnaires typés : Record<string, User> ou Record<'admin'|'user', Permission[]>."
      },
      {
        q: "Qu'est-ce que le type Parameters<T> ?",
        opts: [
          "Le nombre de paramètres d'une fonction",
          "Un tuple contenant les types des paramètres de la fonction T",
          "Les paramètres génériques de T",
          "Les paramètres optionnels uniquement"
        ],
        correct: 1,
        expl: "Parameters<T> retourne un tuple des types des paramètres. Parameters<(a: string, b: number) => void> donne [string, number]. Utile pour wrapper des fonctions existantes."
      }
    ]
  },
  T04: {
    label: "T04 — Classes & POO",
    color: "#3178c6",
    questions: [
      {
        q: "Que signifie le modificateur 'protected' ?",
        opts: [
          "Accessible seulement dans la classe elle-même",
          "Accessible dans la classe et ses sous-classes",
          "Accessible partout",
          "Accessible seulement dans le même fichier"
        ],
        correct: 1,
        expl: "'protected' permet l'accès à la propriété/méthode dans la classe elle-même ET dans les classes qui en héritent (sous-classes). 'private' est strictement interne à la classe."
      },
      {
        q: "Qu'est-ce qu'une 'parameter property' en TypeScript ?",
        opts: [
          "Un paramètre avec une valeur par défaut",
          "Un paramètre de constructeur qui déclare et initialise automatiquement une propriété de classe",
          "Une propriété calculée dynamiquement",
          "Un paramètre optionnel"
        ],
        correct: 1,
        expl: "constructor(public name: string) déclare ET initialise this.name en une seule ligne. Sans cette syntaxe, il faudrait : déclarer la propriété, puis faire this.name = name dans le corps."
      },
      {
        q: "Comment empêcher l'instanciation directe d'une classe tout en permettant l'héritage ?",
        opts: [
          "Utiliser 'sealed class'",
          "Rendre le constructeur private",
          "Utiliser 'abstract class'",
          "Implémenter une interface"
        ],
        correct: 2,
        expl: "'abstract class' ne peut pas être instanciée directement (new Shape() est interdit) mais peut être étendue. Elle peut contenir des méthodes abstraites que les sous-classes doivent implémenter."
      },
      {
        q: "Quelle est la différence entre 'extends' et 'implements' pour une classe ?",
        opts: [
          "'extends' hérite d'une classe, 'implements' vérifie qu'une interface est respectée",
          "'extends' est pour les interfaces, 'implements' pour les classes",
          "Aucune différence",
          "'implements' hérite du code, 'extends' hérite des types"
        ],
        correct: 0,
        expl: "'extends' hérite d'une classe (code ET types). 'implements' indique qu'une classe satisfait le contrat d'une interface (types seulement, pas d'héritage de code). On peut implémenter plusieurs interfaces."
      },
      {
        q: "Que fait 'super()' dans une sous-classe ?",
        opts: [
          "Accède aux méthodes statiques du parent",
          "Appelle le constructeur de la classe parente",
          "Crée une instance de la classe parente",
          "Rend la classe publique"
        ],
        correct: 1,
        expl: "'super()' appelle le constructeur de la classe parente. Il est OBLIGATOIRE dans le constructeur d'une sous-classe et doit être appelé AVANT d'accéder à 'this'."
      },
      {
        q: "Comment créer un getter en TypeScript ?",
        opts: [
          "function getAge() { return this._age; }",
          "get age() { return this._age; }",
          "getter age(): number { return this._age; }",
          "@getter age: number"
        ],
        correct: 1,
        expl: "La syntaxe 'get nomPropriété() {}' définit un getter. Il s'utilise comme une propriété : instance.age (sans parenthèses). Le setter utilise 'set nomPropriété(val) {}'."
      },
      {
        q: "Quand utiliser une méthode ou propriété 'static' ?",
        opts: [
          "Quand on veut empêcher l'héritage",
          "Quand la méthode appartient à la classe, pas à une instance spécifique",
          "Quand la méthode doit être privée",
          "Quand la méthode est asynchrone"
        ],
        correct: 1,
        expl: "'static' signifie que la méthode/propriété appartient à la classe elle-même, pas aux instances. Appelée via ClassName.method(). Pas d'accès à 'this' (pas d'instance). Utile pour les factories, helpers, constants."
      },
      {
        q: "Quel design pattern utilise un constructeur 'private' et une méthode static 'getInstance()' ?",
        opts: ["Factory", "Observer", "Singleton", "Strategy"],
        correct: 2,
        expl: "Le Singleton garantit qu'une classe n'a qu'une seule instance. Le constructeur private empêche 'new', et getInstance() retourne l'instance unique, la créant si elle n'existe pas encore."
      },
      {
        q: "Comment déclarer une propriété readonly dans une classe ?",
        opts: [
          "const name: string",
          "final name: string",
          "readonly name: string",
          "immutable name: string"
        ],
        correct: 2,
        expl: "'readonly' empêche la réassignation après l'initialisation. La propriété peut être définie dans la déclaration ou dans le constructeur, mais jamais modifiée ensuite."
      },
      {
        q: "Combien d'interfaces une classe peut-elle implémenter ?",
        opts: [
          "Une seule",
          "Au maximum deux",
          "Autant qu'on veut",
          "Dépend du nombre de méthodes"
        ],
        correct: 2,
        expl: "Une classe peut implémenter autant d'interfaces qu'on veut : 'class Foo implements Bar, Baz, Qux'. Elle doit respecter le contrat de toutes les interfaces listées."
      }
    ]
  },
  T05: {
    label: "T05 — Types Avancés",
    color: "#3178c6",
    questions: [
      {
        q: "Que fait 'keyof T' ?",
        opts: [
          "Retourne le nombre de propriétés de T",
          "Retourne l'union des noms de propriétés de T",
          "Retourne les valeurs de T",
          "Vérifie si T a une clé donnée"
        ],
        correct: 1,
        expl: "'keyof T' retourne l'union des noms (clés) de toutes les propriétés de T. Pour { a: number; b: string }, keyof T donne 'a' | 'b'. Utilisé dans les mapped types et les contraintes génériques."
      },
      {
        q: "Quelle est la syntaxe d'un mapped type ?",
        opts: [
          "{ map(K in T): T[K] }",
          "{ [K in keyof T]: T[K] }",
          "{ for K in T: T[K] }",
          "Map<keyof T, T[keyof T]>"
        ],
        correct: 1,
        expl: "'{ [K in keyof T]: T[K] }' itère sur chaque clé K de T et définit le type de la propriété. C'est la base de Partial, Readonly, Required. On peut transformer le type avec '?:' ou '-?:'."
      },
      {
        q: "Comment s'écrit un conditional type ?",
        opts: [
          "if T extends U then X else Y",
          "T extends U ? X : Y",
          "T is U ? X : Y",
          "T : U => X | Y"
        ],
        correct: 1,
        expl: "La syntaxe ternaire 'T extends U ? X : Y' : si T est assignable à U, le type est X, sinon Y. Ex: type IsString<T> = T extends string ? true : false."
      },
      {
        q: "À quoi sert 'infer' dans un conditional type ?",
        opts: [
          "À définir le type d'une variable locale",
          "À extraire et capturer un type depuis une position",
          "À inférer automatiquement le type générique",
          "À forcer un type spécifique"
        ],
        correct: 1,
        expl: "'infer' capture un type dans une position lors d'un conditional type. Ex: T extends Promise<infer R> ? R : never extrait le type R résolu par la Promise."
      },
      {
        q: "Que retourne 'typeof config' quand config est un objet ?",
        opts: [
          "Toujours 'object' (le typeof JS)",
          "Le type TypeScript précis de config avec toutes ses propriétés",
          "Le constructeur de config",
          "Une string décrivant config"
        ],
        correct: 1,
        expl: "Dans une annotation de type, 'typeof config' retourne le type TypeScript précis de config — pas le typeof JS runtime. Utile pour capturer le type d'une valeur existante sans la redéfinir."
      },
      {
        q: "Comment déclarer un user-defined type guard ?",
        opts: [
          "function isString(val: unknown): bool",
          "function isString(val: unknown): val is string",
          "function isString(val: unknown): typeof string",
          "function isString(val: unknown): assert string"
        ],
        correct: 1,
        expl: "'val is string' est un prédicat de type. TypeScript utilise ce retour pour narrower automatiquement le type dans le bloc if. Sans 'is', TS ne saurait pas que val est string après la vérification."
      },
      {
        q: "Que fait Exclude<T, U> ?",
        opts: [
          "Exclut les propriétés de T présentes dans U",
          "Retire de l'union T les types assignables à U",
          "Empêche T d'étendre U",
          "Supprime les propriétés undefined de T"
        ],
        correct: 1,
        expl: "Exclude<T, U> retire de l'union T les membres assignables à U. Exclude<string | number | boolean, boolean> donne string | number. C'est un conditional type distributif."
      },
      {
        q: "Que produit 'type EventName = `on${string}`' ?",
        opts: [
          "Une erreur de syntaxe",
          "Le type exact 'onstring'",
          "Un type template littéral acceptant toute chaîne commençant par 'on'",
          "Le type union 'on' | string"
        ],
        correct: 2,
        expl: "Les template literal types fonctionnent comme les template strings JS mais au niveau des types. `on${string}` accepte 'onClick', 'onFocus', 'onChange', etc. — toute chaîne préfixée par 'on'."
      },
      {
        q: "Que fait Awaited<Promise<string>> ?",
        opts: [
          "Retourne Promise<string>",
          "Retourne string",
          "Retourne void",
          "Retourne undefined"
        ],
        correct: 1,
        expl: "Awaited<T> déplie les Promises pour obtenir le type résolu. Awaited<Promise<string>> donne string. Awaited<Promise<Promise<number>>> donne aussi number (dépilement récursif)."
      },
      {
        q: "Qu'est-ce que NonNullable<T> ?",
        opts: [
          "Rend toutes les propriétés non-nullables",
          "Retire null et undefined de T",
          "Force T à être un objet non vide",
          "Equivalent à Required<T>"
        ],
        correct: 1,
        expl: "NonNullable<T> retire null et undefined de T. NonNullable<string | null | undefined> donne string. Implémenté comme T extends null | undefined ? never : T."
      }
    ]
  },
  T06: {
    label: "T06 — Config & Modules",
    color: "#3178c6",
    questions: [
      {
        q: "Que fait l'option 'strict: true' dans tsconfig.json ?",
        opts: [
          "Active seulement strictNullChecks",
          "Active seulement noImplicitAny",
          "Active un ensemble de vérifications strictes incluant strictNullChecks et noImplicitAny",
          "Rend tous les types obligatoires"
        ],
        correct: 2,
        expl: "'strict: true' est un raccourci qui active plusieurs options : strictNullChecks, noImplicitAny, strictFunctionTypes, strictPropertyInitialization, strictBindCallApply, etc."
      },
      {
        q: "Quel est l'effet de 'strictNullChecks' ?",
        opts: [
          "Interdit l'utilisation de null dans le code",
          "null et undefined ne sont plus assignables aux autres types sans le dire explicitement",
          "Rend tous les paramètres obligatoires",
          "Génère une erreur à chaque valeur nullable"
        ],
        correct: 1,
        expl: "Avec strictNullChecks, 'null' n'est plus assignable à 'string'. Il faut écrire 'string | null' explicitement. Cela force à gérer les cas nullables et évite les null pointer exceptions."
      },
      {
        q: "À quoi sert 'outDir' dans tsconfig.json ?",
        opts: [
          "Spécifie le dossier source des fichiers .ts",
          "Spécifie le dossier de sortie des fichiers .js compilés",
          "Spécifie le dossier des types",
          "Spécifie le dossier des modules node_modules"
        ],
        correct: 1,
        expl: "'outDir' définit où sont placés les fichiers .js compilés. 'rootDir' définit le dossier source. Sans outDir, les .js sont générés à côté des .ts, ce qui encombre le projet."
      },
      {
        q: "Qu'est-ce que 'import type' ?",
        opts: [
          "Un import qui charge uniquement le runtime",
          "Un import qui n'inclut que les déclarations de types, effacé à la compilation",
          "Un import asynchrone de types",
          "Un alias d'import"
        ],
        correct: 1,
        expl: "'import type' importe uniquement les types TypeScript. Ces imports sont entièrement effacés lors de la compilation et n'apparaissent pas dans le JS généré — évitant des imports circulaires et améliorant les performances."
      },
      {
        q: "À quoi servent les fichiers '.d.ts' ?",
        opts: [
          "Contiennent le code TypeScript compilé",
          "Contiennent uniquement les déclarations de types pour typer du code JS",
          "Sont des fichiers de configuration TypeScript",
          "Sont des fichiers de tests TypeScript"
        ],
        correct: 1,
        expl: "Les .d.ts (declaration files) contiennent uniquement des déclarations de types, sans code runtime. Ils permettent à TypeScript de typer des bibliothèques JS existantes sans les modifier."
      },
      {
        q: "Comment configurer des alias de chemins dans tsconfig.json ?",
        opts: [
          "aliases: { '@': './src' }",
          "paths: { '@/*': ['./src/*'] }",
          "resolve: { alias: { '@': './src' } }",
          "moduleNameMapper: { '^@/(.*)$': './src/$1' }"
        ],
        correct: 1,
        expl: "'paths' dans tsconfig configure les alias. '@/*': ['./src/*'] permet d'écrire import Button from '@/components/Button'. Les bundlers (Vite, Webpack) doivent aussi être configurés séparément."
      },
      {
        q: "Comment installer les types pour une bibliothèque JS (ex: lodash) ?",
        opts: [
          "npm install lodash --types",
          "npm install @types/lodash --save-dev",
          "npm install lodash.d.ts",
          "Les types sont inclus automatiquement"
        ],
        correct: 1,
        expl: "Les types DefinitelyTyped sont dans le scope '@types'. npm install @types/lodash --save-dev installe les types en devDependency. TypeScript les détecte automatiquement."
      },
      {
        q: "Que génère 'declaration: true' dans tsconfig.json ?",
        opts: [
          "Les commentaires JSDoc dans le code compilé",
          "Les fichiers .d.ts correspondant aux .ts compilés",
          "Les types des modules node_modules",
          "Un fichier de documentation"
        ],
        correct: 1,
        expl: "'declaration: true' génère automatiquement les .d.ts à côté des .js compilés. Indispensable si votre package TypeScript est publié sur npm et utilisé par d'autres projets."
      },
      {
        q: "Comment ajouter des types pour une bibliothèque sans types dans un fichier .d.ts ?",
        opts: [
          "extend module 'nom-lib'",
          "declare module 'nom-lib' { ... }",
          "types module 'nom-lib' { ... }",
          "augment 'nom-lib' { ... }"
        ],
        correct: 1,
        expl: "'declare module nom-lib' permet d'ajouter des types pour une bibliothèque. On peut aussi augmenter des types existants (ex: ajouter 'user' à Express.Request via declaration merging)."
      },
      {
        q: "Quelle option tsconfig contrôle la syntaxe JavaScript générée ?",
        opts: [
          "lib",
          "target",
          "module",
          "syntax"
        ],
        correct: 1,
        expl: "'target' contrôle la syntaxe JS générée : ES5 pour la compatibilité IE, ES2022 pour le JS moderne. 'lib' contrôle les types disponibles (DOM, Promise). 'module' contrôle le système de modules."
      }
    ]
  },
  T07: {
    label: "T07 — TypeScript + React",
    color: "#3178c6",
    questions: [
      {
        q: "Quel type utiliser pour les 'children' d'un composant React ?",
        opts: [
          "React.Child",
          "React.Element",
          "React.ReactNode",
          "React.JSX"
        ],
        correct: 2,
        expl: "React.ReactNode est le type le plus large pour children : JSX, string, number, null, undefined, array. C'est le type standard pour tout ce qui peut être rendu par React."
      },
      {
        q: "Comment typer useState pour un User ou null ?",
        opts: [
          "useState(null as User)",
          "useState<User | null>(null)",
          "useState<User>(null)",
          "useState<Nullable<User>>(null)"
        ],
        correct: 1,
        expl: "Le générique de useState précise le type : useState<User | null>(null) — l'état peut être User ou null. Sans générique, TS infèrerait 'null' uniquement et setUser(user) serait une erreur."
      },
      {
        q: "Quel est le type d'un événement onChange sur un <input> ?",
        opts: [
          "Event",
          "React.InputEvent",
          "React.SyntheticEvent",
          "React.ChangeEvent<HTMLInputElement>"
        ],
        correct: 3,
        expl: "React.ChangeEvent<HTMLInputElement> est le type de l'événement onChange sur un input. e.target.value est alors typé string. Pour un select, utiliser ChangeEvent<HTMLSelectElement>."
      },
      {
        q: "Comment typer useRef pour référencer un élément input ?",
        opts: [
          "useRef<HTMLElement>(null)",
          "useRef<HTMLInputElement>(null)",
          "useRef<InputRef>(null)",
          "useRef<Ref<HTMLInputElement>>(null)"
        ],
        correct: 1,
        expl: "useRef<HTMLInputElement>(null) retourne RefObject<HTMLInputElement>. .current peut être null avant le montage. Il faut utiliser ref.current?.focus() avec optional chaining."
      },
      {
        q: "Comment créer un Context API correctement typé ?",
        opts: [
          "createContext({})",
          "createContext<T>(defaultValue)",
          "createContext<T | null>(null)",
          "useContext<T>()"
        ],
        correct: 2,
        expl: "createContext<T | null>(null) — on passe null comme valeur initiale. Dans le custom hook, on vérifie ctx !== null avant de le retourner, ce qui garantit le type T sans undefined."
      },
      {
        q: "Quelle est la syntaxe pour typer les props d'un composant fonctionnel ?",
        opts: [
          "const Comp: React.FC<Props> = (props) => ...",
          "const Comp = (props: Props): React.ReactElement => ...",
          "const Comp = ({ title }: Props) => ...",
          "Toutes les syntaxes ci-dessus sont valides"
        ],
        correct: 3,
        expl: "Les trois syntaxes sont valides : React.FC<Props>, annotation directe (Props): ReactElement, ou destructuring typé. Aujourd'hui on préfère souvent éviter React.FC (il imposait children avant React 18)."
      },
      {
        q: "Quel est le type de l'événement onSubmit d'un formulaire ?",
        opts: [
          "React.SubmitEvent",
          "React.FormEvent<HTMLFormElement>",
          "React.SyntheticEvent<HTMLFormElement>",
          "React.MouseEvent<HTMLFormElement>"
        ],
        correct: 1,
        expl: "React.FormEvent<HTMLFormElement> est le type de onSubmit. On appelle e.preventDefault() pour éviter le rechargement. Pour les mutations de données, on accède aux champs via les refs ou FormData."
      },
      {
        q: "Comment typer un custom hook générique useFetch<T> ?",
        opts: [
          "Il retourne any",
          "Il retourne FetchState<T> avec data: T | null, loading: boolean, error: string | null",
          "Il retourne Promise<T>",
          "Il retourne T directement"
        ],
        correct: 1,
        expl: "Un custom hook useFetch<T> retourne { data: T | null, loading: boolean, error: string | null }. Le T est inféré à l'usage : useFetch<User[]>('/api/users') retourne { data: User[] | null, ... }."
      },
      {
        q: "Quel est le type d'un événement onClick sur un bouton ?",
        opts: [
          "React.Event<HTMLButtonElement>",
          "React.ClickEvent<HTMLButtonElement>",
          "React.MouseEvent<HTMLButtonElement>",
          "React.ButtonEvent"
        ],
        correct: 2,
        expl: "React.MouseEvent<HTMLButtonElement> est le type de onClick. currentTarget est l'élément avec l'handler, target peut être un élément enfant. e.currentTarget.disabled, e.clientX, e.button sont disponibles."
      },
      {
        q: "Comment typer useReducer avec une discriminated union pour les actions ?",
        opts: [
          "useReducer<State, Action>(reducer, initialState)",
          "useReducer(reducer as Reducer<State, Action>, initialState)",
          "Les types sont inférés automatiquement depuis le reducer",
          "useReducer<Reducer<State, Action>>(reducer, initialState)"
        ],
        correct: 2,
        expl: "TypeScript infère les types de useReducer depuis la signature du reducer. Si reducer est typé (state: State, action: Action): State, useReducer le détecte. Avec une discriminated union pour Action, chaque case est typé précisément."
      }
    ]
  },
  T08: {
    label: "T08 — TypeScript + Node.js",
    color: "#3178c6",
    questions: [
      {
        q: "Pourquoi installer '@types/node' dans un projet TypeScript Node.js ?",
        opts: [
          "Pour compiler TypeScript en JavaScript",
          "Pour avoir les types des modules natifs Node.js (fs, path, process...)",
          "Pour activer ES modules dans Node.js",
          "Pour installer tsx automatiquement"
        ],
        correct: 1,
        expl: "@types/node fournit les types pour les modules Node.js natifs. Sans lui, TS ne reconnaît pas process.env, require, __dirname, Buffer, etc."
      },
      {
        q: "Quel est le type générique d'une Request Express ?",
        opts: [
          "Request<Params, ResBody, ReqBody, Query>",
          "Request<Body, Params>",
          "ExpressRequest<T>",
          "Request<T>"
        ],
        correct: 0,
        expl: "Request<Params, ResBody, ReqBody, Query> permet de préciser les types des paramètres URL, du body de la réponse, du body de la requête et des query strings. Ex: Request<{ id: string }, {}, CreateUserDto>."
      },
      {
        q: "Quel outil permet d'exécuter directement des fichiers .ts avec Node.js ?",
        opts: [
          "tsc --run",
          "node --ts",
          "tscript",
          "tsx ou ts-node"
        ],
        correct: 3,
        expl: "tsx (basé sur esbuild, rapide) ou ts-node (officiel) permettent d'exécuter les .ts directement sans étape de compilation. tsx est recommandé en développement pour sa vitesse."
      },
      {
        q: "Comment extraire le type TypeScript d'un schéma Zod ?",
        opts: [
          "ZodType<typeof Schema>",
          "Schema.type",
          "typeof Schema",
          "z.infer<typeof Schema>"
        ],
        correct: 3,
        expl: "z.infer<typeof Schema> extrait le type TypeScript du schéma Zod. Évite de dupliquer les définitions : une seule source de vérité pour la validation runtime ET les types compile-time."
      },
      {
        q: "Comment augmenter le type Express.Request pour ajouter 'user' ?",
        opts: [
          "Modifier directement @types/express",
          "declare namespace Express { interface Request { user?: User } }",
          "interface Request extends ExpressRequest { user?: User }",
          "type ExtendedRequest = Request & { user?: User }"
        ],
        correct: 1,
        expl: "'declare namespace Express' + 'interface Request' permet d'augmenter Express.Request. Grâce au declaration merging, user est disponible sur req dans tous les middlewares sans cast."
      },
      {
        q: "Quel est le type du paramètre 'next' dans un middleware Express ?",
        opts: [
          "() => void",
          "NextFunction",
          "Function",
          "Express.Next"
        ],
        correct: 1,
        expl: "NextFunction est le type fourni par @types/express. Le middleware appelle next() pour passer la main ou next(error) pour déclencher le gestionnaire d'erreurs Express."
      },
      {
        q: "Comment Prisma génère-t-il les types TypeScript ?",
        opts: [
          "Manuellement en éditant @prisma/client",
          "Avec un plugin TypeScript",
          "Automatiquement depuis prisma/schema.prisma après 'prisma generate'",
          "En important les types depuis la base de données"
        ],
        correct: 2,
        expl: "Prisma génère les types TypeScript depuis le schéma schema.prisma lors de 'npx prisma generate'. Les types (User, Post, etc.) sont dans @prisma/client et sont toujours synchronisés avec le schéma."
      },
      {
        q: "Comment convertir une variable d'environnement string en number avec Zod ?",
        opts: [
          "z.number()",
          "z.string().number()",
          "z.coerce.number()",
          "z.parse.number()"
        ],
        correct: 2,
        expl: "z.coerce.number() tente de convertir la valeur en number. Indispensable pour les variables d'environnement qui sont TOUJOURS des strings : PORT='3000' devient 3000 (number)."
      },
      {
        q: "Comment extraire le type de retour d'un appel Prisma ?",
        opts: [
          "PrismaType<'user.findUnique'>",
          "ReturnType<typeof prisma.user.findUnique>",
          "Prisma.UserResult",
          "typeof User"
        ],
        correct: 1,
        expl: "ReturnType<typeof prisma.user.findUnique> extrait le type de retour. Utile pour typer les fonctions qui wrappent les appels Prisma sans dupliquer les types qui peuvent être complexes."
      },
      {
        q: "Quel est le type de process.env en TypeScript ?",
        opts: [
          "{ [key: string]: string }",
          "{ [key: string]: string | undefined }",
          "Record<string, string>",
          "NodeJS.ProcessEnv"
        ],
        correct: 1,
        expl: "process.env est de type { [key: string]: string | undefined } — toutes les valeurs peuvent être undefined. C'est pourquoi on utilise Zod pour valider et forcer les types des variables d'environnement."
      }
    ]
  },
  TFINAL: {
    label: "Quiz Final — TypeScript Complet",
    color: "#3178c6",
    questions: [
      {
        q: "Dans quel cas doit-on absolument utiliser 'unknown' plutôt que 'any' ?",
        opts: [
          "Quand la valeur vient d'une API externe et qu'on ne connaît pas son type",
          "Quand la valeur est un objet complexe",
          "Quand la valeur peut être null",
          "'any' et 'unknown' sont interchangeables"
        ],
        correct: 0,
        expl: "'unknown' est obligatoire quand on veut forcer la vérification de type. Avec 'any', TypeScript désactive toute vérification. Avec 'unknown', on doit vérifier le type (typeof, instanceof) avant d'utiliser la valeur."
      },
      {
        q: "Quelle syntaxe TypeScript permet de créer un type 'API events' comme 'getUserById' | 'createUser' | 'deleteUser' ?",
        opts: [
          "type ApiEvent = string",
          "type ApiEvent = 'getUser' | 'createUser' | 'deleteUser'",
          "type ApiEvent = `${Method}${Capitalize<Entity>}`",
          "type ApiEvent = ApiMethod + ApiEntity"
        ],
        correct: 2,
        expl: "Les template literal types permettent de combiner des unions : type Method = 'get'|'create'|'delete'; type Entity = 'User'|'Post'; type ApiEvent = `${Method}${Capitalize<Entity>}` génère toutes les combinaisons."
      },
      {
        q: "Comment combiner l'avantage des interfaces (merging) et des types (unions) ?",
        opts: [
          "Ce n'est pas possible, il faut choisir l'un ou l'autre",
          "Définir les structures avec interface, créer des unions avec type",
          "Utiliser uniquement type pour tout",
          "Utiliser uniquement interface pour tout"
        ],
        correct: 1,
        expl: "Bonne pratique : utiliser 'interface' pour les structures d'objets (bénéficie du merging, meilleur pour OOP) et 'type' pour les unions, intersections et aliases de types complexes."
      },
      {
        q: "Dans un projet React+TypeScript, comment typer les erreurs dans un ErrorBoundary ?",
        opts: [
          "error: any",
          "error: Error",
          "error: unknown",
          "error: string"
        ],
        correct: 2,
        expl: "Depuis TypeScript 4.0 avec 'useUnknownInCatchVariables' (activé par strict), les variables catch sont 'unknown'. Il faut vérifier avec 'error instanceof Error' avant d'accéder à error.message."
      },
      {
        q: "Quel est l'avantage de Prisma vs un ORM sans types générés ?",
        opts: [
          "Prisma est plus rapide",
          "Les types sont automatiquement synchronisés avec le schéma de base de données",
          "Prisma supporte plus de bases de données",
          "Prisma génère automatiquement les migrations"
        ],
        correct: 1,
        expl: "Prisma génère les types TypeScript depuis le schéma. Tout changement de schéma (nouvelle colonne, type modifié) est immédiatement reflété dans les types — le compilateur signale les ruptures de contrat."
      },
      {
        q: "Comment créer un type 'deep readonly' en TypeScript ?",
        opts: [
          "Readonly<T>",
          "DeepReadonly<T>",
          "type DeepReadonly<T> = { readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K] }",
          "readonly T"
        ],
        correct: 2,
        expl: "Readonly<T> n'est pas récursif — il ne rend readonly que le premier niveau. Pour un deep readonly, on crée un mapped type récursif : si la propriété est un object, on applique DeepReadonly récursivement."
      },
      {
        q: "Dans une architecture Node.js avec TypeScript, où placer les types partagés ?",
        opts: [
          "Dans chaque fichier qui les utilise",
          "Dans un dossier 'types/' ou 'src/types/' avec des fichiers .ts exportant les interfaces",
          "Dans package.json sous 'types'",
          "Uniquement dans les fichiers .d.ts"
        ],
        correct: 1,
        expl: "Bonne pratique : créer un dossier 'types/' ou 'src/types/' centralisé. Les types partagés (DTOs, responses API, entités) y sont définis et exportés. Cela évite les imports circulaires et facilite la maintenance."
      },
      {
        q: "Comment s'assurer qu'un switch/case couvre tous les cas d'un discriminated union ?",
        opts: [
          "Utiliser un lint rule",
          "Compter manuellement les cas",
          "Ajouter un default case avec 'const exhaustive: never = value' pour détecter les cas manqués",
          "TypeScript le vérifie automatiquement"
        ],
        correct: 2,
        expl: "Le pattern 'exhaustive check' : dans le default case, assigner la valeur à 'never'. Si un nouveau membre est ajouté à l'union sans mettre à jour le switch, TypeScript génère une erreur de type."
      },
      {
        q: "Quelle est la différence entre 'type assertion' (as) et 'type narrowing' ?",
        opts: [
          "Aucune différence",
          "L'assertion force un type sans vérification, le narrowing affine le type via des checks runtime",
          "L'assertion est sûre, le narrowing est dangereux",
          "L'assertion est pour les primitifs, le narrowing pour les objets"
        ],
        correct: 1,
        expl: "'as' force un type sans preuve — risqué si incorrect. Le narrowing (typeof, instanceof, discriminant) affine le type EN PROUVANT sa nature au runtime. Le narrowing est toujours préférable à 'as'."
      },
      {
        q: "Comment valider ET typer les variables d'environnement au démarrage de l'application Node.js ?",
        opts: [
          "process.env.PORT as string",
          "Utiliser un type assertion sur chaque variable",
          "Créer un schéma Zod pour process.env et le parser au démarrage",
          "Les variables d'environnement ne peuvent pas être validées"
        ],
        correct: 2,
        expl: "Pattern recommandé : créer un schéma Zod (avec z.coerce.number() pour les nombres), parser process.env au démarrage, exporter le résultat typé comme 'env'. Si une variable manque, l'app crashe avec un message clair."
      }
    ]
  }
};
