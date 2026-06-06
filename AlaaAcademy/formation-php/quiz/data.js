/* ══════════════════════════════════════════════════════════
   Formation PHP — QUIZ_DATA_PHP
   8 modules × 10 questions + PHPFINAL (10 questions)
   { q, choices: [A,B,C,D], answer: 0|1|2|3, expl }
   Distribution answers équilibrée — pas toujours la même lettre
   ══════════════════════════════════════════════════════════ */

const QUIZ_DATA_PHP = {

  /* ── P01 · PHP Bases ──────────────────────────────────── */
  'P01': {
    titre: 'PHP Bases',
    emoji: '🐘',
    couleur: '#8892be',
    module: '01-bases',
    questions: [
      {
        q: "Comment écrit-on la balise d'ouverture PHP standard ?",
        choices: ['<?php', '<php>', '<script php>', '<%php'],
        answer: 0,
        expl: "<?php est la seule balise d'ouverture recommandée. Les formes courtes (<? ou <%) sont désactivées par défaut et déconseillées."
      },
      {
        q: "Quelle fonction affiche le type ET la valeur d'une variable de manière détaillée ?",
        choices: ['gettype()', 'var_dump()', 'print_r()', 'echo'],
        answer: 1,
        expl: "var_dump() affiche le type et la valeur. gettype() retourne seulement le type. print_r() affiche de façon lisible sans les types."
      },
      {
        q: "Quel est l'opérateur de comparaison stricte (valeur ET type) en PHP ?",
        choices: ['==', '!=', '===', '<=>'],
        answer: 2,
        expl: "=== compare la valeur et le type. == effectue une coercition de type (ex : '1' == 1 est vrai). Toujours préférer === pour éviter les surprises."
      },
      {
        q: "Comment déclarer une variable en PHP ?",
        choices: ['let $nom', 'var $nom', '$nom;', '$nom = valeur;'],
        answer: 3,
        expl: "En PHP, toute variable commence par $. Elle n'a pas besoin d'être déclarée avant utilisation, mais doit être initialisée avant d'être lue."
      },
      {
        q: "Parmi ces boucles, laquelle est spécialement conçue pour les tableaux et objets itérables ?",
        choices: ['foreach', 'while', 'do-while', 'for'],
        answer: 0,
        expl: "foreach parcourt automatiquement chaque élément d'un tableau ou d'un Traversable sans gérer un compteur manuel."
      },
      {
        q: "Quel est le résultat de : echo (5 > 3) ? 'vrai' : 'faux'; ?",
        choices: ['false', 'vrai', 'true', '1'],
        answer: 1,
        expl: "L'opérateur ternaire retourne la valeur après ? si la condition est vraie. 5 > 3 est vrai, donc echo affiche 'vrai'."
      },
      {
        q: "Quelle est la différence principale entre == et === en PHP ?",
        choices: ['Il n\'y en a pas', '== compare aussi le type', '=== compare valeur ET type', '=== est déprécié en PHP 8'],
        answer: 2,
        expl: "=== est la comparaison stricte : même valeur, même type. == effectue une conversion de type implicite (1 == '1' est true, mais 1 === '1' est false)."
      },
      {
        q: "Quel opérateur PHP 8 remplace avantageusement un switch simple avec retour de valeur obligatoire ?",
        choices: ['switch', 'case', 'elseif', 'match'],
        answer: 3,
        expl: "match (PHP 8) est plus strict que switch : comparaison stricte (===), pas de break, erreur si aucun bras ne correspond, et retourne une valeur."
      },
      {
        q: "Que vaut $x après : $x = null ?? 'défaut'; ?",
        choices: ["'défaut'", 'null', 'false', '0'],
        answer: 0,
        expl: "L'opérateur null coalescent ?? retourne l'opérande de gauche si elle n'est pas null, sinon celle de droite. Ici $x est null, donc $x vaut 'défaut'."
      },
      {
        q: "Laquelle de ces affirmations sur les constantes PHP est correcte ?",
        choices: ['Seul define() crée des constantes', 'Seul const crée des constantes', 'const et define() sont tous les deux valides', 'let crée des constantes'],
        answer: 2,
        expl: "const et define() créent tous deux des constantes. const est évalué à la compilation (utilisable dans les classes), define() à l'exécution."
      }
    ]
  },

  /* ── P02 · Fonctions & Portée ─────────────────────────── */
  'P02': {
    titre: 'Fonctions & Portée',
    emoji: '⚙️',
    couleur: '#3fb950',
    module: '02-fonctions',
    questions: [
      {
        q: "Quelle syntaxe déclare une arrow function (PHP 7.4+) ?",
        choices: ['() => {}', 'fn() => expr', 'function() => expr', 'arrow function() {}'],
        answer: 1,
        expl: "fn($x) => $x * 2 est la syntaxe des arrow functions PHP 7.4. Elles capturent automatiquement les variables du scope parent (pas besoin de use)."
      },
      {
        q: "Que signifie le type hint ?string dans une signature de fonction PHP ?",
        choices: ['Chaîne obligatoire', 'Chaîne de caractères vide', 'Chaîne nullable : string ou null', 'Erreur de syntaxe'],
        answer: 2,
        expl: "Le ? devant un type signifie nullable. ?string accepte une chaîne de caractères ou null. Introduit en PHP 7.1."
      },
      {
        q: "Quel mot-clé permet d'accéder à une variable globale depuis l'intérieur d'une fonction ?",
        choices: ['global', 'static', 'extern', 'public'],
        answer: 0,
        expl: "global $var; à l'intérieur d'une fonction crée un lien vers la variable globale. Préférer passer les paramètres explicitement pour un code plus testable."
      },
      {
        q: "Comment passer une variable externe à une closure PHP (sans la modifier) ?",
        choices: ['par référence &$var', 'avec static', 'avec extern', 'avec use ($var)'],
        answer: 3,
        expl: "use ($var) capture la variable par valeur au moment de la définition de la closure. use (&$var) la capture par référence (pour la modifier)."
      },
      {
        q: "Que fait static $count = 0; à l'intérieur d'une fonction ?",
        choices: ['Rend $count accessible partout', 'Conserve la valeur entre les appels successifs', 'Interdit la modification de $count', 'Exporte $count'],
        answer: 1,
        expl: "Une variable static dans une fonction est initialisée une seule fois et conserve sa valeur entre les appels. Utile pour la mémoïsation ou les compteurs."
      },
      {
        q: "Quelle syntaxe déclare une fonction acceptant un nombre variable d'arguments ?",
        choices: ['function f(...$args)', 'function f($args[])', 'function f(*args)', 'function f(array $args)'],
        answer: 0,
        expl: "...$args (spread operator) capture tous les arguments supplémentaires dans un tableau. PHP aussi peut utiliser func_get_args(), mais ...$ est la syntaxe moderne."
      },
      {
        q: "Quelle fonction PHP retourne le nombre d'éléments d'un tableau ?",
        choices: ['sizeof()', 'len()', 'length()', 'count()'],
        answer: 3,
        expl: "count() retourne le nombre d'éléments. sizeof() est un alias de count(). len() et length() n'existent pas en PHP natif."
      },
      {
        q: "Une fonction récursive est une fonction qui...",
        choices: ['utilise static', 'retourne une closure', "s'appelle elle-même", 'utilise global'],
        answer: 2,
        expl: "Une fonction récursive s'appelle elle-même. Elle nécessite impérativement un cas de base pour stopper la récursion et éviter un stack overflow."
      },
      {
        q: "Comment déclarer une valeur par défaut pour un paramètre en PHP ?",
        choices: ['function f($x = 10)', 'function f($x := 10)', 'function f($x default 10)', 'function f(default $x = 10)'],
        answer: 0,
        expl: "function f($x = 10) définit 10 comme valeur par défaut si $x n'est pas fourni. Les paramètres avec valeur par défaut doivent être en fin de signature."
      },
      {
        q: "Que retourne une fonction PHP qui ne comporte aucun return explicite ?",
        choices: ['false', 'null', '0', 'undefined'],
        answer: 1,
        expl: "En PHP, une fonction sans return retourne null implicitement. En JS on obtient undefined, différence importante à retenir."
      }
    ]
  },

  /* ── P03 · Tableaux & Chaînes ────────────────────────── */
  'P03': {
    titre: 'Tableaux & Chaînes',
    emoji: '📦',
    couleur: '#f0c419',
    module: '03-tableaux-chaines',
    questions: [
      {
        q: "Quelle fonction retourne un nouveau tableau transformé par une callback appliquée à chaque élément ?",
        choices: ['array_filter()', 'array_reduce()', 'array_map()', 'array_walk()'],
        answer: 2,
        expl: "array_map(fn, $tab) retourne un nouveau tableau. array_filter() filtre, array_reduce() réduit à une valeur, array_walk() modifie en place sans retour."
      },
      {
        q: "Comment ajouter un élément en fin de tableau en PHP (syntaxe courte) ?",
        choices: ['$tab[] = $val', 'push($tab, $val)', '$tab.push($val)', 'append($tab, $val)'],
        answer: 0,
        expl: "$tab[] = $val est la syntaxe PHP idiomatique pour ajouter en fin. array_push($tab, $val) est équivalent mais plus verbeux."
      },
      {
        q: "Que retourne array_filter([1, 0, 2, '', 3]) sans callback ?",
        choices: ['[1, 0, 2]', "[0, '', 3]", "[1, 0, 2, '', 3]", '[1, 2, 3]'],
        answer: 3,
        expl: "Sans callback, array_filter() supprime toutes les valeurs falsy (0, false, null, '', '0'). Il retourne [1, 2, 3] en conservant les indices originaux."
      },
      {
        q: "Quelle fonction PHP coupe une chaîne en tableau selon un séparateur ?",
        choices: ['split()', 'explode()', 'strtok()', 'str_split()'],
        answer: 1,
        expl: "explode(',', 'a,b,c') retourne ['a','b','c']. split() est obsolète. str_split() découpe caractère par caractère. implode() fait l'inverse."
      },
      {
        q: "Que fait array_unique() sur un tableau PHP ?",
        choices: ['Trie par valeur unique', 'Supprime les éléments vides', 'Supprime les valeurs dupliquées', 'Inverse le tableau'],
        answer: 2,
        expl: "array_unique() supprime les doublons et conserve les clés du premier exemplaire. Pour réindexer après, utiliser array_values()."
      },
      {
        q: "Quelle fonction PHP formate une chaîne en injectant des valeurs (comme printf) et retourne le résultat ?",
        choices: ['format()', 'str_replace()', 'str_pad()', 'sprintf()'],
        answer: 3,
        expl: "sprintf('%s a %d ans', 'Alice', 30) retourne 'Alice a 30 ans'. printf() affiche directement. sprintf() retourne la chaîne formée."
      },
      {
        q: "Comment fusionner deux tableaux indexés en PHP ?",
        choices: ['array_merge($a, $b)', '$a + $b uniquement', '$a . $b', '$a[] = $b'],
        answer: 0,
        expl: "array_merge() fusionne et réindexe les clés numériques. L'opérateur + conserve les clés et ne remplace pas les valeurs existantes."
      },
      {
        q: "Que retourne strpos('bonjour', 'jour') ?",
        choices: ['true', '3', '4', "'jour'"],
        answer: 1,
        expl: "strpos() retourne l'index de la première occurrence. 'b'=0,'o'=1,'n'=2,'j'=3 → retourne 3. Si non trouvé, retourne false. Utiliser === pour tester."
      },
      {
        q: "Quelle fonction convertit un tableau PHP en chaîne en insérant un séparateur ?",
        choices: ['concat()', 'join()', 'str_join()', 'implode()'],
        answer: 3,
        expl: "implode(',', ['a','b','c']) retourne 'a,b,c'. join() est un alias de implode(). C'est l'inverse de explode()."
      },
      {
        q: "Quelle fonction PHP recherche une valeur dans un tableau et retourne sa clé si trouvée ?",
        choices: ['array_search()', 'in_array()', 'array_find()', 'array_key_search()'],
        answer: 0,
        expl: "array_search($val, $tab) retourne la clé si trouvée, sinon false. in_array() retourne seulement true/false sans la clé."
      }
    ]
  },

  /* ── P04 · Formulaires & Superglobales ────────────────── */
  'P04': {
    titre: 'Formulaires & Superglobales',
    emoji: '📝',
    couleur: '#79c0ff',
    module: '04-formulaires',
    questions: [
      {
        q: "Quel filtre de filter_var() valide une adresse email ?",
        choices: ['FILTER_EMAIL', 'FILTER_CHECK_EMAIL', 'FILTER_IS_EMAIL', 'FILTER_VALIDATE_EMAIL'],
        answer: 3,
        expl: "filter_var($email, FILTER_VALIDATE_EMAIL) retourne l'email si valide, false sinon. C'est la méthode recommandée — plus robuste qu'une regex maison."
      },
      {
        q: "Quelle superglobale contient les données d'un formulaire envoyé avec method='POST' ?",
        choices: ['$_REQUEST', '$_POST', '$_DATA', '$_FORM'],
        answer: 1,
        expl: "$_POST contient les données POST. $_GET pour les paramètres URL. $_REQUEST fusionne GET + POST + COOKIE (déconseillé, ambigu)."
      },
      {
        q: "Quelle fonction PHP est essentielle pour prévenir les attaques XSS lors de l'affichage de données utilisateur ?",
        choices: ['htmlspecialchars()', 'stripslashes()', 'addslashes()', 'base64_encode()'],
        answer: 0,
        expl: "htmlspecialchars() convertit < > & \" ' en entités HTML. Toujours l'appliquer avant d'insérer des données dans le HTML. Passer ENT_QUOTES pour les attributs."
      },
      {
        q: "Que signifie l'acronyme CSRF ?",
        choices: ['Cross-Site Request Script', 'Cross-Site Response Forgery', 'Cross-Site Request Forgery', 'Cross-Source Request Forgery'],
        answer: 2,
        expl: "CSRF (Cross-Site Request Forgery) force un utilisateur authentifié à exécuter des actions non souhaitées. On le prévient avec un token de session unique par formulaire."
      },
      {
        q: "Quel attribut HTML limite les types de fichiers acceptés par un input file ?",
        choices: ['type=\"image\"', 'accept=\".jpg,.png\"', 'filter=\"image\"', 'mime=\"image/png\"'],
        answer: 1,
        expl: "L'attribut accept filtre les fichiers dans la boîte de dialogue. Mais c'est contournable côté client — valider AUSSI le MIME côté serveur est indispensable."
      },
      {
        q: "Comment récupérer le paramètre 'q' d'une URL comme /search?q=php en PHP ?",
        choices: ['$_DATA[\"q\"]', 'getParam(\"q\")', '$_FORM[\"q\"]', '$_GET[\"q\"]'],
        answer: 3,
        expl: "$_GET['q'] lit les paramètres de l'URL (query string). Toujours valider/sanitiser avant utilisation. Ne jamais faire confiance aux données utilisateur."
      },
      {
        q: "Quelle est la bonne pratique pour implémenter un token anti-CSRF ?",
        choices: ['Le stocker en cookie', "Le passer en URL", 'Le stocker en $_SESSION et le vérifier au submit', 'Le générer côté client en JavaScript'],
        answer: 2,
        expl: "Le token CSRF doit être généré côté serveur (bin2hex(random_bytes(32))), stocké en session, inclus dans le formulaire (champ caché), puis vérifié à la soumission."
      },
      {
        q: "Quelle est la différence entre htmlspecialchars() et strip_tags() ?",
        choices: ['htmlspecialchars() échappe les balises, strip_tags() les supprime', 'Ce sont des synonymes', 'strip_tags() est plus sécurisé pour les XSS', 'htmlspecialchars() supprime les balises'],
        answer: 0,
        expl: "htmlspecialchars() transforme < en &lt; (le contenu reste visible). strip_tags() supprime complètement les balises HTML. Pour l'affichage, htmlspecialchars() est préféré."
      },
      {
        q: "Quelle clé du tableau $_FILES contient le type MIME déclaré par le navigateur ?",
        choices: ['$_FILES[\"f\"][\"mime\"]', '$_FILES[\"f\"][\"format\"]', '$_FILES[\"f\"][\"content_type\"]', '$_FILES[\"f\"][\"type\"]'],
        answer: 3,
        expl: "$_FILES['f']['type'] contient le MIME déclaré par le client — mais il peut être falsifié ! Utiliser finfo_file() côté serveur pour vérifier le vrai MIME."
      },
      {
        q: "Quelle fonction PHP déplace le fichier temporaire uploadé vers sa destination finale ?",
        choices: ['copy_uploaded_file()', 'move_uploaded_file()', 'save_uploaded_file()', 'store_file()'],
        answer: 1,
        expl: "move_uploaded_file($tmp, $dest) vérifie d'abord que le fichier provient bien d'un upload HTTP (sécurité), puis le déplace. Ne jamais utiliser rename() pour les uploads."
      }
    ]
  },

  /* ── P05 · Sessions, Fichiers & Cookies ──────────────── */
  'P05': {
    titre: 'Sessions & Fichiers',
    emoji: '🔑',
    couleur: '#f78166',
    module: '05-fichiers-sessions',
    questions: [
      {
        q: "Quelle fonction doit être appelée avant toute utilisation de $_SESSION ?",
        choices: ['session_start()', 'init_session()', 'start_session()', 'session_init()'],
        answer: 0,
        expl: "session_start() doit être appelée en début de script, avant tout envoi de HTML. Elle crée ou reprend la session. Toujours placer au sommet du fichier PHP."
      },
      {
        q: "Quelle fonction PHP lit un fichier entier dans une chaîne de caractères en une seule instruction ?",
        choices: ['fread()', 'fgets()', 'file_get_contents()', 'readfile()'],
        answer: 2,
        expl: "file_get_contents($path) est la façon la plus simple de lire un fichier. fread() nécessite fopen(). readfile() affiche directement sans retourner la chaîne."
      },
      {
        q: "Quelle pratique protège contre le session fixation en PHP ?",
        choices: ['Désactiver les sessions', 'session_regenerate_id(true)', 'Utiliser session_commit()', "Stocker l'IP en session"],
        answer: 1,
        expl: "session_regenerate_id(true) attribue un nouvel ID de session et supprime l'ancien. À appeler systématiquement après une connexion réussie."
      },
      {
        q: "Quel flag de setcookie() empêche le cookie d'être lu par JavaScript ?",
        choices: ['secure', 'samesite', 'path', 'httponly'],
        answer: 3,
        expl: "httponly: true interdit l'accès au cookie via document.cookie. Protège contre le vol de cookie par XSS. À combiner avec secure: true (HTTPS uniquement)."
      },
      {
        q: "Quelle fonction PHP vérifie si un fichier existe sur le système de fichiers ?",
        choices: ['is_file()', 'file_check()', 'file_exists()', 'check_file()'],
        answer: 2,
        expl: "file_exists() retourne true si le fichier ou dossier existe. is_file() vérifie que c'est bien un fichier (pas un dossier). is_readable() teste les permissions."
      },
      {
        q: "Pour détruire complètement une session PHP (déconnexion), que faut-il faire ?",
        choices: ['session_unset() + session_destroy() + supprimer le cookie session', 'unset($_SESSION) uniquement', '$_SESSION = [] uniquement', 'session_clear()'],
        answer: 0,
        expl: "Destruction complète : session_unset() vide les variables, session_destroy() supprime le fichier serveur, puis setcookie(session_name(),'',time()-3600) supprime le cookie."
      },
      {
        q: "Que fait file_put_contents($fichier, $données) si le fichier existe déjà ?",
        choices: ['Génère une erreur fatale', 'Retourne false', 'Ajoute au contenu existant', 'Écrase le contenu'],
        answer: 3,
        expl: "file_put_contents() écrase le contenu par défaut. Pour ajouter sans écraser, passer le flag FILE_APPEND comme 3e argument."
      },
      {
        q: "Pour ajouter du contenu à un fichier sans l'écraser, quel flag passer à file_put_contents() ?",
        choices: ['FILE_SKIP', 'FILE_APPEND', 'APPEND_FILE', 'FILE_ADD'],
        answer: 1,
        expl: "FILE_APPEND ajoute les données à la fin du fichier. Exemple : file_put_contents('log.txt', $ligne, FILE_APPEND | LOCK_EX) pour écrire en toute sécurité."
      },
      {
        q: "Quelle superglobale PHP donne accès aux cookies envoyés par le navigateur ?",
        choices: ['$_COOKIE', '$_SESSION', '$_GET', '$_BROWSER'],
        answer: 0,
        expl: "$_COOKIE contient les cookies reçus du client. Ils sont envoyés par le navigateur à chaque requête. Ne jamais faire confiance à leur valeur sans validation."
      },
      {
        q: "Quelle est la durée de vie d'un cookie en PHP si expires est défini à 0 ?",
        choices: ['1 heure', '24 heures', "Jusqu'à la fermeture du navigateur (cookie de session)", '30 jours'],
        answer: 2,
        expl: "expires = 0 crée un cookie de session qui disparaît à la fermeture du navigateur. Pour une durée précise : time() + 3600 (1h) ou time() + 86400*30 (30j)."
      }
    ]
  },

  /* ── P06 · POO ────────────────────────────────────────── */
  'P06': {
    titre: 'POO — Classes & Objets',
    emoji: '🏗️',
    couleur: '#d2a8ff',
    module: '06-poo',
    questions: [
      {
        q: "Comment appelle-t-on le constructeur de la classe parente depuis une sous-classe PHP ?",
        choices: ['$this->__construct()', 'self::__construct()', 'super()', 'parent::__construct()'],
        answer: 3,
        expl: "parent::__construct() appelle le constructeur de la classe parente. self:: référence la classe courante. parent:: référence la classe parente directe."
      },
      {
        q: "Quel modificateur d'accès rend un membre accessible dans la classe ET ses sous-classes, mais pas de l'extérieur ?",
        choices: ['public', 'protected', 'private', 'internal'],
        answer: 1,
        expl: "protected : accessible dans la classe et ses descendants. public : partout. private : uniquement dans la classe déclarante (pas même les sous-classes)."
      },
      {
        q: "Quel mécanisme PHP permet de définir un contrat que les classes doivent respecter (signatures de méthodes) ?",
        choices: ['abstract class', 'trait', 'interface', 'extends'],
        answer: 2,
        expl: "Une interface déclare des méthodes sans implémentation. Les classes qui implements l'interface doivent fournir l'implémentation. Une classe peut implémenter plusieurs interfaces."
      },
      {
        q: "Quelle méthode magique PHP est automatiquement appelée quand on utilise echo $objet; ?",
        choices: ['__toString()', '__echo()', '__print()', '__cast()'],
        answer: 0,
        expl: "__toString() doit retourner une chaîne. Sans cette méthode, echo d'un objet provoque une erreur. Elle est aussi appelée lors de la concaténation de chaînes."
      },
      {
        q: "Qu'est-ce qu'un trait en PHP ?",
        choices: ["Une interface avec implémentation obligatoire", "Une classe concrète héritée", "Une classe abstraite", "Un mécanisme de réutilisation de code horizontal (copié dans la classe)"],
        answer: 3,
        expl: "Un trait est un groupe de méthodes réutilisables injectées dans des classes via use. Contourne la limitation de l'héritage simple sans créer une hiérarchie."
      },
      {
        q: "Comment déclarer une propriété statique dans une classe PHP ?",
        choices: ['property $count = 0;', 'static $count = 0;', '$this->count = 0;', 'shared $count = 0;'],
        answer: 1,
        expl: "Les propriétés statiques (static $count) appartiennent à la classe, pas aux instances. Accès via NomClasse::$count ou self::$count / static::$count à l'intérieur."
      },
      {
        q: "Quel mot-clé crée une instance d'une classe en PHP ?",
        choices: ['new', 'create', 'instance', 'init'],
        answer: 0,
        expl: "$obj = new MaClasse() crée une instance en appelant __construct(). Le mot-clé new alloue la mémoire et retourne l'objet."
      },
      {
        q: "Une classe abstraite en PHP peut-elle être instanciée directement ?",
        choices: ['Oui, toujours', 'Oui si elle a un constructeur public', 'Non, jamais', 'Seulement avec une factory'],
        answer: 2,
        expl: "Une classe abstraite ne peut pas être instanciée. Elle sert de base pour des sous-classes qui doivent implémenter ses méthodes abstraites."
      },
      {
        q: "Quelle méthode magique PHP est déclenchée quand on accède à une propriété qui n'existe pas ?",
        choices: ['__missing()', '__get()', '__access()', '__property()'],
        answer: 1,
        expl: "__get($name) est appelée lors de la lecture d'une propriété inaccessible. __set($name, $value) pour l'écriture. __isset() pour isset(), __unset() pour unset()."
      },
      {
        q: "Comment une classe PHP peut-elle implémenter plusieurs interfaces simultanément ?",
        choices: ['class A extends B, C {}', 'class A implements B {} class A implements C {}', 'class A uses B, C {}', 'class A implements B, C {}'],
        answer: 3,
        expl: "class A implements B, C permet d'implémenter plusieurs interfaces (séparées par des virgules). PHP n'autorise l'héritage que d'une seule classe, mais de multiples interfaces."
      }
    ]
  },

  /* ── P07 · MySQL & PDO ───────────────────────────────── */
  'P07': {
    titre: 'MySQL & PDO',
    emoji: '🗄️',
    couleur: '#00758f',
    module: '07-mysql-pdo',
    questions: [
      {
        q: "Quel attribut PDO configure la gestion des erreurs pour déclencher des exceptions ?",
        choices: ['PDO::ATTR_DEFAULT_FETCH_MODE', 'PDO::ERRMODE_SILENT', 'PDO::ERRMODE_EXCEPTION', 'PDO::ATTR_PERSISTENT'],
        answer: 2,
        expl: "PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION déclenche une PDOException sur erreur SQL. C'est le mode recommandé pour pouvoir attraper les erreurs avec try/catch."
      },
      {
        q: "Quelle méthode PDO exécute un SELECT et retourne un objet PDOStatement itérable ?",
        choices: ['query()', 'exec()', 'select()', 'fetch()'],
        answer: 0,
        expl: "query() exécute une requête et retourne un PDOStatement. exec() exécute une requête sans retourner de résultat (INSERT/UPDATE/DELETE) et retourne le nombre de lignes affectées."
      },
      {
        q: "Pourquoi les requêtes préparées sont-elles essentielles pour la sécurité ?",
        choices: ['Elles sont plus rapides', 'La syntaxe est plus propre', 'Elles améliorent la lisibilité', 'Elles préviennent les injections SQL'],
        answer: 3,
        expl: "Les requêtes préparées séparent le code SQL des données. Les paramètres sont traités comme des données (jamais interprétés comme du SQL), empêchant les injections."
      },
      {
        q: "Quelle méthode d'un PDOStatement récupère toutes les lignes du résultat d'un coup ?",
        choices: ['fetch()', 'fetchAll()', 'fetchRow()', 'getAll()'],
        answer: 1,
        expl: "fetchAll(PDO::FETCH_ASSOC) retourne un tableau de tableaux associatifs. fetch() retourne ligne par ligne. Utiliser FETCH_ASSOC pour éviter les doublons numériques."
      },
      {
        q: "Quel est le rôle de beginTransaction() en PDO ?",
        choices: ['Ouvrir la connexion à la BDD', 'Vider les tables', 'Démarrer une unité de travail atomique (tout réussit ou tout est annulé)', 'Activer le mode de requête préparée'],
        answer: 2,
        expl: "beginTransaction() + commit() / rollBack() garantit l'atomicité : soit toutes les opérations réussissent et sont commitées, soit une erreur annule tout (rollBack)."
      },
      {
        q: "Quelle est la syntaxe correcte pour passer un paramètre nommé à une requête préparée PDO ?",
        choices: ['$stmt->execute([\':id\' => $val])', '$stmt->set(\':id\', $val)', '$stmt->param(\':id\', $val)', '$stmt->assign(\':id\', $val)'],
        answer: 0,
        expl: "$stmt->execute([':id' => $val]) lie les paramètres nommés. Alternativement, bindParam(':id', $var) ou bindValue(':id', $val) permettent plus de contrôle (type PDO::PARAM_INT)."
      },
      {
        q: "Quelle clause SQL est utilisée pour joindre deux tables sur une clé commune ?",
        choices: ['COMBINE', 'MERGE', 'CONNECT', 'JOIN'],
        answer: 3,
        expl: "JOIN (ou INNER JOIN) retourne les lignes correspondantes dans les deux tables. LEFT JOIN retourne toutes les lignes de la table de gauche même sans correspondance."
      },
      {
        q: "Que se passe-t-il si on appelle rollBack() après une erreur dans une transaction PDO ?",
        choices: ['Les modifications partielles sont sauvegardées', 'Toutes les modifications de la transaction sont annulées', 'La connexion PDO est fermée', 'rollBack() est ignoré si aucun commit'],
        answer: 1,
        expl: "rollBack() annule toutes les modifications depuis beginTransaction(). À appeler dans le catch d'une try/catch pour garantir la cohérence des données."
      },
      {
        q: "Quelle méthode PDO retourne l'ID auto-incrémenté du dernier enregistrement inséré ?",
        choices: ['lastInsertId()', 'getLastId()', 'insertId()', 'lastId()'],
        answer: 0,
        expl: "$pdo->lastInsertId() retourne l'ID généré par le dernier INSERT avec AUTO_INCREMENT. À appeler sur l'objet PDO (pas le PDOStatement)."
      },
      {
        q: "Quelle clause SQL permet d'afficher uniquement les résultats de la page 2 (10 éléments par page) ?",
        choices: ['LIMIT 10 SKIP 10', 'FETCH ROWS 10 AFTER 10', 'LIMIT 10 OFFSET 10', 'PAGE 2 SIZE 10'],
        answer: 2,
        expl: "LIMIT 10 OFFSET 10 : prendre 10 lignes en sautant les 10 premières. Formule : OFFSET = (page - 1) × par_page. Ajouter ORDER BY pour des résultats cohérents."
      }
    ]
  },

  /* ── P08 · API REST & JSON ────────────────────────────── */
  'P08': {
    titre: 'API REST & JSON',
    emoji: '🔗',
    couleur: '#f85149',
    module: '08-api-rest',
    questions: [
      {
        q: "Quel code de statut HTTP signifie qu'une ressource a été créée avec succès ?",
        choices: ['200 OK', '201 Created', '204 No Content', '200 Created'],
        answer: 1,
        expl: "201 Created est retourné après un POST réussi qui crée une ressource. 200 OK pour les GET/PUT réussis. 204 No Content pour un DELETE réussi sans corps."
      },
      {
        q: "Quelle fonction PHP encode un tableau/objet en chaîne JSON ?",
        choices: ['to_json()', 'json_stringify()', 'json_format()', 'json_encode()'],
        answer: 3,
        expl: "json_encode($data, JSON_PRETTY_PRINT) encode en JSON. json_decode($str, true) fait l'inverse (le 2e argument true retourne un tableau associatif)."
      },
      {
        q: "Comment lire le corps d'une requête POST envoyée au format JSON en PHP ?",
        choices: ["json_decode(file_get_contents('php://input'), true)", '$_POST[\"body\"]', '$_JSON[\"data\"]', 'getJsonBody()'],
        answer: 0,
        expl: "php://input est un flux en lecture seule qui contient le corps brut de la requête. Indispensable pour les API REST qui reçoivent du JSON (pas form-data)."
      },
      {
        q: "Quel header PHP doit être envoyé pour indiquer que la réponse est au format JSON ?",
        choices: ["send('Content-Type: text/plain')", "setHeader('json')", "header('Content-Type: application/json')", "response->json()"],
        answer: 2,
        expl: "header('Content-Type: application/json; charset=utf-8') doit être envoyé avant toute sortie. Sans ce header, le client peut mal interpréter la réponse."
      },
      {
        q: "Quelle méthode HTTP est idempotente et sert à récupérer des ressources sans effet de bord ?",
        choices: ['POST', 'GET', 'PATCH', 'PUT'],
        answer: 1,
        expl: "GET est idempotent (appels multiples = même résultat) et sûr (pas de modification). POST crée, PUT remplace complètement, PATCH modifie partiellement."
      },
      {
        q: "Que signifie CORS (Cross-Origin Resource Sharing) ?",
        choices: ['Content Object Resource Sharing', 'Cross-Origin Resource Syntax', 'Cross-Object Resource System', 'Mécanisme de partage de ressources entre origines différentes'],
        answer: 3,
        expl: "CORS est un mécanisme de sécurité du navigateur qui bloque les requêtes vers une autre origine (domaine/port). Le serveur autorise les origines via des headers Access-Control-*."
      },
      {
        q: "Quel code HTTP retourner quand une ressource demandée n'est pas trouvée ?",
        choices: ['404 Not Found', '400 Bad Request', '403 Forbidden', '500 Internal Server Error'],
        answer: 0,
        expl: "404 Not Found : ressource introuvable. 400 : requête malformée. 403 : accès refusé (authentifié mais non autorisé). 401 : non authentifié. 500 : erreur serveur."
      },
      {
        q: "Quel header PHP autorise toutes les origines à accéder à l'API (CORS ouvert) ?",
        choices: ["header('Access-Control: *')", "header('Allow-Origin: *')", "header('Access-Control-Allow-Origin: *')", "header('CORS: allow')"],
        answer: 2,
        expl: "header('Access-Control-Allow-Origin: *') autorise toutes les origines. En production, spécifier les origines autorisées : header('Access-Control-Allow-Origin: https://monsite.fr')."
      },
      {
        q: "Comment vérifier la méthode HTTP de la requête en cours en PHP ?",
        choices: ['$_SERVER[\"HTTP_METHOD\"]', 'method()', 'getMethod()', '$_SERVER[\"REQUEST_METHOD\"]'],
        answer: 3,
        expl: "$_SERVER['REQUEST_METHOD'] retourne 'GET', 'POST', 'PUT', 'DELETE', etc. Toujours vérifier cette valeur pour router correctement les requêtes API."
      },
      {
        q: "Quel code HTTP retourner après un DELETE réussi qui ne retourne aucun corps de réponse ?",
        choices: ['200 OK', '204 No Content', '202 Accepted', '201 Created'],
        answer: 1,
        expl: "204 No Content indique succès sans corps de réponse. 200 avec {} est aussi acceptable mais 204 est plus sémantique pour signaler explicitement l'absence de contenu."
      }
    ]
  },

  /* ── PHPFINAL · QCM Bilan ─────────────────────────────── */
  'PHPFINAL': {
    titre: 'QCM Final PHP',
    emoji: '🏆',
    couleur: '#8892be',
    module: null,
    questions: [
      {
        q: "Quelle instruction PHP affiche du texte directement dans la réponse HTTP ?",
        choices: ['echo', 'print_r()', 'var_dump()', 'display()'],
        answer: 0,
        expl: "echo est la construction de langage (pas une fonction) pour afficher. print() est similaire mais retourne 1. print_r() et var_dump() sont pour le débogage."
      },
      {
        q: "Quelle est la méthode recommandée pour se protéger des injections SQL avec PDO ?",
        choices: ["mysql_real_escape_string()", "Valider les inputs avec filter_var() uniquement", "Requêtes préparées avec bindParam() ou execute([':id' => $val])", "Encoder les données en base64"],
        answer: 2,
        expl: "Les requêtes préparées séparent le code SQL des données. Les paramètres ne sont jamais interprétés comme du SQL, rendant l'injection impossible."
      },
      {
        q: "Quelle superglobale PHP contient les informations du serveur et de la requête HTTP (méthode, URI, IP...) ?",
        choices: ['$_REQUEST', '$_SERVER', '$_ENV', '$_GLOBAL'],
        answer: 1,
        expl: "$_SERVER est remplie par le serveur web. $_SERVER['REQUEST_METHOD'], ['REQUEST_URI'], ['REMOTE_ADDR']... $_ENV contient les variables d'environnement système."
      },
      {
        q: "Dans l'architecture MVC, quel rôle le front controller (index.php) joue-t-il ?",
        choices: ['Afficher les vues', "Gérer la BDD", 'Contenir la logique métier', 'Recevoir toutes les requêtes et les router vers les bons controllers'],
        answer: 3,
        expl: "Le front controller est le point d'entrée unique. Il parse l'URL, instancie le bon controller et lui passe la requête. C'est le pattern qu'utilisent Laravel, Symfony, etc."
      },
      {
        q: "Laquelle de ces variables n'est PAS une superglobale PHP valide ?",
        choices: ['$_GLOBAL', '$_COOKIE', '$_FILES', '$_SESSION'],
        answer: 0,
        expl: "$_GLOBAL n'existe pas. La bonne superglobale est $GLOBALS (sans underscore et sans $). Les vraies superglobales : $_GET, $_POST, $_SESSION, $_COOKIE, $_FILES, $_SERVER, $_ENV..."
      },
      {
        q: "Quelle fonction PHP est recommandée pour hasher un mot de passe de façon sécurisée ?",
        choices: ['md5()', 'sha1()', 'password_hash()', 'crypt()'],
        answer: 2,
        expl: "password_hash($pass, PASSWORD_BCRYPT) applique bcrypt avec salage automatique. md5 et sha1 sont cryptographiquement insuffisants pour les mots de passe. Vérifier avec password_verify()."
      },
      {
        q: "Dans le pattern MVC, quel composant est responsable de la logique métier et de l'accès aux données ?",
        choices: ['View', 'Controller', 'Router', 'Model'],
        answer: 3,
        expl: "Le Model gère les données et la logique métier (requêtes BDD, règles de validation). La View affiche. Le Controller orchestre : reçoit la requête, appelle le Model, envoie les données à la View."
      },
      {
        q: "Quelle méthode PHP régénère l'ID de session après une connexion réussie ?",
        choices: ['session_start() à nouveau', 'session_regenerate_id(true)', 'unset($_SESSION)', 'Créer manuellement un nouveau cookie'],
        answer: 1,
        expl: "session_regenerate_id(true) attribue un nouvel ID et supprime l'ancien fichier session. Le paramètre true est crucial pour éviter le session fixation."
      },
      {
        q: "Quelle fonction PHP vérifie si une variable est définie et n'est pas null ?",
        choices: ['isset()', 'defined()', '!is_null() uniquement', 'exists()'],
        answer: 0,
        expl: "isset($var) retourne true si la variable est définie et pas null. empty() retourne true pour null, 0, '', false, []. defined() est pour les constantes."
      },
      {
        q: "Quelle est la bonne pratique pour retourner une erreur dans une API REST PHP ?",
        choices: ["die('Erreur: ' . $msg)", 'exit(1)', "json_encode(['error' => $msg]) avec http_response_code()", 'throw new Exception() sans catch'],
        answer: 2,
        expl: "Une API REST doit toujours retourner du JSON valide avec le bon code HTTP : http_response_code(404); echo json_encode(['error' => 'Not found']); exit;. Ne jamais die() en production."
      }
    ]
  }

};
