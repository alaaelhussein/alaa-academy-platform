const QUIZ_DATA = {
  B01: {
    module: '01-grille',
    title: 'Système de Grille Bootstrap',
    questions: [
      {
        question: "Quelle classe Bootstrap est utilisée pour créer un container centré à largeur maximale fixe ?",
        options: [".container-fluid", ".container", ".container-fixed", ".row"],
        correct: 1,
        explanation: ".container crée un conteneur centré avec une largeur max qui s'adapte selon le breakpoint (540px, 720px, 960px, 1140px, 1320px)."
      },
      {
        question: "La grille Bootstrap est basée sur combien de colonnes ?",
        options: ["10", "16", "12", "24"],
        correct: 2,
        explanation: "La grille Bootstrap est basée sur 12 colonnes. Cela permet une grande flexibilité (1/2, 1/3, 1/4, 1/6, etc.)."
      },
      {
        question: "Quelle classe crée une colonne prenant 50% de la largeur ?",
        options: [".col-6", ".col-50", ".col-5", ".col-half"],
        correct: 0,
        explanation: ".col-6 occupe 6 colonnes sur 12, soit exactement 50% de la largeur disponible."
      },
      {
        question: "Quel breakpoint correspond à ≥ 768px ?",
        options: ["sm", "md", "lg", "xl"],
        correct: 1,
        explanation: "md correspond à ≥ 768px. La hiérarchie est : xs(<576), sm(≥576), md(≥768), lg(≥992), xl(≥1200), xxl(≥1400)."
      },
      {
        question: "Quelle classe permet de décaler une colonne de 3 positions à gauche ?",
        options: [".col-start-3", ".margin-left-3", ".offset-3", ".col-push-3"],
        correct: 2,
        explanation: ".offset-3 crée un décalage de 3 colonnes à gauche en ajoutant margin-start automatiquement."
      },
      {
        question: "Que fait la classe .col-auto ?",
        options: [
          "La colonne prend automatiquement 50% de largeur",
          "La colonne adapte sa largeur à son contenu",
          "La colonne disparaît sur mobile",
          "La colonne prend 1/12 de la largeur"
        ],
        correct: 1,
        explanation: ".col-auto définit la largeur de la colonne selon son contenu, similaire à width: auto en CSS."
      },
      {
        question: "Quelle classe ajoute un espacement (gap) horizontal ET vertical entre les colonnes ?",
        options: [".gap-3", ".g-3", ".gutter-3", ".space-3"],
        correct: 1,
        explanation: ".g-3 applique un gutter de 1rem (niveau 3) en horizontal ET en vertical. .gx-* est uniquement horizontal, .gy-* uniquement vertical."
      },
      {
        question: "Pour créer un layout mobile-first où les colonnes sont empilées sur mobile et côte-à-côte sur desktop, on utilise :",
        options: [
          ".col-12 .col-desktop-6",
          ".col-12 .col-lg-6",
          ".col-sm-12 .col-6",
          ".col-mobile-12 .col-6"
        ],
        correct: 1,
        explanation: ".col-12 col-lg-6 empile (12/12) sur mobile et s'affiche côte à côte (6/12) à partir de lg (≥992px)."
      },
      {
        question: "Quelle classe Bootstrap 5 remplace l'ancien .ml-auto pour pousser un élément à droite ?",
        options: [".ml-auto", ".ms-auto", ".float-right", ".push-right"],
        correct: 1,
        explanation: "Bootstrap 5 utilise les propriétés logiques : .ms-auto remplace .ml-auto (margin-start: auto). .me-auto remplace .mr-auto."
      },
      {
        question: "row-cols-md-3 dans une .row crée :",
        options: [
          "3 colonnes fixes sur tous les écrans",
          "Une grille de 3 colonnes par ligne à partir de md",
          "3 lignes maximum",
          "Des colonnes de 3/12 de largeur"
        ],
        correct: 1,
        explanation: ".row-cols-md-3 crée automatiquement 3 colonnes égales par ligne à partir du breakpoint md, sans avoir à mettre .col-md-4 sur chaque enfant."
      }
    ]
  },
  B02: {
    module: '02-composants',
    title: 'Composants UI Bootstrap',
    questions: [
      {
        question: "Quelle combinaison de classes crée un bouton bleu (primaire) en Bootstrap ?",
        options: [".button .primary", ".btn .btn-primary", ".button-primary", ".bs-btn-primary"],
        correct: 1,
        explanation: "Il faut toujours combiner .btn (styles de base) avec .btn-primary (couleur). .btn seul donne un bouton sans style de couleur."
      },
      {
        question: "Quelle classe crée un badge arrondi en forme de pilule ?",
        options: [".badge .pill", ".badge .rounded-pill", ".badge .circle", ".badge-rounded"],
        correct: 1,
        explanation: ".badge .rounded-pill ajoute border-radius: 50rem au badge, créant l'effet pilule. .rounded-pill est une classe utilitaire réutilisable."
      },
      {
        question: "Quel attribut déclenche un modal Bootstrap au clic d'un bouton ?",
        options: ["data-toggle='modal'", "data-modal='open'", "data-bs-toggle='modal'", "onclick='openModal()'"],
        correct: 2,
        explanation: "Bootstrap 5 utilise data-bs-toggle='modal'. L'ancien data-toggle (Bootstrap 4) ne fonctionne plus sans préfixe bs."
      },
      {
        question: "Quelle classe ajoute une navbar qui se réduit en hamburger sous md ?",
        options: [
          ".navbar-responsive",
          ".navbar-collapse",
          ".navbar-expand-md",
          ".navbar-md-toggle"
        ],
        correct: 2,
        explanation: ".navbar-expand-md affiche la navbar étendue sur md+ et active le toggle hamburger en dessous."
      },
      {
        question: "Pour créer une alerte fermable avec le bouton ×, il faut ajouter :",
        options: [
          ".alert-close et .close",
          ".alert-dismissible et data-bs-dismiss='alert'",
          ".alert-removable et .btn-remove",
          ".alert-closeable et onclick='dismiss()'"
        ],
        correct: 1,
        explanation: ".alert-dismissible prépare l'espace pour le bouton. Le bouton doit avoir data-bs-dismiss='alert' pour que Bootstrap gère la fermeture."
      },
      {
        question: "Quelle structure est correcte pour une card Bootstrap avec image en haut ?",
        options: [
          "<div class='card'><div class='card-image'><img></div><div class='card-body'>",
          "<div class='card'><img class='card-img-top'><div class='card-body'>",
          "<div class='card'><img class='card-top'><div class='card-content'>",
          "<div class='card-wrapper'><img><div class='card-text'>"
        ],
        correct: 1,
        explanation: "La structure correcte est : .card > img.card-img-top + div.card-body. card-img-top positionne l'image en haut avec border-radius approprié."
      },
      {
        question: "Comment créer une navbar avec un fond sombre et un texte clair ?",
        options: [
          "class='navbar dark'",
          "class='navbar navbar-dark bg-dark'",
          "class='navbar bg-dark'",
          "class='navbar-dark'"
        ],
        correct: 1,
        explanation: ".navbar-dark adapte les couleurs du texte/liens pour les fonds sombres. .bg-dark applique le fond. Les deux sont nécessaires (ou data-bs-theme='dark' en v5.3)."
      },
      {
        question: "Quelle classe Bootstrap crée une liste d'éléments avec séparateurs ?",
        options: [".list-group", ".nav-list", ".item-list", ".ul-styled"],
        correct: 0,
        explanation: ".list-group avec .list-group-item crée des listes avec bordures et styles Bootstrap. Chaque item peut avoir des variantes (active, disabled, success...)."
      },
      {
        question: "Pour afficher un badge sur un bouton en haut à droite, on utilise :",
        options: [
          ".btn .badge-corner",
          ".btn .position-relative avec .badge .position-absolute .top-0 .start-100 .translate-middle",
          ".btn .badge-float",
          ".btn-badge .top-right"
        ],
        correct: 1,
        explanation: "La technique correcte : .position-relative sur le bouton, puis .position-absolute .top-0 .start-100 .translate-middle sur le badge pour le positionner en haut à droite."
      },
      {
        question: "Quelle taille de modal crée une fenêtre plein écran uniquement sur mobile (< md) ?",
        options: [
          ".modal-dialog .modal-fullscreen",
          ".modal-dialog .modal-mobile-full",
          ".modal-dialog .modal-fullscreen-md-down",
          ".modal-dialog .modal-sm-full"
        ],
        correct: 2,
        explanation: ".modal-fullscreen-md-down applique le plein écran seulement sur les écrans < 768px. Sur md+, le modal garde sa taille normale."
      }
    ]
  },
  B03: {
    module: '03-utilitaires',
    title: 'Utilitaires Bootstrap',
    questions: [
      {
        question: "Quelle valeur de margin en Bootstrap correspond à 1rem (le spacer de base) ?",
        options: ["m-2", "m-3", "m-4", "m-1"],
        correct: 1,
        explanation: "m-3 = $spacer * 1 = 1rem. m-1 = 0.25rem, m-2 = 0.5rem, m-4 = 1.5rem, m-5 = 3rem."
      },
      {
        question: "Comment centrer horizontalement un div avec Bootstrap ?",
        options: [
          "class='text-center'",
          "class='d-flex justify-content-center'",
          "class='mx-auto' avec une largeur définie",
          "class='center-block'"
        ],
        correct: 2,
        explanation: ".mx-auto (margin-left: auto; margin-right: auto) centre un élément de bloc si une largeur est définie. .text-center centre le contenu texte."
      },
      {
        question: "Quelle classe Bootstrap affiche un élément uniquement sur desktop (≥ md) ?",
        options: [
          ".d-md-show",
          ".visible-md",
          ".d-none .d-md-block",
          ".hide-mobile"
        ],
        correct: 2,
        explanation: ".d-none cache sur mobile, .d-md-block affiche en block à partir de md. Les deux classes ensemble = visible uniquement sur ≥ md."
      },
      {
        question: "Quelle classe Bootstrap ajoute display: flex à un élément ?",
        options: [".flex", ".d-flex", ".display-flex", ".flexbox"],
        correct: 1,
        explanation: ".d-flex applique display: flex. Bootstrap suit la convention d-{valeur} pour les utilitaires display."
      },
      {
        question: "Quelle classe Bootstrap définit text-align: center ?",
        options: [".align-center", ".center", ".text-center", ".ta-center"],
        correct: 2,
        explanation: ".text-center = text-align: center. Bootstrap utilise le préfixe text- pour les utilitaires de typographie."
      },
      {
        question: "Comment rendre un bouton pleine largeur avec Bootstrap ?",
        options: [
          ".btn-full",
          ".btn-block",
          ".btn .w-100",
          ".btn .d-block"
        ],
        correct: 2,
        explanation: "Bootstrap 5 utilise .w-100 (width: 100%) sur le bouton. .btn-block a été supprimé en v5. .d-grid .gap-2 sur le conteneur + .btn fonctionne aussi."
      },
      {
        question: "Quelle classe Bootstrap arrondissant complètement un élément pour faire un cercle ?",
        options: [".rounded-full", ".border-circle", ".rounded-circle", ".circle"],
        correct: 2,
        explanation: ".rounded-circle applique border-radius: 50%, créant un cercle parfait si l'élément est carré."
      },
      {
        question: "Quelle classe Bootstrap justifie le contenu flex avec space-between ?",
        options: [
          ".justify-between",
          ".flex-between",
          ".justify-content-between",
          ".space-between"
        ],
        correct: 2,
        explanation: ".justify-content-between = justify-content: space-between. Bootstrap suit la convention justify-content-{valeur}."
      },
      {
        question: "Quelle propriété CSS correspond à .fs-1 en Bootstrap ?",
        options: [
          "font-size: 1rem",
          "font-size: 1em",
          "font-size: calc(1.375rem + 1.5vw)",
          "font-size: 2.5rem"
        ],
        correct: 2,
        explanation: ".fs-1 utilise une valeur fluide calc(1.375rem + 1.5vw) pour les grandes tailles. Cette approche crée une typographie responsive."
      },
      {
        question: "Pour centrer absolument un élément (horizontalement et verticalement) avec Bootstrap, on utilise :",
        options: [
          ".position-absolute .center",
          ".position-absolute .top-50 .start-50 .translate-middle",
          ".absolute-center",
          ".position-absolute .mx-auto .my-auto"
        ],
        correct: 1,
        explanation: "La combinaison .top-50 .start-50 .translate-middle (= transform: translate(-50%, -50%)) centre parfaitement un élément en absolu."
      }
    ]
  },
  B04: {
    module: '04-plugins-js',
    title: 'Plugins JavaScript Bootstrap',
    questions: [
      {
        question: "Comment empêcher la fermeture d'un modal en cliquant sur l'arrière-plan ?",
        options: [
          "data-bs-close='false'",
          "data-bs-backdrop='static'",
          "data-bs-dismiss='none'",
          "preventClose='true'"
        ],
        correct: 1,
        explanation: "data-bs-backdrop='static' empêche la fermeture au clic sur le backdrop. data-bs-keyboard='false' empêche la fermeture avec Echap."
      },
      {
        question: "Quel fichier JavaScript Bootstrap faut-il inclure pour avoir les plugins ET Popper (pour dropdowns/tooltips) ?",
        options: [
          "bootstrap.min.js + popper.min.js",
          "bootstrap.bundle.min.js",
          "bootstrap.js",
          "bootstrap-popper.min.js"
        ],
        correct: 1,
        explanation: "bootstrap.bundle.min.js inclut Bootstrap ET Popper.js. C'est le fichier recommandé. L'autre option est d'inclure bootstrap.min.js + popper.min.js séparément."
      },
      {
        question: "Quelle API JavaScript permet d'afficher un modal Bootstrap programmatiquement ?",
        options: [
          "document.getElementById('modal').show()",
          "new bootstrap.Modal(el).show()",
          "bootstrap.showModal('#modal')",
          "Modal.open('#modal')"
        ],
        correct: 1,
        explanation: "new bootstrap.Modal(el, options) crée l'instance, puis .show() l'affiche. On peut aussi utiliser bootstrap.Modal.getInstance(el) si le modal existe déjà."
      },
      {
        question: "Quel attribut sur un bouton déclenche un collapse Bootstrap ?",
        options: [
          "data-bs-show='collapse'",
          "data-bs-toggle='collapse' + data-bs-target='#id'",
          "data-collapse-target='#id'",
          "onclick='toggle(#id)'"
        ],
        correct: 1,
        explanation: "data-bs-toggle='collapse' active le comportement collapse. data-bs-target='#id' (ou href='#id') pointe vers l'élément à afficher/masquer."
      },
      {
        question: "Pour créer un accordion où un seul panneau est ouvert à la fois, on ajoute :",
        options: [
          "data-bs-exclusive='true' sur .accordion",
          "data-bs-parent='#accordionId' sur chaque .accordion-collapse",
          "data-bs-single='true' sur chaque .accordion-button",
          ".accordion-exclusive sur le conteneur"
        ],
        correct: 1,
        explanation: "data-bs-parent='#accordionId' sur chaque collapse indique au plugin Bootstrap de fermer les autres collapsed quand celui-ci s'ouvre."
      },
      {
        question: "Comment afficher un Toast Bootstrap via JavaScript ?",
        options: [
          "document.getElementById('toast').show()",
          "new bootstrap.Toast(el).show()",
          "bootstrap.showToast('#toast')",
          "Toast.display(el)"
        ],
        correct: 1,
        explanation: "new bootstrap.Toast(el, { delay: 3000 }) crée le toast. .show() l'affiche. Le toast se cache automatiquement après le délai."
      },
      {
        question: "Quelle classe crée un panneau latéral qui slide depuis la gauche ?",
        options: [
          ".sidebar .slide-left",
          ".offcanvas .offcanvas-start",
          ".panel .from-left",
          ".drawer .left"
        ],
        correct: 1,
        explanation: ".offcanvas.offcanvas-start = panneau depuis la gauche. .offcanvas-end = droite, .offcanvas-top = haut, .offcanvas-bottom = bas."
      },
      {
        question: "Quel événement Bootstrap est déclenché APRÈS qu'un modal soit complètement fermé ?",
        options: [
          "close.bs.modal",
          "afterHide.bs.modal",
          "hidden.bs.modal",
          "dismissed.bs.modal"
        ],
        correct: 2,
        explanation: "hidden.bs.modal est émis après l'animation de fermeture. hide.bs.modal est émis avant. shown.bs.modal et show.bs.modal existent aussi pour l'ouverture."
      },
      {
        question: "Pour un Carousel qui défile automatiquement toutes les 5 secondes, on ajoute :",
        options: [
          "data-bs-ride='carousel' data-bs-interval='5000'",
          "data-carousel='auto' data-interval='5s'",
          "data-autoplay='5000'",
          "data-bs-auto='true' data-bs-delay='5000'"
        ],
        correct: 0,
        explanation: "data-bs-ride='carousel' active l'autoplay. data-bs-interval='5000' définit le délai en millisecondes entre les slides."
      },
      {
        question: "Quelle méthode arrête le défilement automatique d'un Carousel ?",
        options: [
          "bootstrap.Carousel.getInstance(el).stop()",
          "bootstrap.Carousel.getInstance(el).pause()",
          "bootstrap.Carousel.getInstance(el).disable()",
          "bootstrap.Carousel.getInstance(el).halt()"
        ],
        correct: 1,
        explanation: ".pause() arrête l'autoplay du carousel. .cycle() le relance. .next() et .prev() permettent de naviguer manuellement."
      }
    ]
  },
  B05: {
    module: '05-sass',
    title: 'Personnalisation Sass Bootstrap',
    questions: [
      {
        question: "Où doit-on déclarer ses variables Sass pour overrider Bootstrap ?",
        options: [
          "Après @import 'bootstrap'",
          "Avant @import 'bootstrap/scss/variables'",
          "Dans les fichiers Bootstrap directement",
          "Dans un fichier séparé appelé après Bootstrap"
        ],
        correct: 1,
        explanation: "Les variables doivent être déclarées AVANT @import des variables Bootstrap. Bootstrap utilise !default, donc les variables déjà définies ne sont pas écrasées."
      },
      {
        question: "Quelle variable Sass Bootstrap contrôle la couleur primaire ?",
        options: ["$color-primary", "$bs-primary", "$primary", "$theme-primary"],
        correct: 2,
        explanation: "$primary est la variable Sass Bootstrap pour la couleur principale. Elle génère btn-primary, bg-primary, text-primary, alert-primary, etc."
      },
      {
        question: "Comment ajouter une couleur 'brand' custom dans la map $theme-colors ?",
        options: [
          "$theme-colors: add($theme-colors, 'brand', #7952b3)",
          "$theme-colors: map-merge($theme-colors, ('brand': #7952b3))",
          "$theme-colors['brand']: #7952b3",
          "$theme-colors.brand: #7952b3"
        ],
        correct: 1,
        explanation: "map-merge() est la fonction Sass pour fusionner deux maps. Cette syntaxe fusionne la map existante avec votre entrée custom."
      },
      {
        question: "Quel est le spacer de base Bootstrap (niveau m-3) ?",
        options: ["0.75rem", "0.5rem", "1rem", "1.5rem"],
        correct: 2,
        explanation: "$spacer vaut 1rem par défaut. m-3 = $spacer * 1 = 1rem. m-1 = 0.25rem, m-2 = 0.5rem, m-4 = 1.5rem, m-5 = 3rem."
      },
      {
        question: "Quel fichier doit être importé EN PREMIER dans votre fichier Sass Bootstrap ?",
        options: [
          "bootstrap/scss/bootstrap",
          "bootstrap/scss/variables",
          "bootstrap/scss/functions",
          "bootstrap/scss/mixins"
        ],
        correct: 2,
        explanation: "bootstrap/scss/functions doit être importé avant variables pour que les fonctions Sass comme color-yiq(), tint-color(), etc. soient disponibles."
      },
      {
        question: "Comment générer un utilitaire .cursor-pointer avec l'API Bootstrap 5 ?",
        options: [
          "Ajouter .cursor-pointer dans votre CSS manuellement",
          "$utilities: map-merge($utilities, ('cursor': (property: cursor, values: pointer)))",
          "$cursor-utilities: (pointer: pointer)",
          "@include generate-utility('cursor', pointer)"
        ],
        correct: 1,
        explanation: "L'API $utilities permet d'ajouter des utilitaires qui seront générés automatiquement avec les variantes responsive si besoin."
      },
      {
        question: "Quelle variable Bootstrap contrôle le border-radius des composants ?",
        options: ["$radius", "$component-radius", "$border-radius", "$rounded"],
        correct: 2,
        explanation: "$border-radius contrôle le rayon de base (0.375rem par défaut). $border-radius-sm et $border-radius-lg pour les variantes."
      },
      {
        question: "Quel est le but de la map $grid-breakpoints ?",
        options: [
          "Définir le nombre de colonnes par breakpoint",
          "Définir les seuils en pixels des breakpoints (sm, md, lg, etc.)",
          "Définir les marges du container",
          "Activer/désactiver des breakpoints"
        ],
        correct: 1,
        explanation: "$grid-breakpoints définit les seuils : (xs: 0, sm: 576px, md: 768px, lg: 992px, xl: 1200px, xxl: 1400px). On peut modifier ces valeurs ou ajouter des breakpoints."
      },
      {
        question: "Comment compiler un fichier Sass Bootstrap avec npm ?",
        options: [
          "npm run sass",
          "sass src/custom.scss dist/custom.css",
          "npx compile-sass",
          "npm build:css"
        ],
        correct: 1,
        explanation: "La commande Sass CLI : sass input.scss output.css. Avec --watch pour le mode watch et --style compressed pour la production."
      },
      {
        question: "Pourquoi Bootstrap utilise !default sur ses variables Sass ?",
        options: [
          "Pour les rendre obligatoires à déclarer",
          "Pour que les variables définies avant l'import ne soient PAS écrasées",
          "Pour définir des valeurs par défaut qui ne peuvent pas être changées",
          "Pour activer le mode de débogage"
        ],
        correct: 1,
        explanation: "!default en Sass signifie : 'utilise cette valeur SEULEMENT si la variable n'est pas déjà définie'. Cela permet d'override avant l'import."
      }
    ]
  },
  B06: {
    module: '06-themes',
    title: 'Thèmes & Accessibilité Bootstrap',
    questions: [
      {
        question: "Comment activer le dark mode Bootstrap 5.3 sur toute une page ?",
        options: [
          "<body class='dark-mode'>",
          "<html data-bs-theme='dark'>",
          "<html class='bs-dark'>",
          "<body data-theme='dark'>"
        ],
        correct: 1,
        explanation: "data-bs-theme='dark' sur <html> (ou n'importe quel conteneur) active le dark mode Bootstrap 5.3 qui recolorie automatiquement tous les composants."
      },
      {
        question: "Quelle variable CSS Bootstrap contrôle la couleur de fond du body ?",
        options: ["--bs-background", "--bs-bg-color", "--bs-body-bg", "--bs-page-bg"],
        correct: 2,
        explanation: "--bs-body-bg est la variable CSS Bootstrap qui définit background-color du body. Elle change automatiquement entre light (#fff) et dark (#212529)."
      },
      {
        question: "Comment créer un thème Bootstrap custom appelé 'ocean' ?",
        options: [
          ".theme-ocean { ... }",
          "[data-bs-theme='ocean'] { --bs-primary: #0077b6; ... }",
          "@theme ocean { primary: #0077b6; }",
          "bootstrap.createTheme('ocean', { primary: '#0077b6' })"
        ],
        correct: 1,
        explanation: "On crée un thème en définissant les variables CSS --bs-* dans un sélecteur d'attribut [data-bs-theme='ocean']. Ensuite <div data-bs-theme='ocean'> applique ce thème."
      },
      {
        question: "Comment détecter la préférence de thème système de l'utilisateur en JavaScript ?",
        options: [
          "navigator.theme",
          "window.matchMedia('(prefers-color-scheme: dark)').matches",
          "document.getPreferredColorScheme()",
          "screen.colorScheme"
        ],
        correct: 1,
        explanation: "window.matchMedia('(prefers-color-scheme: dark)').matches retourne true si l'utilisateur a activé le mode sombre dans ses paramètres système."
      },
      {
        question: "Quel attribut doit avoir un lien de navigation pour indiquer la page courante aux screen readers ?",
        options: [
          "data-current='true'",
          "aria-selected='true'",
          "aria-current='page'",
          "role='current'"
        ],
        correct: 2,
        explanation: "aria-current='page' indique aux technologies d'assistance que ce lien correspond à la page courante. C'est l'attribut ARIA standard."
      },
      {
        question: "Pourquoi ne faut-il jamais écrire *:focus { outline: none } ?",
        options: [
          "Bootstrap l'interdit",
          "Cela supprime l'indicateur visuel de focus essentiel pour la navigation clavier",
          "Cela casse les animations Bootstrap",
          "Cela empêche le dark mode de fonctionner"
        ],
        correct: 1,
        explanation: "Supprimer outline pour :focus rend l'interface inaccessible aux utilisateurs naviguant au clavier. Utiliser :focus-visible pour styler le focus sans le supprimer."
      },
      {
        question: "Quelle pseudo-classe CSS est préférée pour les styles de focus dans Bootstrap 5 ?",
        options: [":focus", ":hover:focus", ":focus-visible", ":focus-within"],
        correct: 2,
        explanation: ":focus-visible applique le style focus uniquement quand l'utilisateur navigue au clavier (pas au clic souris). Bootstrap 5 l'utilise nativement."
      },
      {
        question: "Comment sauvegarder la préférence de thème de l'utilisateur ?",
        options: [
          "document.cookie = 'theme=dark'",
          "localStorage.setItem('bs-theme', 'dark')",
          "sessionStorage.setItem('theme', 'dark')",
          "window.userTheme = 'dark'"
        ],
        correct: 1,
        explanation: "localStorage persiste entre les sessions (vs sessionStorage). La clé 'bs-theme' est une convention courante. Cookie fonctionne aussi mais est plus complexe."
      },
      {
        question: "Quelle classe Bootstrap applique aria-label automatiquement aux boutons de fermeture ?",
        options: [
          ".btn-close (Bootstrap ajoute aria-label='Close' par défaut)",
          ".btn-dismiss",
          ".close-btn",
          ".btn-x"
        ],
        correct: 0,
        explanation: ".btn-close inclut par défaut aria-label='Close' dans son CSS via content. Mais il est recommandé d'ajouter aria-label explicitement pour les traductions."
      },
      {
        question: "Dans Bootstrap 5.3, quel préfixe de variable CSS expose toutes les valeurs de thème ?",
        options: ["--bootstrap-", "--bs-", "--b5-", "--bst-"],
        correct: 1,
        explanation: "Bootstrap 5.3 expose toutes ses valeurs avec le préfixe --bs- : --bs-primary, --bs-body-bg, --bs-border-radius, --bs-font-sans-serif, etc."
      }
    ]
  },
  BFINAL: {
    module: 'quiz',
    title: 'QCM Final — Formation Bootstrap',
    questions: [
      {
        question: "Quelle combinaison crée un layout '2 cartes côte à côte sur md, 1 carte en-dessous sur mobile' ?",
        options: [
          "row > .col-6",
          "row > .col-12.col-md-6",
          "row.row-cols-2 > .col",
          "row > .col.d-none.d-md-block"
        ],
        correct: 1,
        explanation: ".col-12 sur mobile (empilé) + .col-md-6 sur ≥768px (côte à côte). C'est l'approche mobile-first de Bootstrap."
      },
      {
        question: "Pour un modal dont le formulaire doit être réinitialisé à la fermeture, on écoute :",
        options: [
          "click sur btn-close",
          "hidden.bs.modal",
          "close.bs.modal",
          "dismissed.bs.modal"
        ],
        correct: 1,
        explanation: "hidden.bs.modal est émis APRÈS la fin de l'animation de fermeture. C'est le bon moment pour réinitialiser, car le modal est complètement fermé."
      },
      {
        question: "Pour générer des classes .btn-brand et .bg-brand automatiquement, on doit :",
        options: [
          "Créer .btn-brand et .bg-brand manuellement en CSS",
          "Ajouter 'brand' dans $theme-colors avant @import Bootstrap",
          "Utiliser @extend .btn-primary en Sass",
          "Ajouter data-bs-color='brand' sur les éléments"
        ],
        correct: 1,
        explanation: "Ajouter dans $theme-colors avant import génère automatiquement toutes les variantes : btn-brand, bg-brand, text-brand, alert-brand, badge bg-brand, etc."
      },
      {
        question: "Quelle approche est correcte pour centrer verticalement du contenu dans une row Bootstrap ?",
        options: [
          ".row.align-middle",
          ".row.align-items-center avec min-height",
          ".row.vertical-center",
          ".row.d-flex.center-y"
        ],
        correct: 1,
        explanation: ".align-items-center sur la .row + une hauteur définie centre les colonnes verticalement. Les rows sont déjà des flex containers."
      },
      {
        question: "data-bs-backdrop='static' combiné avec data-bs-keyboard='false' sur un modal signifie :",
        options: [
          "Le modal ne peut s'ouvrir que via JavaScript",
          "Le modal ne peut être fermé ni par clic extérieur ni par la touche Echap",
          "Le modal est toujours visible",
          "Le modal nécessite une confirmation avant fermeture"
        ],
        correct: 1,
        explanation: "static = pas de fermeture au clic sur backdrop. keyboard='false' = pas de fermeture avec Echap. Utile pour les modals de confirmation critiques."
      },
      {
        question: "Quel code Sass override $primary CORRECTEMENT pour Bootstrap ?",
        options: [
          "@import 'bootstrap'; $primary: #7952b3;",
          "$primary: #7952b3; @import 'bootstrap/scss/functions'; @import 'bootstrap/scss/variables'; ...",
          "$primary: #7952b3 !important; @import 'bootstrap';",
          "@override primary #7952b3; @import 'bootstrap';"
        ],
        correct: 1,
        explanation: "La variable doit être déclarée AVANT les imports Bootstrap (functions puis variables). !important ne fonctionne pas en Sass pour les variables."
      },
      {
        question: "Pour une page accessible avec Bootstrap, quelle combinaison est INCORRECTE ?",
        options: [
          "<nav aria-label='Navigation principale'>",
          "<button class='btn-close'><!-- aucun texte ni aria-label --></button>",
          "<a class='nav-link active' aria-current='page'>",
          "<div role='alert'>Erreur détectée</div>"
        ],
        correct: 1,
        explanation: "Un bouton de fermeture sans texte visible NI aria-label est inaccessible aux lecteurs d'écran. Il faut ajouter aria-label='Fermer'."
      },
      {
        question: "Quelle propriété CSS Bootstrap correspond à .gap-3 dans un container flex ?",
        options: [
          "gap: 0.75rem",
          "gap: 1rem",
          "gap: 1.5rem",
          "margin: 0.75rem"
        ],
        correct: 1,
        explanation: ".gap-3 = gap: $spacer * 1 = 1rem. C'est la même échelle que m-3 et p-3. gap fonctionne sur flex ET grid containers."
      },
      {
        question: "Pour implémenter le dark mode automatique (selon la préférence système) avec Bootstrap 5.3 :",
        options: [
          "body { color-scheme: light dark; }",
          "Lire prefers-color-scheme via matchMedia et set data-bs-theme sur html",
          "Ajouter @media (prefers-color-scheme: dark) { html { data-bs-theme: dark; } }",
          "Bootstrap détecte automatiquement la préférence système"
        ],
        correct: 1,
        explanation: "Il faut lire window.matchMedia('(prefers-color-scheme: dark)').matches et appeler document.documentElement.setAttribute('data-bs-theme', 'dark/light')."
      },
      {
        question: "Quelle est la bonne pratique pour créer un Offcanvas de navigation mobile avec Bootstrap ?",
        options: [
          "Utiliser position: fixed dans un div caché",
          ".offcanvas.offcanvas-start avec data-bs-toggle='offcanvas' sur le bouton hamburger",
          ".sidebar.slide-left avec JS custom",
          ".modal.modal-fullscreen pour mobile uniquement"
        ],
        correct: 1,
        explanation: "Bootstrap Offcanvas est conçu pour ce cas d'usage. data-bs-toggle='offcanvas' + data-bs-target='#id' sur le hamburger, et .offcanvas.offcanvas-start pour le panneau."
      }
    ]
  }
};
