/* ═══════════════════════════════════════════════════════
   Formation Tailwind CSS — Données QCM
   7 modules × 10 questions + Quiz Final
   ═══════════════════════════════════════════════════════ */

const QUIZ_DATA = {

  T01: {
    module: '01-utility-first',
    title: 'Utility-First & Bases',
    questions: [
      {
        question: "Quelle philosophie caractérise Tailwind CSS ?",
        options: [
          "Composant-First : des composants prédéfinis prêts à l'emploi",
          "Utility-First : des classes de bas niveau combinées dans le HTML",
          "BEM : des conventions de nommage strictes",
          "CSS-in-JS : du style inline via JavaScript"
        ],
        correct: 1,
        explanation: "Tailwind est 'utility-first' : on combine des classes utilitaires de bas niveau (flex, p-4, text-blue-500) directement dans le HTML plutôt que d'utiliser des composants prédéfinis."
      },
      {
        question: "Quelle balise doit être ajoutée pour utiliser Tailwind via CDN ?",
        options: [
          "<link rel='stylesheet' href='https://cdn.tailwindcss.com/tailwind.min.css'>",
          "<script src='https://cdn.tailwindcss.com'></script>",
          "<style src='tailwindcss'></style>",
          "<meta name='tailwind' content='cdn'>"
        ],
        correct: 1,
        explanation: "Pour utiliser Tailwind via CDN, on ajoute <script src='https://cdn.tailwindcss.com'></script> dans le <head>. Note : le CDN n'est pas recommandé en production."
      },
      {
        question: "Que signifie 'mobile-first' dans Tailwind ?",
        options: [
          "Les styles sont appliqués uniquement sur mobile",
          "Sans préfixe, les styles s'appliquent à tous les écrans; les préfixes (sm:, md:) s'activent au-dessus d'une largeur",
          "Il faut toujours utiliser le préfixe 'mobile:' pour le mobile",
          "Tailwind ne supporte que les mobiles par défaut"
        ],
        correct: 1,
        explanation: "Mobile-first signifie que les classes sans préfixe s'appliquent à tous les écrans (donc d'abord au mobile), et les breakpoints sm:, md:, lg:, xl:, 2xl: s'activent quand la largeur dépasse leur seuil."
      },
      {
        question: "Quel est le préfixe Tailwind pour appliquer un style à partir de 768px ?",
        options: ["sm:", "md:", "lg:", "xl:"],
        correct: 1,
        explanation: "md: correspond à @media (min-width: 768px). Les breakpoints Tailwind : sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)."
      },
      {
        question: "Comment utiliser une valeur CSS arbitraire en Tailwind ?",
        options: [
          "tw-w-350px",
          "w-[350px]",
          "w-custom(350px)",
          "width:350px"
        ],
        correct: 1,
        explanation: "La notation entre crochets permet d'utiliser des valeurs arbitraires : w-[350px], bg-[#1a1a2e], text-[13px]. C'est l'une des fonctionnalités les plus puissantes du JIT."
      },
      {
        question: "Que fait la directive @apply dans le CSS Tailwind ?",
        options: [
          "Importe des fichiers CSS externes",
          "Applique des classes Tailwind à l'intérieur d'une règle CSS classique",
          "Désactive les styles Tailwind sur un élément",
          "Charge le CDN Tailwind automatiquement"
        ],
        correct: 1,
        explanation: "@apply permet de réutiliser des classes Tailwind dans du CSS personnalisé. Exemple : .btn { @apply px-4 py-2 bg-blue-500 text-white rounded; }"
      },
      {
        question: "Quel fichier contient les directives @tailwind base, components, utilities ?",
        options: [
          "tailwind.config.js",
          "Le fichier CSS d'entrée (input.css)",
          "package.json",
          "index.html"
        ],
        correct: 1,
        explanation: "Le fichier CSS d'entrée (souvent input.css ou globals.css) contient les trois directives : @tailwind base; @tailwind components; @tailwind utilities;"
      },
      {
        question: "Quelle commande Tailwind CLI génère le CSS final ?",
        options: [
          "npx tailwindcss build",
          "npx tailwindcss -i ./src/input.css -o ./dist/output.css",
          "npm run tailwind",
          "tailwind compile"
        ],
        correct: 1,
        explanation: "La commande CLI est : npx tailwindcss -i ./src/input.css -o ./dist/output.css [--watch]. Le flag --watch relance automatiquement à chaque modification."
      },
      {
        question: "Pourquoi le CDN Tailwind est-il déconseillé en production ?",
        options: [
          "Il ne supporte pas HTTPS",
          "Il génère un fichier CSS de 3Mo+ sans purge des classes non utilisées",
          "Il ne fonctionne qu'avec React",
          "Il est payant en production"
        ],
        correct: 1,
        explanation: "Le CDN Tailwind charge TOUTES les classes (~3-4Mo) sans purge. En production, le CLI Tailwind avec JIT génère uniquement les classes utilisées, résultant en quelques Ko."
      },
      {
        question: "Quelle propriété de tailwind.config.js indique les fichiers à analyser pour le purge ?",
        options: [
          "files",
          "content",
          "sources",
          "purge"
        ],
        correct: 1,
        explanation: "La propriété 'content' liste les fichiers que Tailwind doit analyser pour trouver les classes utilisées. Exemple : content: ['./src/**/*.{html,js,jsx,tsx}']"
      }
    ]
  },

  T02: {
    module: '02-espacement',
    title: 'Espacement & Tailles',
    questions: [
      {
        question: "Dans l'échelle Tailwind, à combien de pixels correspond p-4 ?",
        options: ["4px", "8px", "16px", "32px"],
        correct: 2,
        explanation: "p-4 = padding: 1rem = 16px. L'échelle Tailwind : 1 unité = 0.25rem = 4px. Donc p-4 = 4 × 4px = 16px."
      },
      {
        question: "Quelle classe centre un élément horizontalement ?",
        options: ["m-auto", "mx-auto", "ml-auto", "px-auto"],
        correct: 1,
        explanation: "mx-auto applique margin-left: auto et margin-right: auto, ce qui centre un élément dans son parent (si l'élément a une largeur définie)."
      },
      {
        question: "Quelle est la différence entre px-4 et p-4 ?",
        options: [
          "px-4 = padding-left uniquement; p-4 = padding partout",
          "px-4 = padding horizontal (left+right); p-4 = padding partout",
          "Aucune différence",
          "px-4 = padding en pixels; p-4 = padding en rem"
        ],
        correct: 1,
        explanation: "px-4 applique padding-left et padding-right (axe horizontal). py-4 applique padding-top et padding-bottom (axe vertical). p-4 applique les 4 côtés."
      },
      {
        question: "Comment créer une marge négative avec Tailwind ?",
        options: ["m-neg-4", "-m-4", "m-minus-4", "m--4"],
        correct: 1,
        explanation: "Les marges négatives s'écrivent avec un tiret avant la classe : -mt-4, -mx-8, etc. Elles génèrent des valeurs négatives comme margin-top: -1rem."
      },
      {
        question: "Quelle classe donne width: 100% ?",
        options: ["w-screen", "w-full", "w-auto", "w-100"],
        correct: 1,
        explanation: "w-full = width: 100% (par rapport au parent). w-screen = width: 100vw (par rapport au viewport). Ne pas les confondre !"
      },
      {
        question: "Quelle valeur de max-width est idéale pour la lisibilité du texte ?",
        options: ["max-w-4xl", "max-w-prose", "max-w-full", "max-w-lg"],
        correct: 1,
        explanation: "max-w-prose = max-width: 65ch, la longueur idéale de ligne pour la lisibilité selon les standards de typographie. Les autres valeurs sont en rem."
      },
      {
        question: "Quelle classe ajoute de l'espacement entre les enfants flex/grid sans margin ?",
        options: ["spacing-4", "gap-4", "between-4", "space-inside-4"],
        correct: 1,
        explanation: "gap-4 applique gap: 1rem sur un flex ou grid container. Il existe aussi gap-x-4 (colonne) et gap-y-4 (rangée)."
      },
      {
        question: "Que fait la classe h-screen ?",
        options: [
          "height: 100% du parent",
          "height: 100vh (pleine hauteur du viewport)",
          "height: 100px",
          "height: auto"
        ],
        correct: 1,
        explanation: "h-screen = height: 100vh. C'est souvent utilisé pour des hero sections ou des layouts plein écran. Pour une hauteur min, utilisez min-h-screen."
      },
      {
        question: "Comment exprimer une largeur de 50% avec Tailwind ?",
        options: ["w-50", "w-50%", "w-1/2", "w-half"],
        correct: 2,
        explanation: "Les fractions s'écrivent avec des barres obliques : w-1/2 (50%), w-1/3 (33.33%), w-2/3 (66.66%), w-3/4 (75%). La syntaxe w-50 n'existe pas."
      },
      {
        question: "Quelle classe Tailwind permet d'écrire width: calc(100% - 2rem) ?",
        options: [
          "w-calc(100%-2rem)",
          "w-[calc(100%-2rem)]",
          "w-calc-full-2",
          "w-minus-8"
        ],
        correct: 1,
        explanation: "Les expressions CSS complexes s'écrivent entre crochets avec la notation arbitraire : w-[calc(100%-2rem)]. Les espaces dans calc() doivent être remplacés par _ : w-[calc(100%_-_2rem)]."
      }
    ]
  },

  T03: {
    module: '03-flexbox-grid',
    title: 'Flexbox & Grid',
    questions: [
      {
        question: "Quelle classe active Flexbox sur un élément ?",
        options: ["flexbox", "flex", "display-flex", "d-flex"],
        correct: 1,
        explanation: "La classe 'flex' génère display: flex. Pour inline-flex, utilisez 'inline-flex'."
      },
      {
        question: "Comment centrer un élément verticalement et horizontalement dans un flex container ?",
        options: [
          "justify-center align-center",
          "flex items-center justify-center",
          "flex center-all",
          "flex-center"
        ],
        correct: 1,
        explanation: "items-center = align-items: center (axe transversal) et justify-center = justify-content: center (axe principal). Combinés, ils centrent dans les deux axes."
      },
      {
        question: "Quelle classe fait qu'un élément flex prend tout l'espace disponible ?",
        options: ["flex-grow", "flex-1", "flex-fill", "flex-expand"],
        correct: 1,
        explanation: "flex-1 génère flex: 1 1 0%, ce qui fait que l'élément grandit pour remplir l'espace disponible. grow génère seulement flex-grow: 1."
      },
      {
        question: "Que fait la classe 'shrink-0' sur un élément flex ?",
        options: [
          "L'élément grossit au survol",
          "L'élément ne rétrécit jamais, même si l'espace manque",
          "L'élément disparaît si l'espace est insuffisant",
          "Donne une largeur fixe de 0"
        ],
        correct: 1,
        explanation: "shrink-0 = flex-shrink: 0. Utile pour les sidebars ou avatars qui ne doivent pas rétrécir. Souvent combiné avec w-64 pour une largeur fixe."
      },
      {
        question: "Quelle classe crée une grille de 3 colonnes égales ?",
        options: [
          "flex flex-3",
          "grid grid-cols-3",
          "grid col-3",
          "columns-3"
        ],
        correct: 1,
        explanation: "grid grid-cols-3 génère display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));"
      },
      {
        question: "Comment faire qu'un élément de grille occupe 2 colonnes ?",
        options: [
          "grid-col-2",
          "col-span-2",
          "colspan-2",
          "col-wide-2"
        ],
        correct: 1,
        explanation: "col-span-2 génère grid-column: span 2 / span 2. Pour toutes les colonnes : col-span-full (grid-column: 1 / -1)."
      },
      {
        question: "Quelle classe change la direction d'un flex container en colonne ?",
        options: ["flex-vertical", "flex-col", "flex-column", "direction-col"],
        correct: 1,
        explanation: "flex-col génère flex-direction: column. flex-col-reverse inverse l'ordre. C'est très utilisé pour les layouts mobiles (puis md:flex-row pour le desktop)."
      },
      {
        question: "Que fait 'justify-between' dans un flex container ?",
        options: [
          "Centre tous les éléments",
          "Distribue l'espace entre les éléments (premier et dernier aux extrémités)",
          "Aligne à droite",
          "Espace uniforme autour des éléments"
        ],
        correct: 1,
        explanation: "justify-between = justify-content: space-between. Le premier item colle à gauche, le dernier à droite, et l'espace est distribué entre les autres."
      },
      {
        question: "Pourquoi ajouter min-w-0 sur un élément flex-1 qui contient du texte long ?",
        options: [
          "Pour limiter la largeur à 0",
          "Pour permettre au texte de se tronquer correctement (éviter l'overflow)",
          "Pour centrer le texte",
          "Pour activer le wrapping"
        ],
        correct: 1,
        explanation: "Sans min-w-0, un flex-1 ne peut pas rétrécir en dessous de la largeur naturelle de son contenu, causant un overflow. min-w-0 corrige ce comportement en permettant la troncature."
      },
      {
        question: "Quelle classe Tailwind correspond à order: 1 en CSS ?",
        options: ["flex-order-1", "order-1", "sort-1", "position-1"],
        correct: 1,
        explanation: "order-1 génère order: 1 en CSS. Utilisé pour réordonner les éléments flex/grid sans modifier le HTML. Utile pour le responsive (ex: sidebar avant le contenu sur desktop)."
      }
    ]
  },

  T04: {
    module: '04-typo-couleurs',
    title: 'Typographie & Couleurs',
    questions: [
      {
        question: "Quelle classe Tailwind correspond à font-size: 1.5rem ?",
        options: ["text-xl", "text-2xl", "text-3xl", "text-lg"],
        correct: 1,
        explanation: "text-2xl = font-size: 1.5rem (24px). Échelle : text-sm (14px), text-base (16px), text-lg (18px), text-xl (20px), text-2xl (24px), text-3xl (30px)..."
      },
      {
        question: "Comment créer du texte avec un gradient de couleur ?",
        options: [
          "text-gradient-to-r from-blue to-purple",
          "bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent",
          "gradient-text from-blue-500 to-purple-600",
          "text-[gradient(blue, purple)]"
        ],
        correct: 1,
        explanation: "Pour du texte en gradient, on applique le gradient sur le fond, puis bg-clip-text pour le clipper au texte, et text-transparent pour rendre le fond visible à travers le texte."
      },
      {
        question: "Quelle teinte de la palette Tailwind est la teinte 'référence' d'une couleur ?",
        options: ["300", "400", "500", "600"],
        correct: 2,
        explanation: "La teinte 500 est la teinte de référence. Les teintes 100-200 sont pour les fonds clairs, 400-600 pour les accents et boutons, 700-900 pour le texte sur fond clair."
      },
      {
        question: "Comment réduire l'opacité d'une couleur de fond à 50% en Tailwind ?",
        options: [
          "bg-blue-500 opacity-50",
          "bg-blue-500/50",
          "bg-blue-500-50",
          "bg-opacity-blue-50"
        ],
        correct: 1,
        explanation: "La notation / permet de définir l'opacité directement dans la couleur : bg-blue-500/50 = background-color: rgb(59 130 246 / 0.5). Fonctionne aussi avec text-blue-500/80, border-blue-500/30."
      },
      {
        question: "Quelle classe crée un gradient allant du haut vers le bas-droite ?",
        options: [
          "bg-gradient-to-b",
          "bg-gradient-to-br",
          "bg-gradient-diagonal",
          "bg-gradient-down-right"
        ],
        correct: 1,
        explanation: "bg-gradient-to-br = background-image: linear-gradient(to bottom right, ...). Directions disponibles : to-t, to-tr, to-r, to-br, to-b, to-bl, to-l, to-tl."
      },
      {
        question: "Quelle classe empêche le débordement de texte avec des points de suspension ?",
        options: ["text-overflow", "truncate", "text-ellipsis", "overflow-text"],
        correct: 1,
        explanation: "truncate = overflow: hidden; text-overflow: ellipsis; white-space: nowrap. Pour du texte multi-lignes, utilisez line-clamp-3 (qui nécessite le plugin @tailwindcss/line-clamp en Tailwind v2, intégré en v3)."
      },
      {
        question: "Quelle classe Tailwind correspond à font-weight: 900 ?",
        options: ["font-extrabold", "font-black", "font-heavy", "font-900"],
        correct: 1,
        explanation: "font-black = font-weight: 900 (le plus lourd). font-extrabold = 800. font-bold = 700. font-semibold = 600."
      },
      {
        question: "Comment rendre tout un texte en majuscules ?",
        options: ["text-caps", "uppercase", "font-upper", "text-uppercase"],
        correct: 1,
        explanation: "uppercase = text-transform: uppercase. lowercase = lowercase. capitalize = Première Lettre En Majuscule."
      },
      {
        question: "Quelle max-width garantit la meilleure lisibilité pour un article ?",
        options: ["max-w-4xl", "max-w-prose", "max-w-md", "max-w-full"],
        correct: 1,
        explanation: "max-w-prose = max-width: 65ch, qui correspond à 65 caractères par ligne, considéré comme la largeur idéale pour la lisibilité typographique."
      },
      {
        question: "Quel préfixe donne un interligne (line-height) de 2 ?",
        options: ["leading-2", "leading-loose", "line-height-2", "lh-2"],
        correct: 1,
        explanation: "leading-loose = line-height: 2. Autres valeurs : leading-none (1), leading-tight (1.25), leading-snug (1.375), leading-normal (1.5), leading-relaxed (1.625), leading-loose (2)."
      }
    ]
  },

  T05: {
    module: '05-etats-variantes',
    title: 'États & Variantes',
    questions: [
      {
        question: "Quelle syntaxe applique une couleur de fond au survol ?",
        options: [
          ":hover:bg-blue-600",
          "hover:bg-blue-600",
          "on-hover:bg-blue-600",
          "[hover]:bg-blue-600"
        ],
        correct: 1,
        explanation: "La syntaxe Tailwind pour les états est préfixe: suivi de la classe. hover:bg-blue-600 génère .hover\\:bg-blue-600:hover { background-color: #2563eb; }"
      },
      {
        question: "Comment marquer un input comme 'peer' et styler le label suivant au focus ?",
        options: [
          "Ajouter focus-parent sur le label",
          "Ajouter 'peer' sur l'input, puis 'peer-focus:' sur les siblings suivants",
          "Utiliser group sur le label",
          "Ajouter data-peer sur l'input"
        ],
        correct: 1,
        explanation: "La variante peer fonctionne en deux étapes : 1) Marquer l'élément source avec la classe 'peer', 2) Utiliser peer-{state}: sur les éléments frères suivants."
      },
      {
        question: "Que fait la variante 'group-hover:' ?",
        options: [
          "Applique un style quand un groupe d'éléments est survolé",
          "Applique un style sur un enfant quand son parent 'group' est survolé",
          "Crée un hover collectif sur plusieurs éléments",
          "C'est un alias de hover:"
        ],
        correct: 1,
        explanation: "group-hover: permet de styler un enfant quand son ancêtre marqué 'group' est survolé. Exemple: <div class='group'><span class='group-hover:text-blue-500'>texte</span></div>"
      },
      {
        question: "Quelle classe rend un bouton visuellement désactivé sans l'attribut HTML disabled ?",
        options: [
          "cursor-not-allowed",
          "opacity-50 cursor-not-allowed pointer-events-none",
          "disabled:opacity-50",
          "btn-disabled"
        ],
        correct: 1,
        explanation: "Pour simuler un état désactivé visuellement, on combine opacity-50 (semi-transparent), cursor-not-allowed (curseur interdit) et pointer-events-none (désactive les clics)."
      },
      {
        question: "Comment styler les lignes paires d'un tableau avec Tailwind ?",
        options: [
          "even:bg-gray-50 sur le <tr>",
          "tr:nth-child(even):bg-gray-50",
          "row-even:bg-gray-50",
          "bg-even-gray-50"
        ],
        correct: 0,
        explanation: "even:bg-gray-50 sur les éléments <tr> génère tr:nth-child(even) { background-color: ... }. Il existe aussi odd:, first:, last:, etc."
      },
      {
        question: "Comment combiner dark mode et hover en Tailwind ?",
        options: [
          "dark-hover:bg-gray-700",
          "dark:hover:bg-gray-700",
          "hover:dark:bg-gray-700",
          "hover-dark:bg-gray-700"
        ],
        correct: 1,
        explanation: "Les variantes s'empilent de la plus générale à la plus spécifique : responsive: > dark: > state:. Donc dark:hover:bg-gray-700 est correct."
      },
      {
        question: "Quel effet produit la classe 'active:scale-95' ?",
        options: [
          "L'élément tourne quand il est actif",
          "L'élément se réduit légèrement au clic (effet de pression)",
          "L'élément disparaît au clic",
          "L'élément grossit au clic"
        ],
        correct: 1,
        explanation: "active:scale-95 applique transform: scale(0.95) quand l'élément est cliqué (:active). Combiné à transition, cela crée un effet de 'pression' très naturel sur les boutons."
      },
      {
        question: "Comment masquer le message d'erreur quand le placeholder est visible (peer) ?",
        options: [
          "peer-empty:hidden",
          "peer-placeholder-shown:invisible",
          "peer-placeholder:hidden",
          "empty-hidden"
        ],
        correct: 1,
        explanation: "peer-placeholder-shown:invisible cache le message d'erreur quand le placeholder de l'input est visible (champ vide). Combiné avec peer-invalid:visible pour le montrer en cas d'erreur."
      },
      {
        question: "Quelle est la différence entre 'opacity-50' et 'bg-blue-500/50' ?",
        options: [
          "Aucune différence",
          "opacity-50 rend tout l'élément semi-transparent; /50 ne touche que la couleur de fond",
          "bg-blue-500/50 est plus performant",
          "opacity-50 fonctionne uniquement sur les images"
        ],
        correct: 1,
        explanation: "opacity-50 affecte l'élément entier (fond, texte, bordures, enfants). La notation /50 n'affecte que la propriété de couleur spécifique, laissant le reste intact."
      },
      {
        question: "Quelle classe applique un ring au focus pour l'accessibilité ?",
        options: [
          "outline-blue-500",
          "focus:ring-2 focus:ring-blue-500",
          "focus:border-blue-500",
          "focus:glow-2"
        ],
        correct: 1,
        explanation: "focus:ring-2 applique un ring de 2px (box-shadow) autour de l'élément au focus. C'est l'alternative accessible au classique outline. On combine avec focus:ring-offset-2 pour un espace."
      }
    ]
  },

  T06: {
    module: '06-dark-mode',
    title: 'Dark Mode & Animations',
    questions: [
      {
        question: "Quelle valeur de darkMode permet de contrôler le thème via une classe CSS ?",
        options: ["darkMode: 'css'", "darkMode: 'class'", "darkMode: 'manual'", "darkMode: 'toggle'"],
        correct: 1,
        explanation: "darkMode: 'class' active le dark mode quand la classe 'dark' est présente sur l'élément <html>. C'est le mode recommandé pour les toggles JS."
      },
      {
        question: "Comment activer le dark mode basé sur les préférences OS ?",
        options: [
          "darkMode: 'os'",
          "darkMode: 'media'",
          "darkMode: 'system'",
          "darkMode: 'auto'"
        ],
        correct: 1,
        explanation: "darkMode: 'media' utilise la media query prefers-color-scheme: dark. Le thème suit automatiquement les préférences OS sans JavaScript. C'est le mode par défaut."
      },
      {
        question: "Comment appliquer un fond sombre UNIQUEMENT en dark mode ?",
        options: [
          "bg-gray-900 dark",
          "dark:bg-gray-900",
          "theme-dark:bg-gray-900",
          "if-dark:bg-gray-900"
        ],
        correct: 1,
        explanation: "Le préfixe dark: applique une classe uniquement quand le dark mode est actif. dark:bg-gray-900 génère .dark .dark\\:bg-gray-900 { background-color: #111827; }"
      },
      {
        question: "Quelle animation Tailwind est idéale pour les skeleton loaders ?",
        options: ["animate-spin", "animate-pulse", "animate-ping", "animate-bounce"],
        correct: 1,
        explanation: "animate-pulse fait osciller l'opacité entre 50% et 100%, créant un effet de pulsation parfait pour les skeleton loaders (placeholders de contenu en cours de chargement)."
      },
      {
        question: "Quel effet produit animate-ping ?",
        options: [
          "Une rotation infinie",
          "Un agrandissement + disparition en boucle (comme une onde radar)",
          "Un rebond vertical",
          "Un fondu en entrée"
        ],
        correct: 1,
        explanation: "animate-ping crée un agrandissement (scale) et une disparition (opacity: 0) en boucle. C'est parfait pour les badges 'en ligne' ou les notifications actives."
      },
      {
        question: "Comment créer un spinner de chargement avec Tailwind ?",
        options: [
          "<div class='spinner-border'>",
          "<div class='w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin'>",
          "<div class='loading animate-spin'>",
          "<div class='circle animate-rotate'>"
        ],
        correct: 1,
        explanation: "Un spinner Tailwind combine : taille (w-8 h-8), 4 bordures dont une transparente (border-4 border-blue-500 border-t-transparent), arrondi total (rounded-full) et animation (animate-spin)."
      },
      {
        question: "Quelle classe fait monter un élément de 8px au survol ?",
        options: [
          "hover:mt-minus-2",
          "hover:-translate-y-2",
          "hover:up-2",
          "hover:lift-2"
        ],
        correct: 1,
        explanation: "hover:-translate-y-2 génère :hover { transform: translateY(-0.5rem) }. La valeur négative déplace vers le haut. Combiné avec transition-transform pour l'animation."
      },
      {
        question: "Comment définir une animation custom dans tailwind.config.js ?",
        options: [
          "Dans animations: { 'fade-in': '...' }",
          "Dans theme.extend avec keyframes et animation",
          "Dans plugins avec addAnimation",
          "Dans custom: { animations: [...] }"
        ],
        correct: 1,
        explanation: "Les animations custom se définissent dans theme.extend.keyframes (les @keyframes CSS) et theme.extend.animation (le mapping nom → keyframes + durée). Ensuite accessible avec animate-{nom}."
      },
      {
        question: "Quelle est la durée de transition correspondant à 'duration-300' ?",
        options: ["30ms", "300ms (0.3s)", "3000ms (3s)", "0.3ms"],
        correct: 1,
        explanation: "duration-300 = transition-duration: 300ms = 0.3s. C'est une durée courte idéale pour les transitions UI (hover, focus). Les valeurs disponibles : 75, 100, 150, 200, 300, 500, 700, 1000."
      },
      {
        question: "Quel est le risque d'utiliser transition-all au lieu de transition-colors ?",
        options: [
          "Aucun risque",
          "Animation de toutes les propriétés CSS dont la hauteur, causant des layouts recalculs coûteux",
          "transition-all ne fonctionne pas sur Chrome",
          "Cela crée des animations infinies"
        ],
        correct: 1,
        explanation: "transition-all anime TOUTES les propriétés CSS, y compris height, width, top, etc. Les transitions de layout (hauteur, largeur) déclenchent des reflows coûteux. Préférez transition-colors, transition-opacity, ou transition-transform selon l'usage."
      }
    ]
  },

  T07: {
    module: '07-config',
    title: 'Configuration Avancée',
    questions: [
      {
        question: "Quelle est la différence entre theme et theme.extend dans tailwind.config.js ?",
        options: [
          "Aucune différence",
          "theme remplace les valeurs par défaut; theme.extend ajoute aux valeurs existantes",
          "theme.extend est obsolète en v3",
          "theme est pour les couleurs, theme.extend pour le reste"
        ],
        correct: 1,
        explanation: "theme remplace entièrement les valeurs par défaut. theme.extend ajoute/surcharge sans écraser le reste. Utilisez presque toujours theme.extend pour éviter de perdre les valeurs intégrées."
      },
      {
        question: "Quel plugin officiel ajoute des styles typographiques pour le contenu markdown ?",
        options: [
          "@tailwindcss/markdown",
          "@tailwindcss/typography",
          "@tailwindcss/prose",
          "@tailwindcss/text"
        ],
        correct: 1,
        explanation: "@tailwindcss/typography ajoute la classe 'prose' qui stylise automatiquement le HTML généré depuis du markdown (h1-h6, p, a, ul, ol, code, blockquote...)."
      },
      {
        question: "Comment supporter l'opacité modifier (text-primary/80) avec une CSS variable ?",
        options: [
          "'primary': 'var(--color-primary)'",
          "'primary': 'rgb(var(--color-primary) / <alpha-value>)'",
          "'primary': 'hsl(var(--color-primary))'",
          "'primary': 'var(--color-primary, opacity)'",
        ],
        correct: 1,
        explanation: "Pour supporter text-primary/80, la valeur doit inclure le placeholder <alpha-value>. Le format correct est 'rgb(var(--color-primary) / <alpha-value>)' où --color-primary contient les valeurs R G B séparées."
      },
      {
        question: "Que fait la directive @layer components ?",
        options: [
          "Charge des composants depuis npm",
          "Regroupe des styles dans la couche 'components' de la cascade CSS Tailwind",
          "Crée un composant Vue ou React",
          "Désactive les utilitaires sur ce composant"
        ],
        correct: 1,
        explanation: "@layer components place vos styles dans la couche 'components' de la cascade Tailwind. Cette couche a une priorité inférieure aux utilitaires, donc un utilitaire Tailwind peut toujours surcharger un composant."
      },
      {
        question: "Comment ajouter un breakpoint '3xl' pour 1920px ?",
        options: [
          "theme.screens['3xl'] = '1920px'",
          "Dans theme.extend.screens: { '3xl': '1920px' }",
          "Dans content.screens: { '3xl': '1920px' }",
          "Dans breakpoints: { '3xl': '1920px' }"
        ],
        correct: 1,
        explanation: "Les breakpoints custom s'ajoutent dans theme.extend.screens pour ne pas écraser les breakpoints par défaut (sm, md, lg, xl, 2xl)."
      },
      {
        question: "Quelle fonction est utilisée pour créer un plugin Tailwind ?",
        options: [
          "createPlugin(function({ ... }))",
          "require('tailwindcss/plugin')(function({ ... }))",
          "tailwind.plugin(function({ ... }))",
          "definePlugin(function({ ... }))"
        ],
        correct: 1,
        explanation: "La fonction plugin vient de require('tailwindcss/plugin'). Elle reçoit un objet avec addUtilities, addComponents, addBase, matchUtilities et theme."
      },
      {
        question: "Comment configurer la stratégie dark mode pour un attribut data-* custom ?",
        options: [
          "darkMode: 'data-theme'",
          "darkMode: ['selector', '[data-theme=\"dark\"]']",
          "darkMode: { attribute: 'data-theme', value: 'dark' }",
          "darkMode: 'custom'"
        ],
        correct: 1,
        explanation: "Depuis Tailwind v3.4, on peut cibler n'importe quel sélecteur avec la stratégie 'selector' : darkMode: ['selector', '[data-theme=\"dark\"]'] active le dark mode quand cet attribut est présent."
      },
      {
        question: "Quel plugin @tailwindcss/forms fait-il ?",
        options: [
          "Ajoute des composants de formulaire prédéfinis",
          "Réinitialise les styles par défaut du navigateur pour les éléments de formulaire",
          "Valide les formulaires HTML",
          "Crée des formulaires animés"
        ],
        correct: 1,
        explanation: "@tailwindcss/forms applique un reset des styles de formulaire (input, select, textarea, checkbox, radio) pour avoir une base propre à personnaliser avec Tailwind."
      },
      {
        question: "Que fait theme('colors.blue.500') dans un plugin Tailwind ?",
        options: [
          "Importe la couleur blue-500 depuis un CDN",
          "Accède à la valeur de la couleur blue-500 définie dans le thème Tailwind",
          "Crée une nouvelle couleur",
          "C'est une syntaxe invalide"
        ],
        correct: 1,
        explanation: "La fonction theme() dans les plugins permet d'accéder aux valeurs du thème Tailwind. theme('colors.blue.500') retourne '#3b82f6'. Idéal pour créer des composants cohérents avec la palette."
      },
      {
        question: "Pourquoi utiliser content-visibility: auto (via un plugin) dans Tailwind ?",
        options: [
          "Pour cacher du contenu",
          "Pour améliorer les performances de rendu en différant le layout des éléments hors viewport",
          "Pour créer du contenu dynamique",
          "Pour activer les animations CSS"
        ],
        correct: 1,
        explanation: "content-visibility: auto est une propriété CSS de performance qui dit au navigateur de ne pas calculer le layout des éléments hors viewport. Très utile pour les longues pages avec beaucoup de contenu."
      }
    ]
  },

  TFINAL: {
    module: 'quiz',
    title: 'QCM Final — Formation Tailwind CSS',
    questions: [
      {
        question: "Tailwind CSS est un framework…",
        options: [
          "À base de composants (comme Bootstrap)",
          "Utility-first — des classes de bas niveau combinées dans le HTML",
          "CSS-in-JS",
          "Basé sur BEM"
        ],
        correct: 1,
        explanation: "Tailwind est un framework utility-first : au lieu de fournir des composants prédéfinis, il donne des milliers de classes utilitaires de bas niveau à combiner directement dans le HTML."
      },
      {
        question: "Quelle valeur p-8 génère-t-elle en CSS ?",
        options: ["padding: 8px", "padding: 2rem (32px)", "padding: 8rem", "padding: 0.8rem"],
        correct: 1,
        explanation: "p-8 = padding: 2rem = 32px. L'échelle Tailwind : 1 unité = 0.25rem = 4px. Donc 8 × 4px = 32px = 2rem."
      },
      {
        question: "Comment centrer un élément div horizontalement avec Tailwind ?",
        options: [
          "mx-center",
          "mx-auto + une largeur définie (max-w-md par exemple)",
          "center-x",
          "justify-self-center"
        ],
        correct: 1,
        explanation: "mx-auto = margin-left: auto; margin-right: auto. Pour que ça fonctionne, l'élément doit avoir une largeur définie (w-64, max-w-md...) sinon il prend 100% et mx-auto n'a aucun effet visible."
      },
      {
        question: "Quel est l'ordre correct des breakpoints Tailwind du plus petit au plus grand ?",
        options: [
          "xs, sm, md, lg, xl",
          "sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)",
          "mobile, tablet, desktop, wide",
          "sm (480px), md (640px), lg (768px), xl (1024px)"
        ],
        correct: 1,
        explanation: "Les breakpoints officiels Tailwind : sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px). Il n'y a pas de breakpoint 'xs' par défaut."
      },
      {
        question: "Quelle configuration active le dark mode contrôlé par JavaScript ?",
        options: [
          "darkMode: 'js'",
          "darkMode: 'class' dans tailwind.config.js",
          "darkMode: 'manual'",
          "darkMode: true"
        ],
        correct: 1,
        explanation: "darkMode: 'class' active le dark mode quand la classe .dark est sur <html>. On peut la basculer avec JavaScript, permettant un toggle manuel indépendant des préférences OS."
      },
      {
        question: "Quelle syntaxe applique bg-blue-600 UNIQUEMENT au hover sur md+ ?",
        options: [
          "hover:md:bg-blue-600",
          "md:hover:bg-blue-600",
          "md-hover:bg-blue-600",
          "on-hover-md:bg-blue-600"
        ],
        correct: 1,
        explanation: "L'ordre d'empilement est : responsive: > dark:/print: > group:/peer: > state:. Donc md:hover:bg-blue-600 s'applique au hover sur les écrans de 768px et plus."
      },
      {
        question: "Comment créer une grille dont les colonnes s'adaptent automatiquement à 250px minimum ?",
        options: [
          "grid grid-cols-auto-250",
          "grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))]",
          "grid auto-cols-min-250",
          "grid grid-flow-col-250"
        ],
        correct: 1,
        explanation: "La notation arbitraire permet d'utiliser grid-template-columns complets. grid-cols-[repeat(auto-fill,minmax(250px,1fr))] crée autant de colonnes que possible avec minimum 250px chacune."
      },
      {
        question: "Quel plugin officiel est recommandé pour styler du contenu markdown rendu en HTML ?",
        options: [
          "@tailwindcss/markdown",
          "@tailwindcss/typography (classe prose)",
          "@tailwindcss/content",
          "@tailwindcss/richtext"
        ],
        correct: 1,
        explanation: "@tailwindcss/typography ajoute la classe prose qui s'occupe de toute la typographie éditoriale (titres, paragraphes, listes, code, citations). Supporte aussi dark:prose-invert."
      },
      {
        question: "Quelle animation Tailwind est idéale pour indiquer qu'un contenu est en cours de chargement (skeleton) ?",
        options: ["animate-spin", "animate-pulse", "animate-ping", "animate-bounce"],
        correct: 1,
        explanation: "animate-pulse fait osciller l'opacité entre 50% et 100% en boucle, créant l'effet 'shimmer' des skeleton loaders. animate-ping est pour les badges, animate-spin pour les spinners."
      },
      {
        question: "Quelle est la bonne pratique pour utiliser @apply avec Tailwind ?",
        options: [
          "Utiliser @apply partout pour éviter le HTML verbeux",
          "Réserver @apply aux composants réutilisables dans @layer components, pas pour tout",
          "@apply est déprécié en Tailwind v3",
          "Utiliser @apply uniquement dans tailwind.config.js"
        ],
        correct: 1,
        explanation: "@apply est utile pour créer des composants réutilisables (.btn, .card) dans @layer components. L'utiliser partout détruit l'avantage de co-localisation du style. Les classes inline restent préférables pour les styles uniques."
      }
    ]
  }
};
