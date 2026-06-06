/* Formation Symfony Backend — Données QCM */
var QUIZ_DATA_SF = {

  SF01: {
    id: 'SF01', emoji: '🏗️', titre: 'PHP Objet & Symfony Bootstrap', couleur: '#8892be',
    questions: [
      {
        q: "Quelle commande crée un nouveau projet Symfony avec les packages web complets (webapp) ?",
        choices: ["composer require symfony/symfony","composer create-project symfony/skeleton mon-projet","symfony new mon-projet --webapp","symfony install mon-projet --full"],
        answer: 2,
        expl: "--webapp installe le skeleton Symfony + tous les packages courants (Twig, Doctrine, Form, Security…) via Flex. Sans --webapp, on obtient le microframework minimal."
      },
      {
        q: "Que fait Symfony Flex lors de l'installation d'un package avec composer require ?",
        choices: ["Exécute automatiquement la recipe : copie les fichiers de config, crée des variables .env, active le bundle","Génère les entités Doctrine automatiquement","Configure les routes du bundle installé","Enregistre le bundle dans AppKernel.php"],
        answer: 0,
        expl: "Flex lit la recette du package depuis le dépôt symfony/recipes. Par exemple, composer require symfony/orm-pack crée config/packages/doctrine.yaml et met à jour .env avec DATABASE_URL."
      },
      {
        q: "Dans quelle variable d'environnement Symfony configure-t-on l'environnement d'exécution (prod/dev/test) ?",
        choices: ["SYMFONY_ENV","SF_ENVIRONMENT","ENVIRONMENT","APP_ENV"],
        answer: 3,
        expl: "APP_ENV=dev active le profiler, les logs verbeux et le mode debug. APP_ENV=prod désactive tout ça et active l'OPcache. La valeur est lue dans public/index.php et bin/console."
      },
      {
        q: "Quelle est la différence fondamentale entre une interface et une classe abstraite en PHP ?",
        choices: ["Une interface peut avoir des méthodes avec corps, une classe abstraite non","Une interface ne contient que des signatures (sans corps) et peut être implémentée par plusieurs classes ; une classe abstraite peut avoir des méthodes concrètes et des propriétés","On peut instancier une classe abstraite mais pas une interface","Les interfaces sont ignorées par le DI container Symfony"],
        answer: 1,
        expl: "Une classe peut implémenter plusieurs interfaces (pseudo-héritage multiple) mais n'étendre qu'une classe abstraite. Symfony se base massivement sur les interfaces pour le container : LoggerInterface, EntityManagerInterface, etc."
      },
      {
        q: "Quel fichier Symfony configure les services, le container de dépendances et l'autowiring ?",
        choices: ["config/bundles.php","config/routes.yaml","config/services.yaml","src/Kernel.php"],
        answer: 2,
        expl: "config/services.yaml déclare autowire: true et autoconfigure: true pour tous les services dans src/. On peut y surcharger des paramètres, définir des aliases d'interface et binder des arguments."
      },
      {
        q: "Que signifie le mot-clé readonly sur une propriété PHP 8.1 ?",
        choices: ["La propriété ne peut être assignée qu'une fois (dans le constructeur) et ne peut plus être modifiée après","La propriété est accessible publiquement mais en écriture seulement depuis l'extérieur","La propriété est automatiquement initialisée à null","La propriété ne peut pas être sérialisée"],
        answer: 0,
        expl: "readonly garantit l'immuabilité. Toute réassignation après l'initialisation lève une Error. Très utile pour les DTOs et les Value Objects. PHP 8.2 ajoute les classes readonly."
      },
      {
        q: "Quelle commande du MakerBundle génère un controller vide avec une route ?",
        choices: ["symfony create:controller ArticleController","bin/console generate:controller ArticleController","bin/console make:crud ArticleController","bin/console make:controller ArticleController"],
        answer: 3,
        expl: "make:controller crée src/Controller/ArticleController.php avec une route #[Route] et son template Twig associé. make:crud génère le CRUD complet avec formulaire."
      },
      {
        q: "Quel répertoire contient le code source PHP (entités, controllers, services) d'une application Symfony ?",
        choices: ["lib/","app/","src/","core/"],
        answer: 2,
        expl: "La structure Symfony place tout le code applicatif dans src/ avec le namespace App\\. Les templates vont dans templates/, la config dans config/, les assets dans assets/, les binaires dans bin/."
      },
      {
        q: "Que fait un trait PHP dans le contexte de la programmation orientée objet ?",
        choices: ["Permet la réutilisation horizontale de méthodes dans plusieurs classes sans héritage","Crée automatiquement une classe enfant","Permet l'héritage multiple de classes concrètes","Encapsule des méthodes statiques uniquement"],
        answer: 0,
        expl: "Les traits résolvent le problème de l'héritage simple de PHP. Doctrine utilise TimestampableEntity, Symfony Security utilise des traits pour UserTrait. Un trait peut avoir des propriétés et méthodes concrètes."
      },
      {
        q: "Quel fichier Symfony liste les bundles activés selon l'environnement ?",
        choices: ["config/kernel.php","src/Kernel.php","config/framework.yaml","config/bundles.php"],
        answer: 3,
        expl: "config/bundles.php retourne un tableau [BundleClass::class => ['all' => true]]. Flex le met à jour automatiquement à chaque composer require. ['dev' => true, 'test' => true] active un bundle uniquement en dev/test."
      }
    ]
  },

  SF02: {
    id: 'SF02', emoji: '🛣️', titre: 'Routing & Controllers', couleur: '#0A6EB4',
    questions: [
      {
        q: "Comment définir une route Symfony avec les attributs PHP 8 ?",
        choices: ["@Route(\"/articles\", name=\"article_index\")","#[Route('/articles', name: 'article_index', methods: ['GET'])]","Route::get('/articles', 'ArticleController::index')","#[Path('/articles', as: 'article_index')]"],
        answer: 1,
        expl: "Les attributs PHP 8 (#[...]) remplacent les annotations Doctrine (@...). name définit le nom de route, methods restreint les méthodes HTTP. bin/console debug:router liste toutes les routes."
      },
      {
        q: "Comment accéder à la valeur d'un paramètre de route {id} dans une méthode de controller ?",
        choices: ["$_GET['id']","$request->get('id')","$this->params->get('id')","En déclarant un paramètre dans la méthode avec le même nom : public function show(int $id)"],
        answer: 3,
        expl: "Symfony injecte automatiquement les paramètres de route dans la méthode. Avec le MapEntity resolver (ValueResolver), public function show(Article $article) retourne directement l'entité depuis la base."
      },
      {
        q: "Que retourne la méthode render() d'un controller Symfony ?",
        choices: ["Un objet Response contenant le rendu Twig de la vue","Un tableau PHP associatif avec les données de la vue","Un objet View converti par le kernel","Une chaîne HTML brute"],
        answer: 0,
        expl: "$this->render('article/index.html.twig', ['articles' => $articles]) retourne un Response. Twig est rendu côté serveur. Pour du JSON : $this->json($data) retourne une JsonResponse."
      },
      {
        q: "Comment générer l'URL d'une route nommée article_show dans un controller Symfony ?",
        choices: ["$this->url('article_show', ['id' => 1])","route('article_show', ['id' => 1])","$this->generateUrl('article_show', ['id' => 1])","url_for('article_show', ['id' => 1])"],
        answer: 2,
        expl: "generateUrl() est un raccourci d'AbstractController pour le service UrlGeneratorInterface. Pour une URL absolue : generateUrl('...', [], UrlGeneratorInterface::ABSOLUTE_URL). Dans Twig : {{ path('article_show', {id: article.id}) }}."
      },
      {
        q: "Quel raccourci AbstractController retourne une réponse JSON avec le bon Content-Type ?",
        choices: ["return $this->renderJson($data, 200)","return $this->json($data, Response::HTTP_CREATED)","return response()->json($data)","return $this->asJson($data)"],
        answer: 1,
        expl: "$this->json() sérialise avec le composant Serializer de Symfony, ajoute Content-Type: application/json et accepte un 2ème argument pour le code HTTP (201 pour création, 200 par défaut)."
      },
      {
        q: "Comment restreindre une route aux seules méthodes HTTP POST et PUT ?",
        choices: ["#[Route('/items', request: ['POST', 'PUT'])]","#[Route('/items', allow: ['POST', 'PUT'])]","#[Route('/items', http: ['POST', 'PUT'])]","#[Route('/items', methods: ['POST', 'PUT'])]"],
        answer: 3,
        expl: "methods prend un tableau de verbes HTTP. Une requête GET sur cette route retournerait une 405 Method Not Allowed. On peut aussi mettre methods: ['GET'] pour une route en lecture seule."
      },
      {
        q: "Qu'est-ce que le mécanisme Value Resolver (ex-ParamConverter) Symfony ?",
        choices: ["Un système qui convertit automatiquement un paramètre de route en objet — ex: {id} → entité Doctrine récupérée en base","Un service qui transforme les formulaires Twig en JSON","Un système de cache pour les paramètres de configuration","Un transformateur de réponse HTTP"],
        answer: 0,
        expl: "#[MapEntity(id: 'id')] ou simplement typer Article $article dans la signature : Symfony fait le findOrFail automatiquement. Si l'entité est introuvable, une 404 est levée automatiquement."
      },
      {
        q: "Comment effectuer une redirection vers une route nommée dans un controller Symfony ?",
        choices: ["return $this->redirect('article_index')","return $this->forward('article_index')","return $this->redirectToRoute('article_index')","return redirect()->route('article_index')"],
        answer: 2,
        expl: "redirectToRoute() génère une réponse 302. Pour un 301 permanent : redirectToRoute('...', [], 301). $this->redirect($url) redirige vers une URL absolue. forward() délègue sans redirection HTTP."
      },
      {
        q: "Quel objet Symfony encapsule toutes les données d'une requête HTTP entrante ?",
        choices: ["HttpRequest","Symfony\\Component\\HttpFoundation\\Request","Symfony\\Http\\RequestObject","RequestBag"],
        answer: 1,
        expl: "Request expose $request->query (GET), $request->request (POST), $request->files, $request->headers, $request->cookies, $request->attributes (paramètres de route). C'est une abstraction propre de $_SERVER."
      },
      {
        q: "Comment ajouter un message flash dans un controller Symfony (AbstractController) ?",
        choices: ["$session->flash('success', 'Sauvegardé')","$request->getSession()->addMessage('success', 'Sauvegardé')","$this->flashBag()->add('success', 'Sauvegardé')","$this->addFlash('success', 'Sauvegardé')"],
        answer: 3,
        expl: "addFlash() est un raccourci d'AbstractController. Dans Twig : {% for msg in app.flashes('success') %}...{% endfor %}. Les messages flash sont stockés en session et consommés une seule fois."
      }
    ]
  },

  SF03: {
    id: 'SF03', emoji: '🎨', titre: 'Twig & Templates', couleur: '#3fb950',
    questions: [
      {
        q: "Quelle syntaxe Twig affiche une variable en échappant automatiquement le HTML ?",
        choices: ["{{ variable }}","{! variable !}","<% variable %>","{# variable #}"],
        answer: 0,
        expl: "{{ }} échappe les caractères HTML (<, >, \", &). {!! !!} n'existe pas dans Twig (c'est Blade). Pour du HTML brut : {{ variable|raw }}. {# #} sont des commentaires Twig."
      },
      {
        q: "Comment hériter d'un template parent dans Twig ?",
        choices: ["@extends('base.html.twig')","{% include 'base.html.twig' %}","{% extends 'base.html.twig' %}","{# extends 'base.html.twig' #}"],
        answer: 2,
        expl: "{% extends %} doit être la première balise du fichier. La vue enfant remplit les {% block %} définis dans le parent. {{ parent() }} inclut le contenu du bloc parent."
      },
      {
        q: "Comment afficher du contenu HTML brut sans échappement automatique dans Twig ?",
        choices: ["{{ variable | html }}","{{ variable | raw }}","{! variable !}","{% autoescape false %}{{ variable }}{% endautoescape %}"],
        answer: 1,
        expl: "|raw désactive l'échappement pour cette variable. À utiliser uniquement pour du contenu de confiance (HTML généré côté serveur). Pour du contenu utilisateur, toujours laisser l'échappement actif."
      },
      {
        q: "Comment générer l'URL d'une route nommée article_show dans un template Twig ?",
        choices: ["{{ route('article_show', {id: article.id}) }}","{{ url_for('article_show', {id: article.id}) }}","{{ generate_url('article_show', {id: article.id}) }}","{{ path('article_show', {id: article.id}) }}"],
        answer: 3,
        expl: "path() génère une URL relative. url() génère une URL absolue. Ces fonctions sont injectées par Symfony dans Twig. Les paramètres supplémentaires non utilisés dans la route deviennent query string."
      },
      {
        q: "Que fait le filtre Twig |date('d/m/Y') appliqué à une date ?",
        choices: ["Formate l'objet DateTime selon le format passé en argument","Convertit une chaîne ISO en objet DateTime","Retourne la date courante dans le format donné","Compare deux dates et retourne la plus récente"],
        answer: 0,
        expl: "{{ article.createdAt|date('d/m/Y à H:i') }} formate la date. Fonctionne avec DateTime, DateTimeImmutable et les timestamps Unix. Le format suit la convention PHP date()."
      },
      {
        q: "Comment définir un bloc remplaçable dans un template parent Twig ?",
        choices: ["{# block content #}...{# endblock #}","{{ block('content') }}","{% block content %}...{% endblock %}","{% section content %}...{% endsection %}"],
        answer: 2,
        expl: "Les blocs sont les 'trous' du layout que les vues enfants remplissent. {% endblock content %} (avec le nom) améliore la lisibilité pour les grands templates."
      },
      {
        q: "Comment inclure le rendu d'un autre controller Symfony dans un template Twig (HMVC) ?",
        choices: ["{% include controller('App\\\\ArticleController::sidebar') %}","{{ controller('App\\\\ArticleController::sidebar') }}","{% render 'App\\\\ArticleController::sidebar' %}","{{ render(controller('App\\\\ArticleController::sidebar')) }}"],
        answer: 3,
        expl: "render() fait une sous-requête interne et inclut le résultat. Utile pour les widgets indépendants (sidebar, widget récent, panier). render_esi() pour ESI cache."
      },
      {
        q: "Comment rendre des variables disponibles dans tous les templates Twig sans les passer à chaque render() ?",
        choices: ["$twig->setGlobal('key', $value) dans le controller","Configurer twig.globals dans config/packages/twig.yaml ou créer une extension Twig avec getGlobals()","Passer les variables via $this->render('...', ['global' => $val])","Utiliser TwigGlobals::set('key', $val) en static"],
        answer: 1,
        expl: "twig.globals: { site_name: 'Mon Blog' } dans twig.yaml rend site_name accessible partout. Pour des données dynamiques, app.user est fourni par Symfony. Pour des calculs : extension Twig avec getGlobals()."
      },
      {
        q: "Que fait {% for item in items %}...{% else %}...{% endfor %} en Twig ?",
        choices: ["Itère sur items et affiche le bloc else si le tableau est vide","Filtre les items selon une condition dans le else","Exécute la boucle en parallèle","Pagine automatiquement les items"],
        answer: 0,
        expl: "Le bloc {% else %} de Twig s'affiche quand l'itérable est vide — pas quand une condition est fausse. Équivalent de @forelse/@empty dans Blade. Variable $loop disponible dans la boucle."
      },
      {
        q: "Comment créer une extension Twig avec un filtre personnalisé |readingTime ?",
        choices: ["Créer une classe qui extends TwigFilter","Déclarer le filtre dans config/packages/twig.yaml","Créer une classe implements ExtensionInterface avec getFilters() retournant [new TwigFilter('readingTime', [$this, 'calc'])]","Annoter la méthode avec #[TwigFilter('readingTime')]"],
        answer: 2,
        expl: "Grâce à autoconfigure: true, toute classe implémentant ExtensionInterface est automatiquement taguée twig.extension. Pas besoin de la déclarer dans services.yaml manuellement."
      }
    ]
  },

  SF04: {
    id: 'SF04', emoji: '🗄️', titre: 'Doctrine ORM', couleur: '#14b8a6',
    questions: [
      {
        q: "Comment déclarer une entité Doctrine avec les attributs PHP 8 ?",
        choices: ["class Article extends DoctrineEntity { ... }","@Entity class Article { ... }","class Article implements MappedEntity { ... }","#[ORM\\Entity(repositoryClass: ArticleRepository::class)] class Article { ... }"],
        answer: 3,
        expl: "L'attribut #[ORM\\Entity] marque la classe comme entité Doctrine. repositoryClass lie la classe repository. Chaque propriété est annotée : #[ORM\\Column(type: 'string', length: 255)]."
      },
      {
        q: "Quelle commande génère un fichier de migration à partir des changements d'entités ?",
        choices: ["bin/console doctrine:migrations:generate","bin/console doctrine:migrations:diff","bin/console doctrine:schema:update --force","bin/console make:migration --compare"],
        answer: 1,
        expl: "diff compare le schéma de la base avec les entités et génère migrations/Version*.php avec les méthodes up() et down(). Toujours relire la migration générée avant de l'appliquer."
      },
      {
        q: "Que fait $entityManager->flush() dans Doctrine ?",
        choices: ["Exécute toutes les opérations en attente (INSERT, UPDATE, DELETE) en une seule transaction vers la base","Vide le cache interne de Doctrine","Recharge toutes les entités depuis la base de données","Ferme la connexion à la base de données"],
        answer: 0,
        expl: "Doctrine utilise le pattern Unit of Work. persist() enregistre l'entité dans l'UoW. flush() synchronise l'état de l'UoW avec la base. Un seul flush() à la fin d'une opération est optimal."
      },
      {
        q: "Comment déclarer une relation OneToMany entre Article (côté parent) et Comment ?",
        choices: ["#[ORM\\Column(type: 'relation', targetEntity: Comment::class)]","#[ORM\\ForeignKey(Comment::class)]","#[ORM\\OneToMany(targetEntity: Comment::class, mappedBy: 'article')] private Collection $comments;","#[ORM\\Relation(type: 'oneToMany', entity: Comment::class)]"],
        answer: 2,
        expl: "mappedBy référence la propriété article dans l'entité Comment (côté qui possède la FK). Du côté Comment : #[ORM\\ManyToOne(inversedBy: 'comments')]. Initialiser avec new ArrayCollection() dans le constructeur."
      },
      {
        q: "Quelle méthode de repository Doctrine retourne les enregistrements satisfaisant des critères avec tri et limite ?",
        choices: ["$repo->select(['status' => 'published'])->orderBy()->limit(10)","$repo->filter(['status' => 'published'])->get(10)","$repo->where(['status' => 'published'])->take(10)","$repo->findBy(['status' => 'published'], ['createdAt' => 'DESC'], 10, 0)"],
        answer: 3,
        expl: "findBy(criteria, orderBy, limit, offset) — 4 paramètres. findOneBy(['slug' => $slug]) pour un seul résultat. Pour des requêtes complexes avec conditions dynamiques, utiliser le QueryBuilder."
      },
      {
        q: "Comment définir un callback Doctrine exécuté automatiquement avant la persistance d'une nouvelle entité ?",
        choices: ["#[ORM\\BeforeSave]","#[ORM\\PrePersist]","#[ORM\\OnCreate]","#[ORM\\BeforeInsert]"],
        answer: 1,
        expl: "#[ORM\\PrePersist] s'exécute avant un INSERT. #[ORM\\PreUpdate] avant un UPDATE. #[ORM\\PostLoad] après le chargement. La classe doit être annotée #[ORM\\HasLifecycleCallbacks]."
      },
      {
        q: "Qu'est-ce que le DQL (Doctrine Query Language) ?",
        choices: ["Un langage de requêtes orienté objet qui opère sur des entités et propriétés PHP plutôt que sur des tables et colonnes SQL","Le langage SQL standard avec une syntaxe Doctrine spécifique","Un ORM exclusivement compatible avec MySQL","Un langage de définition de schéma de base de données"],
        answer: 0,
        expl: "SELECT a FROM App\\Entity\\Article a WHERE a.status = :s — a est l'alias de l'entité PHP, pas de la table. DQL est traduit en SQL natif selon le driver. Préférer le QueryBuilder pour les requêtes dynamiques."
      },
      {
        q: "Comment optimiser le chargement d'une relation pour éviter le problème N+1 dans un repository Doctrine ?",
        choices: ["$repo->find($id, eager: ['comments'])","$repo->findWithEagerLoading($id, ['comments'])","->leftJoin('a.comments', 'c')->addSelect('c') dans le QueryBuilder","Doctrine::setFetchMode('EAGER', 'comments')"],
        answer: 2,
        expl: "Sans cette optimisation, accéder à $article->getComments() dans une boucle génère 1 requête par article (N+1). leftJoin + addSelect charge tout en une seule requête SQL avec un JOIN."
      },
      {
        q: "Quel est l'avantage des migrations Doctrine par rapport à doctrine:schema:update --force ?",
        choices: ["Les migrations s'exécutent 10x plus vite","Les migrations supportent plus de types de colonnes","Les migrations permettent d'insérer des données fixtures","Les migrations sont versionnées, réversibles (down()), et permettent de revoir les changements avant de les appliquer en production"],
        answer: 3,
        expl: "schema:update --force modifie directement la base sans historique — dangereux en production. Les migrations permettent le rollback, le review en équipe via Git, et un déploiement contrôlé."
      },
      {
        q: "Quelle méthode du repository Doctrine retourne tous les enregistrements satisfaisant plusieurs critères ?",
        choices: ["$repo->select(['status' => 'published'])->get()","$repo->findBy(['status' => 'published'], ['createdAt' => 'DESC'], 10, 0)","$repo->where(['status' => 'published'])->get()","$repo->query()->status('published')->take(10)"],
        answer: 1,
        expl: "findBy(criteria, orderBy, limit, offset). findOneBy(['slug' => $slug]) pour un résultat unique. findAll() sans critères. Pour des requêtes complexes avec conditions dynamiques : QueryBuilder."
      }
    ]
  },

  SF05: {
    id: 'SF05', emoji: '📝', titre: 'Formulaires & Validation', couleur: '#a855f7',
    questions: [
      {
        q: "Comment créer et afficher un formulaire Symfony dans un controller ?",
        choices: ["$form = Form::create(ArticleType::class, $article)","$form = new ArticleType($article); $form->render()","$form = $this->createForm(ArticleType::class, $article); return $this->render('...', ['form' => $form])","$form = FormBuilder::build(ArticleType::class); return $form->getResponse()"],
        answer: 2,
        expl: "createForm() est un raccourci d'AbstractController. On passe l'objet entité en 2ème argument : le formulaire sera pré-rempli et les données soumises y seront mappées après handleRequest()."
      },
      {
        q: "Quelle contrainte Symfony valide qu'une valeur est une adresse email valide ?",
        choices: ["#[Assert\\Email]","#[Assert\\ValidEmail]","#[Assert\\Format('email')]","#[Assert\\Type('email')]"],
        answer: 0,
        expl: "#[Assert\\Email(message: 'L\\'email {{ value }} n\\'est pas valide.')] utilise egulias/email-validator pour une validation RFC complète. mode: 'html5' pour une validation plus souple."
      },
      {
        q: "Comment vérifier qu'un formulaire soumis est valide dans un controller Symfony ?",
        choices: ["if ($form->isSubmitted() && $request->isMethod('POST') && $form->getErrors()->count() === 0)","if ($request->isPost() && $form->passes())","if ($form->submit() && $form->valid())","if ($form->isSubmitted() && $form->isValid())"],
        answer: 3,
        expl: "handleRequest($request) doit être appelé en premier pour lier les données POST au formulaire. isSubmitted() vérifie qu'un submit a eu lieu, isValid() exécute les contraintes de validation."
      },
      {
        q: "Quelle fonction Twig rend un champ de formulaire avec son label, son widget et ses erreurs en une seule ligne ?",
        choices: ["{{ form_field(form.email) }}","{{ form_row(form.email) }}","{{ form_input(form.email) }}","{{ render_field(form.email) }}"],
        answer: 1,
        expl: "form_row() = form_label() + form_widget() + form_errors(). Pour personnaliser : form_widget(form.email, {attr: {class: 'form-control'}}). form(form) rend tout le formulaire en une fois."
      },
      {
        q: "Comment Symfony protège-t-il automatiquement les formulaires contre les attaques CSRF ?",
        choices: ["Il n'y a pas de protection CSRF native dans Symfony Forms","Il faut ajouter #[IsCSRFProtected] sur chaque FormType","La protection CSRF est activée par défaut sur tous les formulaires via l'option csrf_protection: true","Il faut appeler $this->validateCsrfToken($request, 'form_intention') manuellement"],
        answer: 2,
        expl: "Symfony ajoute automatiquement un champ caché _token. Si le token est manquant ou invalide, le formulaire est rejeté. On peut désactiver avec 'csrf_protection' => false dans configureOptions()."
      },
      {
        q: "Comment ajouter un champ de sélection d'entités (liste de catégories depuis la base) dans un FormType ?",
        choices: ["->add('category', EntityType::class, ['class' => Category::class, 'choice_label' => 'name'])","->add('category', RelationType::class, ['entity' => Category::class])","->add('category', SelectType::class, ['from' => Category::class])","->add('category_id', IntegerType::class, ['map_to' => Category::class])"],
        answer: 0,
        expl: "EntityType fait une requête en base pour charger les options. query_builder permet de filtrer. multiple: true pour un champ multiple. expanded: true transforme le select en radio/checkboxes."
      },
      {
        q: "Quelle contrainte Symfony valide qu'une valeur n'est pas vide (ni null, ni chaîne vide) ?",
        choices: ["#[Assert\\Required]","#[Assert\\NotBlank]","#[Assert\\NotEmpty]","#[Assert\\Filled]"],
        answer: 1,
        expl: "NotBlank refuse null, '', et ' ' (espaces). NotNull refuse seulement null. Pour les chiffres : NotBlank refuse aussi 0 dans certains contextes. NotBlank(allowNull: true) autorise null mais pas les chaînes vides."
      },
      {
        q: "Comment valider des données programmatiquement (sans formulaire) en Symfony ?",
        choices: ["$errors = $entity->validate()","$errors = Validator::check($entity)","$errors = $this->validate($entity)","$errors = $this->validator->validate($entity) (service ValidatorInterface injecté)"],
        answer: 3,
        expl: "Le service ValidatorInterface s'injecte en autowiring. $errors est une ConstraintViolationList. count($errors) > 0 indique des erreurs. On peut valider un groupe spécifique : validate($entity, null, ['creation'])."
      },
      {
        q: "Comment créer un groupe de validation 'publication' qui ne s'applique qu'à la publication d'un article ?",
        choices: ["#[Assert\\NotBlank(on: 'publication')]","#[Assert\\NotBlank] avec validate($article, ['Default'])","#[Assert\\NotBlank(groups: ['publication'])] sur les propriétés + validation_groups: ['Default', 'publication'] dans configureOptions()","Il faut créer deux FormTypes distincts"],
        answer: 2,
        expl: "Les groupes permettent une validation contextuelle. Default est le groupe implicite. validate($entity, null, ['Default', 'publication']) exécute les contraintes des deux groupes."
      },
      {
        q: "Que retourne $this->createForm(ArticleType::class, $article)->createView() ?",
        choices: ["Un objet FormView passé à Twig pour afficher le formulaire","Une chaîne HTML du formulaire rendu","Un tableau PHP des données du formulaire","Un objet Response avec le formulaire en body"],
        answer: 0,
        expl: "createView() transforme le FormBuilder en FormView que Twig sait afficher. Depuis Symfony 4.1, on peut passer directement le formulaire (sans createView()) à render()."
      }
    ]
  },

  SF06: {
    id: 'SF06', emoji: '🔐', titre: 'Sécurité & Auth', couleur: '#f0c419',
    questions: [
      {
        q: "Quelle interface l'entité User doit-elle implémenter pour être reconnue par Symfony Security ?",
        choices: ["Symfony\\Component\\Security\\AuthInterface","Symfony\\Component\\Security\\Core\\User\\UserInterface","Symfony\\Component\\Auth\\UserContract","Symfony\\Bundle\\SecurityBundle\\UserEntity"],
        answer: 1,
        expl: "UserInterface impose getUserIdentifier() (email ou username), getRoles(), eraseCredentials(). Pour l'auth par mot de passe : ajouter PasswordAuthenticatedUserInterface avec getPassword()."
      },
      {
        q: "Comment lever une exception 403 si l'utilisateur n'a pas le rôle ROLE_ADMIN dans un controller ?",
        choices: ["if (!$user->hasRole('ROLE_ADMIN')) throw new AccessDeniedException()","$this->checkPermission('ROLE_ADMIN')","Auth::check('ROLE_ADMIN')","$this->denyAccessUnlessGranted('ROLE_ADMIN')"],
        answer: 3,
        expl: "denyAccessUnlessGranted() lève une AccessDeniedException (→ 403). Alternativement : #[IsGranted('ROLE_ADMIN')] sur la méthode/classe. Dans Twig : {% if is_granted('ROLE_ADMIN') %}."
      },
      {
        q: "Qu'est-ce qu'un Voter Symfony ?",
        choices: ["Une classe qui implémente la logique d'autorisation métier : peut-on effectuer cette action sur cette ressource avec cet utilisateur ?","Un middleware qui vérifie les tokens d'authentification","Un service qui gère les rôles et leurs hiérarchies","Un mécanisme de vote pour la mise en cache conditionnelle"],
        answer: 0,
        expl: "PostVoter::voteOnAttribute('EDIT', $post, $token) : retourne true si l'utilisateur est le propriétaire ou ROLE_ADMIN. Plus flexible que les rôles simples pour les règles métier complexes."
      },
      {
        q: "Comment sécuriser toutes les routes sous /admin dans config/packages/security.yaml ?",
        choices: ["access: [{path: '^/admin', role: 'ROLE_ADMIN'}]","firewall: {admin: {pattern: '^/admin', role: 'ROLE_ADMIN'}}","access_control: [{path: '^/admin', roles: 'ROLE_ADMIN'}]","restrict: [{url: '/admin/*', require: 'ROLE_ADMIN'}]"],
        answer: 2,
        expl: "access_control définit des règles d'accès par pattern URL et rôles. Les règles sont évaluées dans l'ordre (première correspondance = décision). IS_AUTHENTICATED_FULLY pour exiger une auth non-remember-me."
      },
      {
        q: "Quel attribut PHP permet de restreindre l'accès à une méthode de controller à ROLE_ADMIN ?",
        choices: ["#[Secured('ROLE_ADMIN')]","#[IsGranted('ROLE_ADMIN')]","#[RequireRole('ROLE_ADMIN')]","#[Access('ROLE_ADMIN')]"],
        answer: 1,
        expl: "#[IsGranted] fonctionne aussi avec des Voters : #[IsGranted('EDIT', subject: 'article')] — subject référence un paramètre de la méthode. Renvoie 403 si l'accès est refusé."
      },
      {
        q: "Comment définir une hiérarchie de rôles où ROLE_ADMIN hérite de ROLE_EDITOR et ROLE_USER ?",
        choices: ["class User { public function getInheritedRoles(): array { return ['ROLE_ADMIN' => ['ROLE_EDITOR', 'ROLE_USER']]; } }","access_control: [{role: ROLE_ADMIN, inherits: [ROLE_EDITOR, ROLE_USER]}]","ROLE_ADMIN: extends: [ROLE_EDITOR, ROLE_USER] dans security.yaml","role_hierarchy: { ROLE_ADMIN: [ROLE_EDITOR, ROLE_USER], ROLE_EDITOR: [ROLE_USER] } dans security.yaml"],
        answer: 3,
        expl: "role_hierarchy évite de retourner manuellement tous les rôles dans getRoles(). Un ROLE_ADMIN a automatiquement ROLE_EDITOR et ROLE_USER sans les stocker en base."
      },
      {
        q: "Quelle commande MakerBundle génère le système d'authentification complet avec formulaire de login ?",
        choices: ["bin/console make:login","bin/console generate:security --form-login","bin/console make:auth","bin/console security:install --form"],
        answer: 2,
        expl: "make:auth génère le LoginFormAuthenticator, le controller SecurityController, le template login.html.twig et met à jour security.yaml. C'est le point de départ recommandé pour l'auth par formulaire."
      },
      {
        q: "Comment récupérer l'utilisateur actuellement connecté dans un controller Symfony ?",
        choices: ["$this->getUser() (retourne null si non connecté)","Auth::user()","$this->security->getCurrentUser()","$request->getUser()"],
        answer: 0,
        expl: "getUser() est un raccourci d'AbstractController. Le type de retour est UserInterface|null. En dehors d'un controller, injecter Security $security et appeler $security->getUser()."
      },
      {
        q: "Qu'est-ce que le mécanisme Remember Me dans Symfony Security ?",
        choices: ["Un système de cache qui mémorise les formulaires de login","Un cookie de longue durée signé qui permet de reconnecter automatiquement l'utilisateur entre les sessions sans ressaisir son mot de passe","Un service qui journalise les tentatives de connexion","Une session persistante illimitée côté serveur"],
        answer: 1,
        expl: "Configurer remember_me: dans le firewall. Le cookie contient une signature HMAC. IS_AUTHENTICATED_REMEMBERED vs IS_AUTHENTICATED_FULLY permet de re-demander le mot de passe pour les actions sensibles."
      },
      {
        q: "Comment hasher un mot de passe avec le service approprié dans Symfony ?",
        choices: ["password_hash($password, PASSWORD_BCRYPT)","$user->encryptPassword($password)","$this->security->hashPassword($user, $password)","$this->passwordHasher->hashPassword($user, $password) via le service UserPasswordHasherInterface"],
        answer: 3,
        expl: "UserPasswordHasherInterface utilise l'algorithme configuré dans security.yaml (password_hashers: App\\Entity\\User: 'auto'). 'auto' choisit le meilleur algorithme disponible (bcrypt, argon2i, sodium)."
      }
    ]
  },

  SF07: {
    id: 'SF07', emoji: '⚡', titre: 'API Platform & REST', couleur: '#f97316',
    questions: [
      {
        q: "Comment exposer une entité Doctrine comme ressource API REST avec API Platform 3 ?",
        choices: ["Ajouter l'attribut #[ApiResource] sur la classe entité","Créer une classe qui extends ApiResource","Déclarer #[RestEndpoint('/articles')] sur le controller","Configurer dans config/api_platform.yaml"],
        answer: 0,
        expl: "#[ApiResource] sur Article génère automatiquement les 5 opérations CRUD, la documentation Swagger sur /api/docs, la sérialisation JSON-LD/JSON et la validation Symfony."
      },
      {
        q: "Quelle annotation Symfony Serializer contrôle les champs exposés selon le contexte (lecture/écriture) ?",
        choices: ["#[Expose('group_name')]","#[ApiField('group_name')]","#[Groups(['article:read', 'article:write'])]","#[Serialize(groups: ['api'])]"],
        answer: 2,
        expl: "normalizationContext: ['groups' => ['article:read']] dans #[ApiResource] définit quels groupes sont utilisés en lecture. denormalizationContext pour l'écriture. Un champ sans #[Groups] est ignoré."
      },
      {
        q: "Comment ajouter un filtre de recherche par titre (partiel) dans API Platform ?",
        choices: ["#[ApiFilter(Search::class, properties: ['title'])]","#[ApiFilter(SearchFilter::class, properties: ['title' => 'partial'])]","#[Filter(type: 'search', field: 'title', strategy: 'partial')]","Déclarer dans config/api_platform/filters.yaml"],
        answer: 1,
        expl: "'partial' = LIKE %value%. 'exact' = =. 'start' = LIKE value%. 'word_start' = chaque mot commence par. L'URL devient /api/articles?title=symfony."
      },
      {
        q: "Que génère automatiquement API Platform à l'URL /api/docs ?",
        choices: ["La liste des entités exposées en JSON brut","Un dashboard d'administration des ressources","Une interface de gestion des migrations Doctrine","La documentation Swagger/OpenAPI interactive permettant de tester l'API depuis le navigateur"],
        answer: 3,
        expl: "API Platform génère la spec OpenAPI 3.0 et intègre Swagger UI. Chaque endpoint est documenté avec les schémas de requête/réponse. Accessible sans authentification (configurable)."
      },
      {
        q: "Comment créer une opération personnalisée dans API Platform 3 (ex: publier un article) ?",
        choices: ["Créer une classe StateProcessor implémentant ProcessorInterface et la référencer dans #[ApiResource(operations: [new Post(processor: PublishProcessor::class)])]","Ajouter une méthode publish() dans le repository","Créer un controller classique et l'associer via une route","Implémenter CustomOperationInterface sur l'entité"],
        answer: 0,
        expl: "API Platform 3 remplace DataPersister/DataProvider par StateProcessor (écriture) et StateProvider (lecture). Le processor reçoit l'entité désérialisée et peut exécuter n'importe quelle logique métier."
      },
      {
        q: "Comment configurer la pagination à 30 items par page sur une ressource API Platform ?",
        choices: ["#[ApiResource(itemsPerPage: 30)]","pagination_items_per_page: 30 dans config/routes.yaml","#[ApiResource(paginationItemsPerPage: 30)]","api_platform.pagination.items_per_page: 30 dans le fichier .env"],
        answer: 2,
        expl: "paginationEnabled: true (défaut), paginationItemsPerPage: 30, paginationMaximumItemsPerPage: 100, paginationClientItemsPerPage: true (le client peut définir ?itemsPerPage=X)."
      },
      {
        q: "Quel code HTTP API Platform retourne-t-il après une création réussie (POST) ?",
        choices: ["200 OK","201 Created","202 Accepted","204 No Content"],
        answer: 1,
        expl: "Les codes HTTP REST sémantiques : 201 création, 200 lecture/mise à jour, 204 suppression (no content), 422 erreur de validation, 401 non authentifié, 403 non autorisé."
      },
      {
        q: "Comment désactiver l'opération DELETE sur une ressource API Platform ?",
        choices: ["#[ApiResource(allowDelete: false)]","Surcharger la méthode delete dans le repository","#[ApiResource(deny: ['DELETE'])]","#[ApiResource(operations: [new GetCollection(), new Get(), new Post(), new Put(), new Patch()])] — ne pas inclure Delete"],
        answer: 3,
        expl: "En listant explicitement les opérations désirées, on exclut celles non voulues. Sans l'attribut operations, toutes les opérations CRUD sont activées par défaut."
      },
      {
        q: "Quel bundle populaire gère l'authentification JWT pour une API Symfony/API Platform ?",
        choices: ["lexik/jwt-authentication-bundle","symfony/jwt-bundle","api-platform/jwt","nelmio/jwt-bundle"],
        answer: 0,
        expl: "LexikJWT génère/valide les tokens JWT, configure un firewall stateless, et expose POST /api/login_check. Les clés publique/privée sont générées avec bin/console lexik:jwt:generate-keypair."
      },
      {
        q: "Comment exposer des champs différents selon l'opération (lecture vs écriture) dans API Platform ?",
        choices: ["Créer un normalizer custom pour chaque opération","Utiliser des FormTypes différents pour GET et POST","#[ApiResource(normalizationContext: ['groups' => ['article:read']], denormalizationContext: ['groups' => ['article:write']])] + #[Groups] sur chaque propriété","Configurer dans config/serialization/App.Article.xml"],
        answer: 2,
        expl: "normalizationContext (sérialisation → JSON) pour la lecture. denormalizationContext (JSON → objet) pour l'écriture. Les propriétés en lecture seule (id, createdAt) n'ont que le groupe :read."
      }
    ]
  },

  SF08: {
    id: 'SF08', emoji: '🐳', titre: 'Services, Events & Déploiement', couleur: '#0db7ed',
    questions: [
      {
        q: "Qu'est-ce que l'autowiring dans le container de services Symfony ?",
        choices: ["Un système de hot-reload pour le développement","Un mécanisme de cache automatique des services fréquemment utilisés","Un système de routing basé sur les types de paramètres","Le container injecte automatiquement les dépendances en se basant sur les type-hints PHP des constructeurs"],
        answer: 3,
        expl: "autowire: true dans services.yaml (actif par défaut). Si un constructeur déclare private LoggerInterface $logger, Symfony injecte automatiquement le service correspondant. Plus besoin de configuration XML manuelle."
      },
      {
        q: "Comment Symfony détecte-t-il automatiquement une extension Twig et la configure comme service ?",
        choices: ["Grâce à autoconfigure: true : toute classe implémentant ExtensionInterface reçoit automatiquement le tag twig.extension","En ajoutant #[Tag('twig.extension')] sur la classe","En déclarant tags: [twig.extension] dans config/services.yaml","En l'enregistrant dans config/bundles.php"],
        answer: 0,
        expl: "autoconfigure: true (actif par défaut) inspecte les interfaces implémentées et ajoute les tags Symfony correspondants. Ainsi EventSubscriberInterface, CommandInterface, VoterInterface sont aussi auto-configurés."
      },
      {
        q: "Comment dispatcher un événement Symfony depuis un service ?",
        choices: ["Event::dispatch(new ArticleCreated($article))","$eventDispatcher->emit(new ArticleCreated($article))","$this->dispatcher->dispatch(new ArticleCreated($article)) (service EventDispatcherInterface injecté)","$this->dispatchEvent(ArticleCreated::class, $article)"],
        answer: 2,
        expl: "EventDispatcherInterface s'injecte en autowiring. L'événement est n'importe quel objet PHP (POPO). Les subscribers/listeners qui écoutent ce type d'événement sont appelés synchronement."
      },
      {
        q: "Qu'est-ce que Symfony Messenger ?",
        choices: ["Un bundle de gestion des emails transactionnels","Un composant de traitement de messages asynchrones : messages, handlers, transports (Redis, AMQP, Doctrine), retry automatique","Un système de notifications en temps réel (WebSocket)","Une bibliothèque de messagerie instantanée intégrée à Symfony"],
        answer: 1,
        expl: "dispatch(new SendEmailMessage($user)) → message mis en queue → bin/console messenger:consume → SendEmailHandler::__invoke() exécuté en background. Gère les retries, les délais et la dead-letter queue."
      },
      {
        q: "Comment définir un handler Messenger pour traiter un message SendEmailMessage ?",
        choices: ["class SendEmailHandler extends MessageHandler { public function handle(SendEmailMessage $msg): void { ... } }","#[Handler(SendEmailMessage::class)] class SendEmailHandler { ... }","Implémenter MessageHandlerInterface avec une méthode handle()","#[AsMessageHandler] class SendEmailHandler { public function __invoke(SendEmailMessage $message): void { ... } }"],
        answer: 3,
        expl: "#[AsMessageHandler] + __invoke(MessageType $message) — Symfony détecte le type du message via le type-hint. Un handler peut traiter plusieurs types de messages en ajoutant plusieurs méthodes __invoke."
      },
      {
        q: "Quelle est la manière recommandée de créer un subscriber d'événement Symfony ?",
        choices: ["Implémenter EventSubscriberInterface et déclarer getSubscribedEvents() retournant [EventClass::class => 'methodName']","Extends EventListener avec une méthode on(string $event)","Annoter la méthode avec #[EventListener(ArticleCreated::class)] seulement","Déclarer les listeners dans config/event_listeners.yaml"],
        answer: 0,
        expl: "getSubscribedEvents() retourne [ArticleCreated::class => 'onArticleCreated', KernelEvents::REQUEST => ['onRequest', 10]] (priorité optionnelle). Symfony auto-configure via autoconfigure: true."
      },
      {
        q: "Comment utiliser le cache Symfony pour mémoriser le résultat d'un calcul coûteux pendant 1 heure ?",
        choices: ["Cache::remember('key', 3600, fn() => $this->compute())","$cache->set('key', $this->compute(), new \\DateInterval('PT1H'))","$value = $cache->get('key', function(ItemInterface $item) { $item->expiresAfter(3600); return $this->compute(); });","$this->cache->store('key', $this->compute(), ['ttl' => 3600])"],
        answer: 2,
        expl: "L'API PSR-6/PSR-16 de Symfony Cache : si la clé existe, retourne la valeur ; sinon exécute le callback, met en cache et retourne le résultat. TagAwareCacheInterface pour l'invalidation groupée par tags."
      },
      {
        q: "Quel Dockerfile est recommandé pour déployer un projet Symfony en production ?",
        choices: ["FROM php:8.3 tout-en-un avec Nginx et PHP-FPM dans la même image","Un Dockerfile multi-stage : stage 1 (composer:2) pour composer install --no-dev, stage 2 (php:8.3-fpm-alpine) pour copier vendor/ et configurer OPcache","Utiliser l'image officielle dunglas/symfony-docker sans modification","Symfony ne supporte pas Docker nativement, utiliser un hébergeur classique"],
        answer: 1,
        expl: "Multi-stage : le stage builder (composer:2) a tous les outils de build. Le stage runner est minimal (Alpine = ~5MB base). vendor/ copié avec COPY --from=builder. Image finale ~80MB."
      },
      {
        q: "Que fait bin/console cache:clear en environnement de production ?",
        choices: ["Supprime la base de données de cache (Redis, APCu)","Vide les sessions utilisateurs stockées","Réinitialise les migrations Doctrine","Supprime le cache compilé Symfony (container, routing, Twig) et le recompile à chaud"],
        answer: 3,
        expl: "Le cache Symfony compile le container DI, les routes et les templates Twig pour optimiser les performances. cache:clear vide et recompile. À exécuter après chaque déploiement. --env=prod pour la production."
      },
      {
        q: "Comment le profiler Symfony (toolbar de debug) est-il activé en développement ?",
        choices: ["Automatiquement quand APP_ENV=dev via la recipe Flex du bundle symfony/profiler-pack","En ajoutant profiler: enabled: true dans config/packages/framework.yaml","Via bin/console profiler:enable --env=dev","En installant symfony/debug-bundle et appelant Debugger::enable() dans index.php"],
        answer: 0,
        expl: "composer require --dev symfony/profiler-pack installe la toolbar. Flex crée config/packages/dev/web_profiler.yaml. La toolbar apparaît automatiquement en APP_ENV=dev. Accessible aussi sur /_profiler."
      }
    ]
  },

  SFFINAL: {
    id: 'SFFINAL', emoji: '🏆', titre: 'QCM Final Symfony', couleur: '#f78166',
    questions: [
      {
        q: "Quelle est la différence architecturale principale entre Symfony et Laravel ?",
        choices: ["Symfony est un framework MVC complet, Laravel utilise le pattern MVVM","Symfony est d'abord un ensemble de composants réutilisables indépendants ; Laravel est un framework batteries included qui en réutilise plusieurs","Laravel est plus performant grâce à son compilateur JIT intégré","Symfony ne supporte pas les API REST sans API Platform obligatoire"],
        answer: 1,
        expl: "Les composants Symfony (HttpFoundation, Routing, DI, Validator…) sont utilisés par Laravel, Drupal, Magento, etc. Symfony = composants. Laravel = framework opinionated qui orchestre ces composants."
      },
      {
        q: "Comment Symfony gère-t-il l'injection de dépendances ?",
        choices: ["Via des annotations @inject sur les propriétés de classe","En utilisant un Singleton Registry global (Container::get('service'))","Via new ServiceClass() appelé dans les controllers","Via le Service Container avec autowiring : les type-hints PHP des constructeurs déterminent automatiquement les dépendances"],
        answer: 3,
        expl: "Le container compile toutes les définitions en PHP optimisé (dans var/cache/). L'autowiring inspecte les type-hints pour résoudre les dépendances. C'est le cœur de Symfony — tout tourne autour du container."
      },
      {
        q: "Que fait la commande bin/console doctrine:migrations:migrate ?",
        choices: ["Exécute toutes les migrations en attente dans l'ordre, en enregistrant chaque migration dans la table doctrine_migration_versions","Génère de nouvelles migrations depuis le schéma actuel","Annule (rollback) la dernière migration appliquée","Recrée toute la base de données depuis zéro"],
        answer: 0,
        expl: "La table doctrine_migration_versions liste les migrations déjà appliquées. migrate ne joue que les nouvelles. migrate --down annule. Indispensable dans la CI/CD après chaque déploiement."
      },
      {
        q: "Comment tester un controller Symfony en vérifiant la réponse HTTP avec PHPUnit ?",
        choices: ["$this->request('GET', '/articles')","$controller = new ArticleController(); $controller->index(new Request());","$client = static::createClient(); $client->request('GET', '/articles'); $this->assertResponseIsSuccessful();","$this->get('/articles')->assertStatus(200)"],
        answer: 2,
        expl: "WebTestCase::createClient() démarre le kernel Symfony en mémoire. assertResponseIsSuccessful() vérifie les codes 2xx. assertResponseStatusCodeSame(201), assertJsonContains(['title' => '...']), assertResponseHeaderSame(...)."
      },
      {
        q: "Pourquoi utiliser des groupes de sérialisation dans API Platform ?",
        choices: ["Pour améliorer les performances de l'API grâce au cache de sérialisation","Pour contrôler précisément quels champs sont exposés selon l'opération (lecture/écriture) et éviter la surexposition de données sensibles","Pour versionner automatiquement l'API (v1/v2)","Pour activer la pagination conditionnellement selon le contexte"],
        answer: 1,
        expl: "Sans groupes, toutes les propriétés sont exposées — y compris les mots de passe hashés, les tokens, les données internes. article:read peut inclure author.name ; article:write accepte title et content mais pas author."
      },
      {
        q: "Quel pattern architectural Doctrine encourage-t-il avec ses repositories ?",
        choices: ["Active Record (l'entité contient la logique de persistance)","MVVM (Model-View-ViewModel)","Service Locator (recherche des services depuis un registre global)","Repository Pattern : séparation entre l'entité (données + comportement métier) et le repository (requêtes de persistance)"],
        answer: 3,
        expl: "Doctrine est un ORM Data Mapper — l'entité ne sait pas comment elle est persistée. Le repository centralise toutes les requêtes. Contrairement à Eloquent (Active Record) où Article::where(...)->get() est dans le model."
      },
      {
        q: "Comment rendre des variables disponibles dans tous les templates Twig d'une application Symfony ?",
        choices: ["Créer une extension Twig avec getGlobals() retournant un tableau, ou configurer twig.globals dans config/packages/twig.yaml","Appeler $twig->addGlobal('key', $value) dans chaque controller","Passer systématiquement les variables dans chaque appel à render()","Déclarer les variables globales dans config/services.yaml"],
        answer: 0,
        expl: "twig.globals est idéal pour des valeurs statiques (nom du site, version). Pour des données dynamiques calculées, une extension Twig avec getGlobals() est plus adaptée. app.user, app.request fournis par défaut."
      },
      {
        q: "Quelle est la meilleure approche pour une validation métier complexe (ex: unicité d'un slug) en Symfony ?",
        choices: ["Écrire la validation directement dans le controller avant de persister","Utiliser des expressions régulières dans le FormType","Créer une contrainte de validation personnalisée : une classe Constraint + une classe ConstraintValidator","Valider dans l'entité avec des méthodes is*() et les appeler manuellement"],
        answer: 2,
        expl: "La contrainte custom s'utilise comme n'importe quelle autre : #[UniqueSlug]. Elle est testable unitairement. Symfony propose aussi #[Assert\\UniqueEntity] intégré pour les cas d'unicité Doctrine simples."
      },
      {
        q: "Qu'offre Symfony Messenger par rapport à un simple cron job pour le traitement asynchrone ?",
        choices: ["Messenger est limité aux envois d'emails","Messenger offre des queues persistantes, retry automatique configurable, workers dédiés, transports multiples (Redis, RabbitMQ, Doctrine), monitoring et dead-letter queues","Messenger ne supporte que les tâches synchrones (dispatch immédiat)","Les cron jobs sont recommandés en production car plus simples à monitorer"],
        answer: 1,
        expl: "Un cron job ne gère pas les échecs, les retries ou la concurrence. Messenger peut avoir plusieurs workers parallèles, gérer les priorités entre queues, et relancer automatiquement les messages échoués."
      },
      {
        q: "Pourquoi utiliser doctrine:migrations:diff plutôt que doctrine:schema:update --force en production ?",
        choices: ["diff est significativement plus rapide à exécuter","--force ne fonctionne pas sur certains serveurs de production","diff supporte plus de types de colonnes Doctrine","diff génère un fichier de migration versionné, réversible et auditable en équipe via Git — --force modifie la base sans historique ni possibilité de rollback"],
        answer: 3,
        expl: "En équipe, les migrations dans Git permettent d'appliquer les changements de schéma dans le bon ordre. En production, elles permettent le rollback et le suivi exact de l'état de la base. --force acceptable uniquement en dev local."
      }
    ]
  }

};
