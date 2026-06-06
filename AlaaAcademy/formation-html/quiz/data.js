const QUIZ_DATA = {

  H01: {
    module: '01-structure',
    title: 'Structure HTML de base',
    questions: [
      {
        id: 'H01-Q1',
        question: 'Quelle est la déclaration obligatoire au tout début d\'un document HTML5 ?',
        options: ['<html>', '<!DOCTYPE html>', '<head>', '<meta charset="UTF-8">'],
        correct: 1,
        explanation: '<!DOCTYPE html> indique au navigateur que le document est en HTML5. Il doit être la toute première ligne.'
      },
      {
        id: 'H01-Q2',
        question: 'Dans quelle balise place-t-on le titre visible dans l\'onglet du navigateur ?',
        options: ['<h1>', '<header>', '<title>', '<meta name="title">'],
        correct: 2,
        explanation: '<title> dans le <head> définit le titre affiché dans l\'onglet et utilisé par les moteurs de recherche.'
      },
      {
        id: 'H01-Q3',
        question: 'Quelle balise est utilisée pour créer un lien hypertexte ?',
        options: ['<link>', '<href>', '<a>', '<url>'],
        correct: 2,
        explanation: '<a href="..."> est la balise d\'ancre (anchor). L\'attribut href définit la destination du lien.'
      },
      {
        id: 'H01-Q4',
        question: 'Comment définir la langue d\'une page HTML en français ?',
        options: ['<meta lang="fr">', '<html language="fr">', '<html lang="fr">', '<body lang="fr">'],
        correct: 2,
        explanation: 'L\'attribut lang sur la balise <html> déclare la langue principale du document. Important pour l\'accessibilité et le SEO.'
      },
      {
        id: 'H01-Q5',
        question: 'Quelle balise crée une liste non ordonnée (avec puces) ?',
        options: ['<ol>', '<dl>', '<li>', '<ul>'],
        correct: 3,
        explanation: '<ul> (unordered list) crée une liste à puces. <ol> (ordered list) crée une liste numérotée. Les éléments sont des <li>.'
      },
      {
        id: 'H01-Q6',
        question: 'Quel attribut est obligatoire sur la balise <img> pour l\'accessibilité ?',
        options: ['src', 'width', 'alt', 'title'],
        correct: 2,
        explanation: 'L\'attribut alt fournit un texte alternatif pour les lecteurs d\'écran et quand l\'image ne peut pas s\'afficher. Il est obligatoire (WCAG).'
      },
      {
        id: 'H01-Q7',
        question: 'Quelle balise HTML représente du texte avec une importance forte (affiché en gras) ?',
        options: ['<b>', '<bold>', '<strong>', '<em>'],
        correct: 2,
        explanation: '<strong> indique une importance sémantique forte. <b> ne rend que visuellement gras sans sens sémantique.'
      },
      {
        id: 'H01-Q8',
        question: 'Comment ouvrir un lien dans un nouvel onglet ?',
        options: ['<a href="..." new>', '<a href="..." target="_blank">', '<a href="..." open="new">', '<a href="..." tab="new">'],
        correct: 1,
        explanation: 'target="_blank" ouvre le lien dans un nouvel onglet. Toujours ajouter rel="noopener noreferrer" pour la sécurité.'
      },
      {
        id: 'H01-Q9',
        question: 'Quelle est la structure correcte d\'une page HTML5 ?',
        options: [
          '<!DOCTYPE html> > <html> > <body> > <head>',
          '<!DOCTYPE html> > <html> > <head> + <body>',
          '<html> > <!DOCTYPE html> > <head> > <body>',
          '<head> > <body> > <html>'
        ],
        correct: 1,
        explanation: 'La structure correcte : <!DOCTYPE html>, puis <html> contenant <head> (métadonnées) et <body> (contenu visible).'
      },
      {
        id: 'H01-Q10',
        question: 'Quelle balise permet de charger une image en différé (lazy loading) ?',
        options: [
          '<img src="..." lazy>',
          '<img src="..." loading="lazy">',
          '<img src="..." defer>',
          '<img src="..." async>'
        ],
        correct: 1,
        explanation: 'L\'attribut loading="lazy" demande au navigateur de ne charger l\'image que lorsqu\'elle approche du viewport. Améliore les performances.'
      }
    ]
  },

  H02: {
    module: '02-semantique',
    title: 'Sémantique HTML5',
    questions: [
      {
        id: 'H02-Q1',
        question: 'Quel élément HTML représente le contenu principal et unique d\'une page ?',
        options: ['<section>', '<article>', '<main>', '<div class="main">'],
        correct: 2,
        explanation: '<main> identifie le contenu principal de la page. Il ne doit y en avoir qu\'un seul, jamais imbriqué dans article/section/aside.'
      },
      {
        id: 'H02-Q2',
        question: 'Quelle est la différence entre <article> et <section> ?',
        options: [
          '<article> a un style différent de <section>',
          '<article> est du contenu autonome redistribuable, <section> est un regroupement thématique',
          '<section> contient obligatoirement un <article>',
          'Aucune différence sémantique'
        ],
        correct: 1,
        explanation: '<article> est autonome (un article de blog peut exister seul). <section> regroupe du contenu thématiquement lié qui nécessite son contexte.'
      },
      {
        id: 'H02-Q3',
        question: 'Quelle balise HTML5 permet de créer un accordéon expandable sans JavaScript ?',
        options: ['<collapse>', '<accordion>', '<details>', '<expand>'],
        correct: 2,
        explanation: '<details> et <summary> créent nativement un widget expandable/réductible sans JavaScript.'
      },
      {
        id: 'H02-Q4',
        question: 'Quel rôle ARIA implicite possède la balise <nav> ?',
        options: ['menu', 'navigation', 'list', 'landmark'],
        correct: 1,
        explanation: '<nav> a le rôle ARIA implicite "navigation". Pas besoin d\'ajouter role="navigation" explicitement.'
      },
      {
        id: 'H02-Q5',
        question: 'Quelle balise est utilisée pour représenter du contenu indirect ou tangentiel (sidebar, encadré) ?',
        options: ['<sidebar>', '<secondary>', '<aside>', '<complementary>'],
        correct: 2,
        explanation: '<aside> représente un contenu connexe mais pas essentiel au contenu principal. Son rôle ARIA implicite est "complementary".'
      },
      {
        id: 'H02-Q6',
        question: 'Pour quoi utilise-t-on l\'élément <time> ?',
        options: [
          'Afficher une horloge en temps réel',
          'Définir un délai CSS',
          'Représenter une date/heure lisible par la machine via l\'attribut datetime',
          'Mesurer les performances de la page'
        ],
        correct: 2,
        explanation: '<time datetime="2026-05-26"> permet aux moteurs de recherche et technologies d\'assistance de comprendre les dates et heures.'
      },
      {
        id: 'H02-Q7',
        question: 'Quelle balise contient la légende d\'une illustration ou d\'un bloc de code ?',
        options: ['<caption>', '<legend>', '<figcaption>', '<label>'],
        correct: 2,
        explanation: '<figcaption> est la légende d\'un élément <figure>. <caption> est pour les tableaux, <legend> pour les <fieldset>.'
      },
      {
        id: 'H02-Q8',
        question: 'Peut-on avoir plusieurs <header> dans une même page HTML ?',
        options: [
          'Non, un seul header par page',
          'Oui, chaque article/section peut avoir son propre header',
          'Oui, mais seulement 2 maximum',
          'Non, header est remplacé par nav dans les sections'
        ],
        correct: 1,
        explanation: '<header> peut apparaître au niveau page ET dans chaque <article> ou <section>. Seul <main> est limité à un par page.'
      },
      {
        id: 'H02-Q9',
        question: 'Quand utiliser un <div> plutôt qu\'un élément sémantique ?',
        options: [
          'Toujours, les divs sont plus compatibles',
          'Quand on veut un bloc générique pour le CSS/JS sans sens sémantique',
          'Pour les sections de navigation',
          'Pour remplacer <section> dans les formulaires'
        ],
        correct: 1,
        explanation: '<div> est approprié uniquement comme conteneur CSS/JS sans signification sémantique. Toujours préférer les éléments sémantiques quand disponibles.'
      },
      {
        id: 'H02-Q10',
        question: 'Quel élément représente du contenu autonome et redistribuable, comme un article de blog ou un commentaire ?',
        options: ['<section>', '<main>', '<article>', '<content>'],
        correct: 2,
        explanation: '<article> représente du contenu qui peut se suffire à lui-même et être distribué indépendamment de la page.'
      }
    ]
  },

  H03: {
    module: '03-formulaires',
    title: 'Formulaires HTML',
    questions: [
      {
        id: 'H03-Q1',
        question: 'Quel attribut de <form> définit la méthode HTTP d\'envoi ?',
        options: ['action', 'send', 'method', 'type'],
        correct: 2,
        explanation: 'L\'attribut method définit GET (données dans l\'URL) ou POST (données dans le corps HTTP).'
      },
      {
        id: 'H03-Q2',
        question: 'Quel type d\'input affiche un sélecteur de date natif ?',
        options: ['<input type="calendar">', '<input type="date">', '<input type="datetime">', '<input type="picker">'],
        correct: 1,
        explanation: '<input type="date"> affiche le sélecteur de date natif du navigateur et valide automatiquement le format.'
      },
      {
        id: 'H03-Q3',
        question: 'Comment associer un <label> à un <input> ?',
        options: [
          'Via l\'attribut name',
          'Via for="id-du-champ" sur le label et id sur l\'input',
          'Via l\'attribut class',
          'Via aria-label uniquement'
        ],
        correct: 1,
        explanation: '<label for="email"> est associé à <input id="email">. Cela améliore l\'accessibilité et agrandit la zone de clic.'
      },
      {
        id: 'H03-Q4',
        question: 'Quel attribut rend un champ de formulaire obligatoire ?',
        options: ['mandatory', 'needed', 'required', 'validate'],
        correct: 2,
        explanation: 'L\'attribut required empêche l\'envoi du formulaire si le champ est vide et déclenche la validation native HTML5.'
      },
      {
        id: 'H03-Q5',
        question: 'Quel élément crée un menu déroulant avec plusieurs options ?',
        options: ['<dropdown>', '<input type="select">', '<select>', '<options>'],
        correct: 2,
        explanation: '<select> crée une liste déroulante. Les choix sont des <option>. L\'attribut multiple permet la sélection multiple.'
      },
      {
        id: 'H03-Q6',
        question: 'Comment créer un groupe de boutons radio où un seul peut être sélectionné ?',
        options: [
          'input type="checkbox" avec même name',
          'input type="radio" avec des id différents',
          'input type="radio" avec le même attribut name',
          'input type="button" dans un fieldset'
        ],
        correct: 2,
        explanation: 'Les radio buttons avec le même attribut name forment un groupe exclusif : sélectionner l\'un désélectionne les autres.'
      },
      {
        id: 'H03-Q7',
        question: 'Quel attribut d\'input valide la valeur avec une expression régulière ?',
        options: ['validate', 'regex', 'pattern', 'format'],
        correct: 2,
        explanation: 'L\'attribut pattern accepte une regex. Ex: pattern="[A-Za-z]{3,}" exige 3+ lettres. L\'attribut title affiche l\'aide d\'erreur.'
      },
      {
        id: 'H03-Q8',
        question: 'Quel enctype de formulaire est requis pour l\'upload de fichiers ?',
        options: [
          'application/x-www-form-urlencoded',
          'text/plain',
          'multipart/form-data',
          'application/json'
        ],
        correct: 2,
        explanation: 'enctype="multipart/form-data" est obligatoire pour envoyer des fichiers. Sans cela, le fichier n\'est pas transmis.'
      },
      {
        id: 'H03-Q9',
        question: 'Quelle balise crée une zone de texte multiligne ?',
        options: ['<input type="multiline">', '<input type="text" rows="5">', '<textarea>', '<text>'],
        correct: 2,
        explanation: '<textarea rows="5" cols="50"> crée un champ texte redimensionnable multiligne. Pas une balise auto-fermante.'
      },
      {
        id: 'H03-Q10',
        question: 'Quel élément regroupe des champs de formulaire avec un titre descriptif ?',
        options: ['<group>', '<section>', '<fieldset> + <legend>', '<div class="group">'],
        correct: 2,
        explanation: '<fieldset> regroupe des champs liés, <legend> fournit un titre au groupe. Améliore l\'accessibilité des formulaires complexes.'
      }
    ]
  },

  H04: {
    module: '04-multimedia',
    title: 'Multimédia HTML',
    questions: [
      {
        id: 'H04-Q1',
        question: 'Quel attribut d\'<img> évite le décalage de mise en page (CLS) ?',
        options: [
          'loading="lazy"',
          'Les attributs width et height',
          'decoding="async"',
          'fetchpriority="high"'
        ],
        correct: 1,
        explanation: 'width et height définis évitent le Cumulative Layout Shift (CLS) : le navigateur réserve l\'espace avant que l\'image soit chargée.'
      },
      {
        id: 'H04-Q2',
        question: 'Quel format d\'image offre le meilleur rapport qualité/poids en 2026 ?',
        options: ['JPEG', 'PNG', 'GIF', 'AVIF'],
        correct: 3,
        explanation: 'AVIF offre ~50% de compression supplémentaire par rapport à WebP avec une qualité équivalente. WebP reste le fallback recommandé.'
      },
      {
        id: 'H04-Q3',
        question: 'Quel élément permet de servir différents formats d\'image avec fallback ?',
        options: ['<img srcset>', '<picture>', '<figure>', '<source>'],
        correct: 1,
        explanation: '<picture> contient des <source> (AVIF, WebP) et un <img> fallback. Le navigateur choisit le premier format supporté.'
      },
      {
        id: 'H04-Q4',
        question: 'Quel attribut d\'<img> différentie le chargement des images hors viewport ?',
        options: ['defer', 'async', 'loading="lazy"', 'preload'],
        correct: 2,
        explanation: 'loading="lazy" demande au navigateur de charger l\'image seulement quand elle approche du viewport. Améliore le temps de chargement initial.'
      },
      {
        id: 'H04-Q5',
        question: 'Quelle balise ajoute des sous-titres accessibles à une vidéo HTML5 ?',
        options: ['<subtitle>', '<caption>', '<track>', '<vtt>'],
        correct: 2,
        explanation: '<track kind="subtitles" src="fr.vtt" srclang="fr"> ajoute des sous-titres WebVTT à une vidéo HTML5.'
      },
      {
        id: 'H04-Q6',
        question: 'Quels attributs sont nécessaires pour qu\'une vidéo joue automatiquement dans les navigateurs modernes ?',
        options: [
          'autoplay seulement',
          'autoplay + controls',
          'autoplay + muted',
          'autoplay + loop'
        ],
        correct: 2,
        explanation: 'Les navigateurs bloquent autoplay avec son. autoplay + muted est requis pour la lecture automatique silencieuse.'
      },
      {
        id: 'H04-Q7',
        question: 'Quel attribut de <picture> > <source> sert à l\'art direction (composition différente selon l\'écran) ?',
        options: ['srcset', 'type', 'media', 'sizes'],
        correct: 2,
        explanation: 'L\'attribut media avec une media query choisit quelle source afficher selon la taille d\'écran (art direction).'
      },
      {
        id: 'H04-Q8',
        question: 'Quel attribut sécurise un <iframe> en limitant ses permissions ?',
        options: ['secure', 'allow', 'sandbox', 'nofollow'],
        correct: 2,
        explanation: 'sandbox restreint les capacités de l\'iframe (scripts, formulaires, popups...). Sans sandbox, l\'iframe peut exécuter du JavaScript malveillant.'
      },
      {
        id: 'H04-Q9',
        question: 'Quel format vidéo offre un support universel dans les navigateurs ?',
        options: ['AVI', 'MOV', 'MP4 (H.264)', 'FLV'],
        correct: 2,
        explanation: 'MP4 avec codec H.264 est supporté par tous les navigateurs modernes. WebM VP9/AV1 est une alternative plus légère.'
      },
      {
        id: 'H04-Q10',
        question: 'Quelle propriété CSS (padding-top: 56.25%) est utilisée pour rendre un iframe 16:9 responsive ?',
        options: [
          'C\'est une erreur, on utilise width: 100%',
          'C\'est la technique du "intrinsic ratio" : 9/16 = 56.25%',
          'C\'est une valeur arbitraire sans signification',
          'On utilise plutôt aspect-ratio: 16/9 en CSS'
        ],
        correct: 1,
        explanation: 'padding-top: 56.25% = 9/16 × 100%. L\'élément parent se redimensionne, l\'iframe en position absolue remplit tout. Technique classique avant CSS aspect-ratio.'
      }
    ]
  },

  H05: {
    module: '05-accessibilite',
    title: 'Accessibilité HTML (a11y)',
    questions: [
      {
        id: 'H05-Q1',
        question: 'Que signifie "a11y" ?',
        options: [
          'Un framework CSS',
          'Abbreviation de "accessibility" (a + 11 lettres + y)',
          'Le niveau AAA des WCAG',
          'Un attribut HTML spécial'
        ],
        correct: 1,
        explanation: 'a11y est un numeronym (abréviation numérique) d\'accessibility : la lettre a, 11 lettres au milieu, puis y.'
      },
      {
        id: 'H05-Q2',
        question: 'Quel ratio de contraste minimum est requis pour le texte normal en WCAG AA ?',
        options: ['2:1', '3:1', '4.5:1', '7:1'],
        correct: 2,
        explanation: 'WCAG AA exige un ratio de 4.5:1 pour le texte normal et 3:1 pour le texte large (≥18pt ou 14pt gras).'
      },
      {
        id: 'H05-Q3',
        question: 'Quelle déclaration CSS est problématique pour l\'accessibilité ?',
        options: [
          ':focus-visible { outline: 2px solid blue; }',
          '* { outline: none; }',
          'a:hover { text-decoration: underline; }',
          'button { cursor: pointer; }'
        ],
        correct: 1,
        explanation: '* { outline: none; } supprime l\'indicateur de focus pour tous les éléments, rendant la navigation clavier impossible pour les utilisateurs.'
      },
      {
        id: 'H05-Q4',
        question: 'Quel est le rôle ARIA implicite de la balise <button> ?',
        options: ['control', 'widget', 'button', 'interactive'],
        correct: 2,
        explanation: '<button> a automatiquement role="button", est focusable au clavier, et activable avec Enter et Espace. Pas besoin d\'ARIA.'
      },
      {
        id: 'H05-Q5',
        question: 'Pour un bouton ne contenant qu\'une icône SVG, quel attribut fournit son nom accessible ?',
        options: ['title', 'name', 'aria-label', 'placeholder'],
        correct: 2,
        explanation: 'aria-label="Fermer" sur le bouton fournit un nom accessible aux lecteurs d\'écran quand le bouton ne contient que des visuels.'
      },
      {
        id: 'H05-Q6',
        question: 'Quel attribut masque un élément aux technologies d\'assistance (lecteurs d\'écran) ?',
        options: ['hidden', 'display:none', 'aria-hidden="true"', 'visibility:hidden'],
        correct: 2,
        explanation: 'aria-hidden="true" retire l\'élément de l\'arbre d\'accessibilité sans le masquer visuellement. Utile pour les icônes décoratives.'
      },
      {
        id: 'H05-Q7',
        question: 'Quelle est la règle n°1 de l\'utilisation d\'ARIA ?',
        options: [
          'Toujours ajouter des attributs ARIA pour améliorer l\'accessibilité',
          'Ne pas utiliser ARIA si un élément HTML natif peut faire le même travail',
          'ARIA est obligatoire pour tous les éléments interactifs',
          'Utiliser aria-role sur tous les éléments sémantiques'
        ],
        correct: 1,
        explanation: 'La première règle d\'ARIA : si l\'élément HTML natif (button, nav, header...) couvre le besoin, l\'utiliser directement. ARIA est un complément, pas un remplacement.'
      },
      {
        id: 'H05-Q8',
        question: 'Quel est le niveau de conformité WCAG visé par le RGAA français ?',
        options: ['Niveau A', 'Niveau AA', 'Niveau AAA', 'Niveau B'],
        correct: 1,
        explanation: 'Le RGAA (Référentiel Général d\'Amélioration de l\'Accessibilité) vise la conformité WCAG niveau AA. Obligatoire pour les services publics et grandes entreprises.'
      },
      {
        id: 'H05-Q9',
        question: 'Quelle bonne pratique s\'applique aux images décoratives ?',
        options: [
          'Ne pas mettre d\'alt du tout',
          'Mettre alt="décoration"',
          'Mettre alt="" (vide)',
          'Utiliser aria-label="décoratif"'
        ],
        correct: 2,
        explanation: 'alt="" (attribut présent mais vide) indique aux lecteurs d\'écran que l\'image est purement décorative et doit être ignorée.'
      },
      {
        id: 'H05-Q10',
        question: 'Qu\'est-ce qu\'un "lien skip navigation" ?',
        options: [
          'Un lien qui ouvre dans un nouvel onglet',
          'Un lien caché qui permet de sauter directement au contenu principal',
          'Un lien désactivé en CSS',
          'Un lien sans href'
        ],
        correct: 1,
        explanation: 'Le lien skip navigation (<a href="#main-content">) est le premier élément de la page. Il permet aux utilisateurs clavier de passer la navigation répétitive.'
      }
    ]
  },

  H06: {
    module: '06-seo',
    title: 'SEO HTML',
    questions: [
      {
        id: 'H06-Q1',
        question: 'Quelle longueur idéale pour la balise <title> en SEO ?',
        options: ['20-30 caractères', '50-60 caractères', '100-120 caractères', 'Pas de limite'],
        correct: 1,
        explanation: 'Google tronque les titres à environ 60 caractères. 50-60 caractères est la plage optimale pour afficher le titre complet dans les résultats.'
      },
      {
        id: 'H06-Q2',
        question: 'Quelle balise évite le contenu dupliqué entre plusieurs URLs d\'une même page ?',
        options: ['<meta name="duplicate">', '<link rel="canonical">', '<meta robots="noindex">', '<link rel="alternate">'],
        correct: 1,
        explanation: '<link rel="canonical" href="URL"> indique à Google quelle URL est la version de référence, évitant la dilution du PageRank sur des URLs dupliquées.'
      },
      {
        id: 'H06-Q3',
        question: 'Combien de balises <h1> doit-on avoir par page pour un bon SEO ?',
        options: ['Autant que nécessaire', 'Maximum 3', 'Un seul h1', 'Aucun, les titres se font avec les meta'],
        correct: 2,
        explanation: 'Un seul <h1> par page contenant le mot-clé principal. Google l\'utilise pour comprendre le sujet principal de la page.'
      },
      {
        id: 'H06-Q4',
        question: 'Quel format de données structurées est recommandé par Google pour le SEO ?',
        options: ['Microdata', 'RDFa', 'JSON-LD (script type="application/ld+json")', 'Open Graph'],
        correct: 2,
        explanation: 'Google recommande JSON-LD pour les données structurées Schema.org. Il est facile à maintenir car séparé du HTML.'
      },
      {
        id: 'H06-Q5',
        question: 'Quel attribut HTML améliore le LCP (Largest Contentful Paint) pour l\'image hero ?',
        options: [
          'loading="lazy"',
          'fetchpriority="high"',
          'decoding="sync"',
          'preload="true"'
        ],
        correct: 1,
        explanation: 'fetchpriority="high" sur l\'image LCP indique au navigateur de la charger en priorité. On peut aussi utiliser <link rel="preload">.'
      },
      {
        id: 'H06-Q6',
        question: 'Quelle dimension d\'image est recommandée pour les balises Open Graph ?',
        options: ['400×300px', '800×600px', '1200×630px', '1920×1080px'],
        correct: 2,
        explanation: '1200×630px est la taille recommandée pour og:image. Elle s\'affiche correctement sur Facebook, LinkedIn, Twitter et WhatsApp.'
      },
      {
        id: 'H06-Q7',
        question: 'Quelle métrique Core Web Vitals mesure la stabilité visuelle lors du chargement ?',
        options: ['LCP', 'FID', 'CLS', 'INP'],
        correct: 2,
        explanation: 'CLS (Cumulative Layout Shift) mesure les décalages inattendus de mise en page. Toujours définir width+height sur les images pour un CLS < 0.1.'
      },
      {
        id: 'H06-Q8',
        question: 'Quel attribut de script charge le JavaScript de manière non-bloquante, après le DOM ?',
        options: ['async', 'defer', 'preload', 'module'],
        correct: 1,
        explanation: 'defer télécharge le script en parallèle puis l\'exécute après que le DOM est parsé. async exécute dès disponible (indépendant du DOM).'
      },
      {
        id: 'H06-Q9',
        question: 'Quelle balise meta empêche l\'indexation d\'une page par Google ?',
        options: [
          '<meta name="robots" content="index">',
          '<meta name="robots" content="noindex, nofollow">',
          '<link rel="noindex">',
          '<meta http-equiv="noindex">'
        ],
        correct: 1,
        explanation: '<meta name="robots" content="noindex, nofollow"> empêche Google d\'indexer la page et de suivre ses liens. Utilisé pour admin, staging, pages privées.'
      },
      {
        id: 'H06-Q10',
        question: 'Quel est l\'impact SEO d\'un attribut alt bien rédigé sur les images ?',
        options: [
          'Aucun impact, les images ne sont pas indexées',
          'Impact uniquement sur la recherche d\'images Google',
          'Améliore la compréhension du contenu par Google + améliore l\'accessibilité',
          'Ralentit le chargement de la page'
        ],
        correct: 2,
        explanation: 'L\'attribut alt aide Google à comprendre le contenu des images pour l\'index principal et la recherche d\'images. C\'est aussi une obligation WCAG pour l\'accessibilité.'
      }
    ]
  },

  HFINAL: {
    module: null,
    title: 'Quiz Final — Formation HTML',
    questions: [
      {
        id: 'HFINAL-Q1',
        question: 'Quelle combinaison de balises est correcte pour une page HTML5 complète ?',
        options: [
          '<!DOCTYPE html> + <html lang> + <head> (charset, title) + <body>',
          '<html> + <head> + <body> (sans DOCTYPE)',
          '<!DOCTYPE html5> + <html> + <body>',
          '<html> + <content>'
        ],
        correct: 0,
        explanation: 'Une page HTML5 valide : DOCTYPE, html avec lang, head avec charset+title, body avec le contenu.'
      },
      {
        id: 'HFINAL-Q2',
        question: 'Parmi ces balises, laquelle est INCORRECTEMENT utilisée selon la sémantique HTML5 ?',
        options: [
          '<nav><ul><li><a href="/">Accueil</a></li></ul></nav>',
          '<main><article><h1>Titre</h1><p>Contenu</p></article></main>',
          '<div role="main"><h1>Titre</h1></div> au lieu de <main>',
          '<footer><p>© 2026</p></footer>'
        ],
        correct: 2,
        explanation: '<div role="main"> est redondant et inférieur à <main>. Les rôles ARIA ne doivent pas dupliquer la sémantique HTML native.'
      },
      {
        id: 'HFINAL-Q3',
        question: 'Un formulaire de connexion doit utiliser quelle méthode HTTP ?',
        options: ['GET', 'POST', 'PUT', 'PATCH'],
        correct: 1,
        explanation: 'POST est obligatoire pour les données sensibles (email, mot de passe). GET mettrait les credentials dans l\'URL — dangereux.'
      },
      {
        id: 'HFINAL-Q4',
        question: 'Quel est le format recommandé pour les images en 2026 (meilleur compression, support universel) ?',
        options: ['PNG', 'JPEG', 'WebP', 'AVIF avec fallback WebP'],
        correct: 3,
        explanation: 'AVIF offre la meilleure compression. Avec <picture>, on sert AVIF en premier, WebP en fallback, JPEG en dernier recours.'
      },
      {
        id: 'HFINAL-Q5',
        question: 'Quelle bonne pratique combine SEO et accessibilité sur les images ?',
        options: [
          'alt="" sur toutes les images',
          'alt descriptif + width/height définis + loading="lazy"',
          'title= au lieu de alt=',
          'Images en background CSS uniquement'
        ],
        correct: 1,
        explanation: 'alt descriptif (a11y + SEO), width/height (évite CLS), loading="lazy" (performance). Ces trois attributs sont complémentaires.'
      },
      {
        id: 'HFINAL-Q6',
        question: 'Quel niveau WCAG est requis par le RGAA français et vise un minimum légal ?',
        options: ['Niveau A', 'Niveau AA', 'Niveau AAA', 'WCAG 1.0'],
        correct: 1,
        explanation: 'Le RGAA vise WCAG 2.1 niveau AA. C\'est la norme légale pour les sites publics et grandes entreprises françaises.'
      },
      {
        id: 'HFINAL-Q7',
        question: 'Dans quelle situation utilise-t-on <figure> + <figcaption> ?',
        options: [
          'Uniquement pour les images',
          'Pour tout contenu illustratif (image, graphique, extrait de code) qui a une légende',
          'Pour remplacer <img>',
          'Pour les galeries d\'images uniquement'
        ],
        correct: 1,
        explanation: '<figure> peut contenir une image, un graphique, un extrait de code, ou tout contenu illustratif. <figcaption> en est la légende.'
      },
      {
        id: 'HFINAL-Q8',
        question: 'Quelle métrique Core Web Vitals est impactée par des images sans width/height ?',
        options: ['LCP', 'CLS', 'INP', 'FCP'],
        correct: 1,
        explanation: 'CLS (Cumulative Layout Shift) mesure les décalages de mise en page. Sans width/height, le navigateur ne réserve pas d\'espace, causant des décalages lors du chargement.'
      },
      {
        id: 'HFINAL-Q9',
        question: 'Comment tester l\'accessibilité d\'un site sans outil spécial ?',
        options: [
          'Vérifier visuellement que tout est visible',
          'Naviguer entièrement au clavier (Tab, Enter, Espace, flèches)',
          'Désactiver JavaScript',
          'Regarder le score Lighthouse'
        ],
        correct: 1,
        explanation: 'Naviguer au clavier uniquement est le test d\'accessibilité le plus direct. Si on ne peut pas accéder à une fonctionnalité au clavier, c\'est une violation WCAG.'
      },
      {
        id: 'HFINAL-Q10',
        question: 'Quelle est la structure optimale des titres pour une page de formation HTML ?',
        options: [
          '<h1> Formation HTML > <h3> Module > <h4> Sous-section (saut de h2)',
          '<h1> Formation HTML > <h2> Module > <h3> Sous-section (hiérarchie descendante)',
          'Tous les titres en <h1> pour le SEO',
          '<h2> comme titre principal pour laisser h1 au logo'
        ],
        correct: 1,
        explanation: 'La hiérarchie h1 > h2 > h3 ne doit jamais sauter de niveau. Un seul h1 pour le sujet principal, h2 pour les sections, h3 pour les sous-sections.'
      }
    ]
  }

};

if (typeof module !== 'undefined') module.exports = QUIZ_DATA;
