# PROMPT — Formation Symfony Backend
## Générer `formation-symfony/` complet

Inspire-toi de `formation-laravel/` comme référence de structure et de qualité.
Génère **chaque fichier en entier**, complet et fonctionnel.

---

## 1. Stack & Technologies

| Outil | Version | Rôle |
|-------|---------|------|
| PHP | 8.3+ | Langage de base |
| Symfony | 7.x | Framework PHP enterprise |
| Doctrine ORM | 3.x | ORM / gestion base de données |
| Twig | 3.x | Moteur de templates |
| API Platform | 3.x | Framework API REST/GraphQL |
| Symfony Flex | 2.x | Gestion recettes & bundles |
| Symfony Security | 7.x | Authentification & autorisation |
| Symfony Messenger | 7.x | Queues & messages asynchrones |
| Symfony Validator | 7.x | Validation de données |
| Symfony Forms | 7.x | Formulaires |
| PHPUnit | 11.x | Tests unitaires & fonctionnels |
| LexikJWTBundle | 3.x | Auth JWT pour API |
| SQLite / PostgreSQL | — | Base de données |
| Composer | 2.x | Gestionnaire de paquets |
| Docker | — | Déploiement |

---

## 2. Identité visuelle

### Couleurs Symfony
```css
:root {
  --symfony:       #0A6EB4;   /* bleu Symfony officiel */
  --symfony-light: #54A4CF;
  --symfony-dark:  #084f82;
  --symfony-bg:    rgba(10, 110, 180, 0.08);
  --symfony-black: #1a171b;   /* noir logo Symfony */
  --php:           #8892be;   /* violet PHP officiel */
  --glow-symfony:  0 0 24px rgba(10, 110, 180, 0.28);
  --glow-php:      0 0 24px rgba(136, 146, 190, 0.22);
}
```

### Gradient titre hero
```css
background: linear-gradient(135deg, #0A6EB4 0%, #54A4CF 45%, #8892be 100%);
```

### Classes badge
```html
<span class="badge-symfony">Symfony</span>     <!-- bleu -->
<span class="badge-php">PHP 8.3</span>         <!-- violet -->
<span class="badge-doctrine">Doctrine</span>   <!-- teal #14b8a6 -->
<span class="badge-twig">Twig</span>           <!-- vert #3fb950 -->
<span class="badge-api">API Platform</span>    <!-- orange #f97316 -->
<span class="badge-tip">Débutant</span>        <!-- vert clair -->
```

---

## 3. Arborescence complète attendue

```
formation-symfony/
├── PROMPT.md                          ← ce fichier
├── shared.css                         ← design system (couleurs Symfony)
├── shared.js                          ← animations, copy-btn, sidebar active
├── index.html                         ← page d'accueil formation (8 cards + hero)
│
├── quiz/
│   ├── data.js                        ← var QUIZ_DATA_SF = { SF01..SF08, SFFINAL }
│   ├── index.html                     ← hub QCM (4 sections)
│   └── quiz.html                      ← moteur quiz interactif
│
├── 01-php-objet-symfony/
│   ├── cours.html                     ← cours complet (sidebar + 8 sections)
│   ├── exercices.php                  ← 5 TODO à compléter
│   ├── solutions.php                  ← solutions commentées
│   └── mini-projet/
│       ├── index.html                 ← présentation du projet
│       └── solution.php               ← solution complète
│
├── 02-routing-controllers/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── src/Controller/ArticleController.php
│           ├── config/routes.yaml
│           └── README.md
│
├── 03-twig-templates/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── templates/base.html.twig
│           ├── templates/components/card.html.twig
│           └── README.md
│
├── 04-doctrine-orm/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── src/Entity/Livre.php
│           ├── src/Entity/Auteur.php
│           ├── src/Repository/LivreRepository.php
│           └── README.md
│
├── 05-formulaires-validation/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── src/Form/ArticleType.php
│           ├── src/Entity/Article.php
│           └── README.md
│
├── 06-securite-auth/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── src/Security/AppAuthenticator.php
│           ├── src/Security/PostVoter.php
│           ├── config/packages/security.yaml
│           └── README.md
│
├── 07-api-platform/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── src/Entity/Task.php
│           ├── src/Entity/Project.php
│           ├── src/State/TaskStateProcessor.php
│           └── README.md
│
├── 08-services-events-deploiement/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── src/Message/SendEmailMessage.php
│           ├── src/MessageHandler/SendEmailHandler.php
│           ├── Dockerfile
│           ├── docker-compose.yml
│           └── README.md
│
└── projet-final/
    ├── index.html                     ← présentation + endpoints + livrables
    └── solution/
        ├── src/
        │   ├── Entity/               ← Article, User, Category, Tag, Comment
        │   ├── Controller/           ← Web controllers
        │   ├── Repository/           ← Repositories Doctrine
        │   ├── Form/                 ← Form types
        │   ├── Security/             ← Voters, Authenticators
        │   ├── State/                ← API Platform State Providers/Processors
        │   └── Message/              ← Messenger messages + handlers
        ├── config/
        │   ├── packages/
        │   │   ├── security.yaml
        │   │   ├── doctrine.yaml
        │   │   └── api_platform.yaml
        │   └── routes.yaml
        ├── templates/
        ├── migrations/
        ├── tests/
        ├── Dockerfile
        ├── docker-compose.yml
        └── README.md
```

---

## 4. shared.css — Variables et classes clés

```css
/* ── Couleurs Symfony ── */
--symfony: #0A6EB4; --symfony-light: #54A4CF; --symfony-dark: #084f82;
--php: #8892be; --glow-symfony: 0 0 24px rgba(10,110,180,0.28);

/* ── Boutons ── */
.btn-symfony       { background: var(--symfony);  color: #fff; }
.btn-symfony:hover { background: var(--symfony-dark); }
.btn-symfony-sm    { ...même style, padding réduit }
.btn-php           { background: var(--php); color: #fff; }

/* ── Badges ── */
.badge-symfony  { background: rgba(10,110,180,0.12);  color: #0A6EB4; border: 1px solid rgba(10,110,180,0.3); }
.badge-php      { background: rgba(136,146,190,0.12); color: #8892be; border: 1px solid rgba(136,146,190,0.3); }
.badge-doctrine { background: rgba(20,184,166,0.12);  color: #14b8a6; border: 1px solid rgba(20,184,166,0.3); }
.badge-twig     { background: rgba(63,185,80,0.12);   color: #3fb950; border: 1px solid rgba(63,185,80,0.3); }
.badge-api      { background: rgba(249,115,22,0.12);  color: #f97316; border: 1px solid rgba(249,115,22,0.3); }

/* ── Progress bar ── */
background: linear-gradient(90deg, var(--symfony), var(--php));

/* ── Cards hover ── */
.card:hover { border-color: rgba(10,110,180,0.45); box-shadow: ..., var(--glow-symfony); }
.card.advanced:hover { border-color: rgba(136,146,190,0.45); box-shadow: ..., var(--glow-php); }
```

---

## 5. shared.js — Même structure que formation-laravel/shared.js

- `window.htmlEscape(str)` en tête (obligatoire pour quiz.html)
- Reveal IntersectionObserver avec staggered delay
- Copy buttons sur tous les `pre`
- Sidebar nav active on scroll
- Bouton accueil dynamique (calcul de profondeur)

---

## 6. index.html — Page d'accueil formation

### Hero
- Gradient titre : `#0A6EB4 → #54A4CF → #8892be`
- Stats : **8 modules · 90 questions · ~16h · Symfony 7**
- Sous-titre : "Routing, Doctrine ORM, Twig, API Platform, Security, Messenger, Docker"

### Sections de modules
```
Fondamentaux   → modules 01, 02, 03
Intermédiaire  → modules 04, 05, 06
Avancé         → modules 07, 08
Projet Final   → 1 carte FINAL
QCM banner     → lien vers quiz/index.html
```

### Chaque carte
- Checkbox group : `data-key="01-cours"`, `"01-exercices"`, `"01-projet"`
- Btn group : `📖 Cours` + `▶ Projet` + `🧠 QCM`
- LocalStorage key : `'formation-symfony-progress'`
- 9 modules total (01–08 + final)

---

## 7. Modules — Détail complet

---

### Module 01 — PHP Objet & Symfony Bootstrap
**Fichier :** `01-php-objet-symfony/cours.html`

**Sections sidebar :**
`#intro` · `#poo` · `#interfaces` · `#traits` · `#composer` · `#install` · `#structure` · `#console`

**Contenu par section :**
1. **Intro Symfony** — Pourquoi Symfony ? composants vs framework, performance (OPcache, JIT), entreprises utilisatrices, comparaison Laravel/Django, LTS vs regular releases
2. **POO PHP avancée** — `readonly`, constructor promotion, `match()`, named arguments, union types, `enum`, attributs PHP `#[...]`, `final class`
3. **Interfaces & contrats** — `interface`, `implements`, type-hints stricts, avantage pour le DI container, `Stringable`, `Countable`, `IteratorAggregate`
4. **Traits** — réutilisation horizontale de code, conflit de noms, `use Trait`, cas d'usage dans Symfony (TimestampableTrait, SoftDeleteableTrait)
5. **Composer** — `composer.json`, `autoload PSR-4`, `require`, `require-dev`, `scripts`, Packagist, semantic versioning `^7.0`
6. **Installation Symfony** — `symfony new mon-projet --webapp`, structure `src/`, `config/`, `templates/`, `public/`, `bin/`, `var/`, `migrations/`
7. **Symfony Flex** — recettes (recipes), auto-configuration, `composer.json` extra.symfony, `config/bundles.php`, `.env` auto-créé
8. **bin/console** — commandes intégrées, `debug:router`, `debug:container`, `make:controller`, `make:entity`, `cache:clear`, créer une commande custom `make:command`

**Exercices (5 TODO) :**
1. Classe `Produit` avec `readonly` properties, constructor promotion, interface `PrixCalculable`
2. Enum `StatutCommande` (pending/confirmed/shipped/delivered) avec méthode `label(): string`
3. Trait `TimestampableTrait` avec `createdAt`/`updatedAt` + `#[ORM\PrePersist]` et `#[ORM\PreUpdate]`
4. Interface `RepositoryInterface<T>` + implémentation `InMemoryRepository`
5. Commande Artisan `app:import-csv --file=products.csv` avec barre de progression

**Mini-projet — CLI Gestionnaire de Contacts**
- PHP pur, POO strict, `declare(strict_types=1)`
- Interface `ContactRepositoryInterface`
- Classes: `Contact` (readonly), `JsonContactRepository`, `ContactManager`
- Stockage JSON (`contacts.json`)
- 5 commandes CLI : `add`, `list`, `search`, `update`, `delete`
- Couleurs ANSI dans le terminal

---

### Module 02 — Routing & Controllers
**Fichier :** `02-routing-controllers/cours.html`

**Sections sidebar :**
`#routing` · `#attributs` · `#params` · `#controller` · `#request` · `#response` · `#redirect` · `#paramconverter`

**Contenu par section :**
1. **Routing Symfony** — `config/routes.yaml` vs attributs PHP `#[Route]`, prefixes de groupe, priorité, debug `bin/console debug:router`
2. **Attributs de route** — `#[Route('/articles', name: 'article_index', methods: ['GET'])]`, requirements `{id<\d+>}`, defaults, locales `{_locale}`
3. **Paramètres de route** — `{id}`, `{slug}`, requirements regex, paramètres optionnels `{page?1}`, paramètres spéciaux `{_format}`, `{_locale}`
4. **Controllers** — `AbstractController`, `#[Route]` sur classe (préfixe), méthode `render()`, `json()`, single-action controllers `__invoke()`
5. **Objet Request** — `$request->query->get()`, `$request->request->get()`, `$request->files`, `$request->headers`, `$request->getMethod()`, `$request->isXmlHttpRequest()`
6. **Objet Response** — `new Response()`, `JsonResponse`, codes HTTP (`Response::HTTP_*`), headers, cookies, `StreamedResponse`
7. **Redirections** — `$this->redirectToRoute()`, `$this->redirect()`, `$this->forward()`, statuts 301/302, messages flash `$this->addFlash()`
8. **ParamConverter / ValueResolver** — Route Model Binding Symfony : `{article}` → entité Doctrine automatiquement, `#[MapEntity]`, `#[MapRequestPayload]` (Symfony 6.3+)

**Exercices (5 TODO) :**
1. Controller `ArticleController` avec routes CRUD via attributs + préfixe `/articles`
2. Route avec paramètre `{slug<[a-z0-9-]+>}` et ValueResolver → entité Article
3. Réponse JSON paginée : `$this->json(['data' => $articles, 'page' => $page, 'total' => $total])`
4. Redirect après création avec flash message success
5. Single-action controller `HealthCheckAction` → `{"status":"ok","timestamp":...}`

**Mini-projet — API Articles CRUD**
- `ArticleController` avec 5 routes (index/show/create/update/delete)
- Paramètres typés + ValueResolver pour l'entité
- Réponse JSON cohérente `{ data, message, status }`
- Messages flash + redirect pour formulaires web
- `bin/console debug:router` pour vérifier toutes les routes

---

### Module 03 — Twig & Templates
**Fichier :** `03-twig-templates/cours.html`

**Sections sidebar :**
`#syntaxe` · `#heritage` · `#blocs` · `#include` · `#filtres` · `#fonctions` · `#extensions` · `#assets`

**Contenu par section :**
1. **Syntaxe Twig** — `{{ var }}` (afficher + escape auto), `{% %}` (logique), `{# #}` (commentaires), `{{ var|raw }}` (HTML brut), `{{ var|e }}`, PHP dans Twig impossible
2. **Héritage de templates** — `{% extends 'base.html.twig' %}`, `{% block content %}...{% endblock %}`, `{{ parent() }}`, layouts imbriqués
3. **Blocs et sections** — blocs nommés, blocs par défaut, `block('name')` pour vérifier, multi-héritage
4. **Include & Embed** — `{% include 'partials/_card.html.twig' with {article: a} %}`, `{% embed %}` (include + surcharge blocs), `{% use %}`
5. **Filtres Twig** — `|date`, `|upper|lower|capitalize`, `|length`, `|truncate`, `|default`, `|json_encode`, `|format_currency`, chaînage
6. **Fonctions Twig** — `path()`, `url()`, `asset()`, `dump()`, `render()`, `csrf_token()`, `is_granted()`, `app.user`, `app.request`
7. **Extensions Twig custom** — `AbstractExtension`, `getFilters()`, `getFunctions()`, `getGlobals()`, auto-découverte via tag `twig.extension`
8. **Assets** — `asset('build/app.css')` avec AssetMapper (Symfony 6.3+) ou Webpack Encore, `importmap`, `stimulus_controller()`

**Exercices (5 TODO) :**
1. Layout `base.html.twig` avec navbar active (`app.request.pathInfo`), sidebar, footer
2. Template `articles/index.html.twig` avec `{% for article in articles %}...{% else %}...{% endfor %}` + pagination
3. Partial `_card.html.twig` inclus avec `with` + variables optionnelles `|default`
4. Extension Twig `AppExtension` avec filtre `|readingTime` (nb mots / 200)
5. Formulaire Twig avec `{{ form_row(form.title) }}`, `{{ form_errors(form) }}`, `{{ form_rest(form) }}`

**Mini-projet — Site Vitrine Multi-pages**
- Layout master avec navbar dynamic (route active)
- 3 pages : accueil (hero + cards), catalogue (filtres + pagination), contact (form + validation)
- Partials réutilisables : `_card.html.twig`, `_badge.html.twig`, `_pagination.html.twig`
- Extension `AppExtension` : filtre `|excerpt(150)`, fonction `getStats()`
- AssetMapper configuré pour CSS/JS

---

### Module 04 — Doctrine ORM
**Fichier :** `04-doctrine-orm/cours.html`

**Sections sidebar :**
`#entites` · `#migrations` · `#repository` · `#relations` · `#querybuilder` · `#dql` · `#lifecycle` · `#performance`

**Contenu par section :**
1. **Entités** — `#[ORM\Entity]`, `#[ORM\Column]`, `#[ORM\Id]`, `#[ORM\GeneratedValue]`, types Doctrine (`string`, `text`, `integer`, `boolean`, `datetime_immutable`), `$fillable` Doctrine = tout explicite
2. **Migrations** — `make:migration`, `doctrine:migrations:diff`, `doctrine:migrations:migrate`, fichiers `Version*.php`, `up()` + `down()`, `doctrine:migrations:status`
3. **Repository & EntityManager** — `EntityManagerInterface`, `$em->persist()`, `$em->flush()`, `$em->remove()`, `findAll()`, `find($id)`, `findBy([])`, `findOneBy([])`
4. **Relations** — `#[ORM\OneToMany]` + `#[ORM\ManyToOne]`, `#[ORM\ManyToMany]` avec table de jointure, `#[ORM\OneToOne]`, `mappedBy/inversedBy`, `cascade: ['persist', 'remove']`
5. **QueryBuilder** — `$repo->createQueryBuilder('a')`, `->where()`, `->andWhere()`, `->setParameter()`, `->leftJoin()`, `->addSelect()`, `->orderBy()`, `->getQuery()->getResult()`
6. **DQL** — Doctrine Query Language orienté objet, `$em->createQuery('SELECT a FROM App\Entity\Article a WHERE a.status = :s')`, `setParameter()`, `getOneOrNullResult()`
7. **Lifecycle Callbacks** — `#[ORM\PrePersist]`, `#[ORM\PreUpdate]`, `#[ORM\PostLoad]`, `#[ORM\PostRemove]`, `#[ORM\HasLifecycleCallbacks]`, EntityListeners
8. **Performance** — N+1 problem, eager loading (`leftJoin + addSelect`), `fetch: EAGER` vs `LAZY`, Criteria, `->setMaxResults()`, `->setFirstResult()`, Second Level Cache

**Exercices (5 TODO) :**
1. Entité `Livre` avec toutes les colonnes + relation `ManyToOne` vers `Auteur`
2. Relation `ManyToMany` entre `Livre` et `Tag` avec attribut `readAt` sur la jointure (via entité intermédiaire)
3. Repository `LivreRepository` avec méthode `findDisponible(): array` utilisant QueryBuilder
4. Lifecycle callback `#[ORM\PrePersist]` pour générer le slug automatiquement
5. Migration `AddRatingToLivreTable` : ajouter colonne `rating DECIMAL(2,1) DEFAULT NULL`

**Mini-projet — Bibliothèque**
- Entités: `Auteur`, `Livre`, `Genre` avec toutes les relations
- Migrations complètes + DataFixtures (10 auteurs, 50 livres, 8 genres)
- Repository `LivreRepository` avec `search()`, `findByGenre()`, `findMostRated()`
- API JSON `/api/livres` avec eager loading `leftJoin`
- Filtres: `?auteur_id=1&genre=roman&disponible=1`
- Pagination : `->setMaxResults()->setFirstResult()`

---

### Module 05 — Formulaires & Validation
**Fichier :** `05-formulaires-validation/cours.html`

**Sections sidebar :**
`#formtypes` · `#rendu` · `#validation` · `#contraintes` · `#csrf` · `#upload` · `#embed` · `#groupes`

**Contenu par section :**
1. **Form Types** — `AbstractType`, `buildForm()`, `configureOptions()`, `data_class`, types disponibles: `TextType`, `EmailType`, `PasswordType`, `IntegerType`, `DateType`, `CheckboxType`, `ChoiceType`, `EntityType`, `CollectionType`
2. **Rendu Twig** — `{{ form(form) }}`, `{{ form_start(form) }}`, `{{ form_end(form) }}`, `{{ form_row(form.field) }}`, `{{ form_label(form.field) }}`, `{{ form_widget(form.field) }}`, `{{ form_errors(form.field) }}`
3. **Validation** — `$form->isSubmitted() && $form->isValid()`, contraintes sur l'entité ou le FormType, `ConstraintViolationList`
4. **Contraintes** — `#[Assert\NotBlank]`, `#[Assert\Length(min:3, max:255)]`, `#[Assert\Email]`, `#[Assert\Url]`, `#[Assert\Range]`, `#[Assert\Regex]`, `#[Assert\UniqueEntity]`, `#[Assert\Valid]` (cascade)
5. **CSRF** — protection automatique, `csrf_protection: true` par défaut, `{{ csrf_token('nom_intention') }}` pour AJAX, `isCsrfTokenValid()`
6. **Upload de fichiers** — `FileType::class`, `#[Assert\File(maxSize: '2M', mimeTypes: ['image/*'])]`, `$file->move()`, nommage unique `uniqid()`, stockage `public/uploads/`
7. **Formulaires imbriqués** — `->add('adresse', AdresseType::class)`, `CollectionType` avec `allow_add/allow_delete`, `prototype` JavaScript, `#[Assert\Valid]`
8. **Groupes de validation** — `#[Assert\NotBlank(groups: ['registration'])]`, `$form->isValid(['Default', 'registration'])`, `validation_groups` dans `configureOptions()`

**Exercices (5 TODO) :**
1. `ArticleType` complet : title (NotBlank, Length), content (NotBlank), category (EntityType), publishedAt (DateType, optionnel)
2. Contrainte custom `#[Assert\Constraint]` : valider que le slug est unique en base
3. Formulaire d'upload d'image avec validation MIME type + déplacement vers `public/uploads/`
4. `CommentType` imbriqué dans un `ArticleType` via `CollectionType` + `allow_add: true`
5. Groupes de validation `registration` (password confirmé) vs `profile` (sans password)

**Mini-projet — Forum avec validation**
- Entités `Post`, `Comment`, `User`
- `PostType` avec upload image (VichUploaderBundle ou natif)
- `CommentType` imbriqué + CollectionType avec prototype JS
- Contrainte custom `UniqueSlug`
- Groupes : `Default` + `publication` (require image pour publier)
- Affichage erreurs inline dans Twig

---

### Module 06 — Sécurité & Auth
**Fichier :** `06-securite-auth/cours.html`

**Sections sidebar :**
`#security` · `#user` · `#auth` · `#firewalls` · `#voters` · `#roles` · `#jwt` · `#throttling`

**Contenu par section :**
1. **Composant Security** — `config/packages/security.yaml`, `password_hashers`, `providers`, `firewalls`, `access_control`, `role_hierarchy`
2. **Entité User** — `UserInterface`, `PasswordAuthenticatedUserInterface`, `make:user`, `getUserIdentifier()`, `getRoles()`, `getPassword()`, `eraseCredentials()`
3. **Authenticators** — `make:auth` (form login), `AbstractLoginFormAuthenticator`, `checkCredentials()`, `onAuthenticationSuccess/Failure()`, `RememberMeBadge`
4. **Firewalls** — `main`, `api` (stateless), `dev`, `pattern`, `lazy: true`, `entry_point`, `stateless: true` pour API JWT
5. **Voters** — `AbstractVoter`, `supports()`, `voteOnAttribute()`, `ACCESS_EDIT/DELETE/VIEW`, `$this->denyAccessUnlessGranted('EDIT', $post)`, `#[IsGranted('EDIT', subject: 'article')]`
6. **Rôles & hiérarchie** — `ROLE_USER`, `ROLE_EDITOR`, `ROLE_ADMIN`, `role_hierarchy`, `IS_AUTHENTICATED_FULLY`, `IS_AUTHENTICATED_REMEMBERED`, `is_granted()` dans Twig
7. **JWT API** — `lexik/jwt-authentication-bundle`, génération clés `openssl`, `POST /api/login_check`, payload JWT, expiration, refresh tokens, stateless firewall
8. **Rate limiting & throttling** — `symfony/rate-limiter`, `FixedWindowLimiter`, login throttling `login_throttling`, `RateLimiterFactory`, réponse 429

**Exercices (5 TODO) :**
1. `UserVoter` : `view` (public), `edit` (owner ou admin), `delete` (admin seulement)
2. Firewall `api` stateless avec JWT auth + firewall `main` avec form login
3. `#[IsGranted('EDIT', subject: 'article')]` sur la méthode edit du controller
4. Hiérarchie : `ROLE_ADMIN → ROLE_EDITOR → ROLE_USER`
5. Rate limiter sur login : 5 tentatives par minute, puis 429 avec `Retry-After` header

**Mini-projet — Panel Admin sécurisé**
- Auth complète (login / register / logout / profil)
- Rôles: `ROLE_USER`, `ROLE_EDITOR`, `ROLE_ADMIN` avec hiérarchie
- `PostVoter` (CRUD selon rôle/ownership)
- Firewall `api` (stateless JWT) + firewall `main` (session)
- Dashboard admin accessible `ROLE_ADMIN` seulement (`access_control`)
- Endpoint JWT : `POST /api/login_check` → `{"token":"..."}`

---

### Module 07 — API Platform & REST
**Fichier :** `07-api-platform/cours.html`

**Sections sidebar :**
`#intro` · `#apiresource` · `#operations` · `#serialisation` · `#filtres` · `#pagination` · `#state` · `#tests`

**Contenu par section :**
1. **Intro API Platform** — `#[ApiResource]` sur une entité = API REST complète, OpenAPI/Swagger auto `/api/docs`, JSON-LD, Hydra, formats (`application/json`, `application/ld+json`)
2. **ApiResource & Operations** — `GetCollection`, `Get`, `Post`, `Put`, `Patch`, `Delete`, `#[ApiResource(operations: [new Get(), new GetCollection()])]`, shortName, description
3. **Sérialisation** — `#[Groups(['article:read', 'article:write'])]`, `normalizationContext`, `denormalizationContext`, `#[SerializedName]`, `#[Ignore]`, relations imbriquées
4. **Filtres** — `#[ApiFilter(SearchFilter::class, properties: ['title' => 'partial', 'status' => 'exact'])]`, `RangeFilter`, `OrderFilter`, `BooleanFilter`, `DateFilter`, `ExistsFilter`
5. **Pagination** — `paginationEnabled`, `paginationItemsPerPage`, `paginationClientItemsPerPage`, curseur vs offset, `paginationViaCursor`
6. **State Providers & Processors** — API Platform 3 : `StateProviderInterface` (GET), `StateProcessorInterface` (POST/PUT/DELETE), remplacent `DataProvider/DataPersister`
7. **Validation & Sécurité** — `#[Assert\*]` auto-validés, `security: "is_granted('ROLE_ADMIN')"`, `securityPostDenormalize`, `#[ApiProperty(security: "...")]`
8. **Tests API** — `ApiTestCase` (depuis API Platform 3), `createClient()`, `assertJsonContains()`, `assertResponseStatusCodeSame()`, PHPUnit WebTestCase pour contrôler les réponses

**Exercices (5 TODO) :**
1. `Task` avec `#[ApiResource]` + groupes read/write + `#[Groups]` sur chaque propriété
2. `#[ApiFilter(SearchFilter::class)]` sur `title`, `status`, `priority` + `OrderFilter` sur `createdAt`
3. `StateProcessor` custom pour `Task::POST` → dispatch un event `TaskCreated`
4. `#[ApiResource(security: "is_granted('ROLE_USER')")]` avec `securityMessage` custom
5. Test PHPUnit : `GET /api/tasks` → 200, `POST /api/tasks` sans auth → 401, avec données invalides → 422

**Mini-projet — Task Manager API**
- Entités: `Task`, `Project`, `User`
- `#[ApiResource]` sur chaque entité avec opérations limitées
- Groupes: `task:read`, `task:write`, `task:list`
- Filtres: SearchFilter (title, status), OrderFilter (priority, createdAt), RangeFilter (dueDate)
- StateProcessor: `PublishTaskProcessor`
- JWT auth via Lexik
- Documentation Swagger auto sur `/api/docs`
- Tests: 15+ assertions avec ApiTestCase

---

### Module 08 — Services, Events & Déploiement
**Fichier :** `08-services-events-deploiement/cours.html`

**Sections sidebar :**
`#container` · `#services` · `#events` · `#messenger` · `#cache` · `#scheduler` · `#docker` · `#ci`

**Contenu par section :**
1. **DI Container** — autowiring (type-hints = injection auto), `config/services.yaml`, `bind`, `alias`, `abstract: true`, `tags`, `autoconfigure: true`, compiler passes
2. **Services** — `private: true` (défaut), `public: true` pour accès depuis le container, interfaces + alias, `#[Autowire]`, `#[AsService]`, décorateurs `#[AsDecorator]`
3. **Events & Subscribers** — `EventDispatcherInterface`, `$dispatcher->dispatch(new ArticleCreated($article))`, `EventSubscriberInterface`, `getSubscribedEvents()`, `#[AsEventListener]`
4. **Symfony Messenger** — `make:message`, `make:message-handler`, `#[AsMessageHandler]`, transports (Redis, Doctrine, AMQP), routing dans `messenger.yaml`, `bin/console messenger:consume`
5. **Cache** — `CacheInterface`, `$cache->get('key', fn(ItemInterface $item) => ...)`, `$item->expiresAfter(3600)`, `TagAwareCacheInterface`, `$cache->invalidateTags(['articles'])`, adapters (Redis, APCu, Filesystem)
6. **Scheduler** — `symfony/scheduler` (7.x), `#[AsSchedule]`, `RecurringMessage::cron('0 8 * * 1', new WeeklyReport())`, `bin/console scheduler:run`
7. **Docker déploiement** — Dockerfile multi-stage (composer builder + php:8.3-fpm-alpine), Nginx reverse proxy, `docker-compose.yml` (app + nginx + postgres + redis + messenger-worker), entrypoint script
8. **CI/CD GitHub Actions** — `.github/workflows/ci.yml` : PHP 8.3, `composer install`, `bin/console doctrine:schema:validate`, `bin/phpunit`, `--coverage`, Dockerhub push on main

**Exercices (5 TODO) :**
1. Service `SluggerService` injecté dans un controller via autowiring + interface `SluggerInterface`
2. Message `SendWelcomeEmail` + handler `SendWelcomeEmailHandler` → dispatché à l'inscription
3. EventSubscriber `ArticleSubscriber` : écoute `ArticleCreated` → invalide le cache `articles`
4. `#[AsSchedule] WeeklyReportSchedule` → `RecurringMessage::cron` pour générer rapport lundi 8h
5. Dockerfile Symfony multi-stage : stage composer `--no-dev`, stage fpm-alpine + opcache configuré

**Mini-projet — Système de notifications async**
- Message `SendEmailMessage` + `GenerateInvoiceMessage`
- Handler `SendEmailHandler` (transport Redis) + `GenerateInvoiceHandler` (transport doctrine)
- EventSubscriber : `UserRegistered` → dispatch `SendWelcomeEmail`
- Cache : `TagAwareCacheInterface` pour stats homepage (`articles`, `users`)
- Scheduler : rapport hebdomadaire + nettoyage sessions
- Dockerfile multi-stage + docker-compose (app + nginx + postgres + redis + worker + scheduler)

---

## 8. Projet Final — Blog CMS Symfony

**Fichier :** `projet-final/index.html`

### Schéma de la base
```
users         (id, email, password, roles[], firstName, lastName, bio, avatar, createdAt)
                ↑ FK author_id
articles      (id, title, slug, excerpt, content, author_id, category_id, status, publishedAt, createdAt)
                ↑ FK category_id              ↑ FK article_id    ↑ FK tag_id
categories    (id, name, slug, description, color, createdAt)
tags          (id, name, slug, color)   article_tag (article_id, tag_id)
                ↑ FK article_id   ↑ FK author_id
comments      (id, article_id, author_id, content, status, parent_id, createdAt)
```

### Livrables
- Entités Doctrine complètes avec relations + DataFixtures
- Interface Twig : accueil, liste articles, détail, profil auteur
- Panel Admin : CRUD articles/catégories/tags, modération commentaires
- API REST `/api` avec API Platform 3 + JWT Lexik
- Authentification complète (register/login/logout/profil)
- Rôles : `ROLE_READER`, `ROLE_AUTHOR`, `ROLE_EDITOR`, `ROLE_ADMIN` avec hiérarchie
- Voters : `ArticleVoter` (create/edit/delete/publish selon rôle)
- Messenger : `SendNotificationMessage` dispatché à chaque nouvel article
- Tests PHPUnit/ApiTestCase : 20+ tests, coverage ≥ 75%
- Docker + docker-compose + README complet

### Endpoints API Platform
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| POST | `/api/auth/login_check` | Connexion → token JWT | Non |
| POST | `/api/users` | Inscription | Non |
| GET | `/api/users/{id}` | Profil utilisateur | ✓ |
| GET | `/api/articles` | Liste paginée + filtres | Non |
| POST | `/api/articles` | Créer un article | ROLE_AUTHOR+ |
| GET | `/api/articles/{id}` | Détail + commentaires | Non |
| PUT | `/api/articles/{id}` | Mettre à jour | owner/ROLE_EDITOR |
| PATCH | `/api/articles/{id}` | Publication partielle | owner/ROLE_EDITOR |
| DELETE | `/api/articles/{id}` | Supprimer | owner/ROLE_ADMIN |
| GET | `/api/categories` | Liste catégories | Non |
| GET | `/api/tags` | Liste tags | Non |
| POST | `/api/articles/{id}/comments` | Ajouter commentaire | ✓ |
| PATCH | `/api/comments/{id}` | Approuver (modération) | ROLE_EDITOR+ |
| GET | `/api/stats` | KPIs globaux | ROLE_ADMIN |

### Critères de validation
- `GET /api/articles` sans token → 200 (public)
- `POST /api/articles` sans token → 401
- `PUT /api/articles/{id}` par non-propriétaire → 403
- `POST /api/users` email déjà pris → 422 avec message FR
- Pagination `?page=2&itemsPerPage=5` → `@context, @id, @type, hydra:member, hydra:totalItems`
- `bin/console doctrine:migrations:migrate` → OK sans erreur
- `docker compose up` → app sur `:8080`, `/api/docs` → Swagger UI
- `bin/phpunit --coverage-text` → coverage ≥ 75%
- Panel admin `/admin` accessible uniquement `ROLE_ADMIN` → sinon 403
- `bin/console messenger:consume redis --limit=1` → traite 1 message sans erreur

---

## 9. Quiz — Structure QUIZ_DATA_SF

```javascript
var QUIZ_DATA_SF = {
  SF01: { id:"SF01", emoji:"🏗️", titre:"PHP Objet & Symfony Bootstrap", couleur:"#8892be", questions:[...10 questions] },
  SF02: { id:"SF02", emoji:"🛣️", titre:"Routing & Controllers",          couleur:"#0A6EB4", questions:[...] },
  SF03: { id:"SF03", emoji:"🎨", titre:"Twig & Templates",               couleur:"#3fb950", questions:[...] },
  SF04: { id:"SF04", emoji:"🗄️", titre:"Doctrine ORM",                  couleur:"#14b8a6", questions:[...] },
  SF05: { id:"SF05", emoji:"📝", titre:"Formulaires & Validation",       couleur:"#a855f7", questions:[...] },
  SF06: { id:"SF06", emoji:"🔐", titre:"Sécurité & Auth",               couleur:"#f0c419", questions:[...] },
  SF07: { id:"SF07", emoji:"⚡", titre:"API Platform & REST",           couleur:"#f97316", questions:[...] },
  SF08: { id:"SF08", emoji:"🐳", titre:"Services, Events & Déploiement", couleur:"#0db7ed", questions:[...] },
  SFFINAL: { id:"SFFINAL", emoji:"🏆", titre:"QCM Final Symfony",       couleur:"#f78166", questions:[...] }
};
```

**Variables quiz :**
```javascript
var MODULES_VALIDES = new Set(['SF01','SF02','SF03','SF04','SF05','SF06','SF07','SF08','SFFINAL']);
var STORAGE_PREFIX  = 'symfony-quiz-result-';
var CONFETTI_COLORS = ['#0A6EB4','#54A4CF','#8892be','#3fb950','#f97316','#f78166'];
```

---

## 10. Questions QCM — 90 questions complètes

### SF01 — PHP Objet & Symfony Bootstrap (10 questions)

1. **Q :** Quelle commande crée un nouveau projet Symfony avec les packages web complets (webapp) ?
   - A) `composer require symfony/symfony`
   - B) `composer create-project symfony/skeleton mon-projet`
   - **C) `symfony new mon-projet --webapp`** ✓
   - D) `symfony install mon-projet --full`
   - **Expl :** `--webapp` installe le skeleton Symfony + tous les packages courants (Twig, Doctrine, Form, Security…) via Flex. Sans `--webapp`, on obtient le microframework minimal.

2. **Q :** Que fait Symfony Flex lors de l'installation d'un package avec `composer require` ?
   - **A) Exécute automatiquement la "recipe" : copie les fichiers de config, crée des variables `.env`, active le bundle** ✓
   - B) Génère les entités Doctrine automatiquement
   - C) Configure les routes du bundle installé
   - D) Enregistre le bundle dans `AppKernel.php`
   - **Expl :** Flex lit la recette du package depuis le dépôt `symfony/recipes`. Par exemple, `composer require symfony/orm-pack` crée `config/packages/doctrine.yaml` et met à jour `.env` avec `DATABASE_URL`.

3. **Q :** Dans quelle variable d'environnement Symfony configure-t-on l'environnement d'exécution (`prod`/`dev`/`test`) ?
   - A) `SYMFONY_ENV`
   - B) `SF_ENVIRONMENT`
   - C) `ENVIRONMENT`
   - **D) `APP_ENV`** ✓
   - **Expl :** `APP_ENV=dev` active le profiler, les logs verbeux et le mode debug. `APP_ENV=prod` désactive tout ça et active l'OPcache. La valeur est lue dans `public/index.php` et `bin/console`.

4. **Q :** Quelle est la différence fondamentale entre une interface et une classe abstraite en PHP ?
   - A) Une interface peut avoir des méthodes avec corps, une classe abstraite non
   - **B) Une interface ne contient que des signatures (sans corps) et peut être implémentée par plusieurs classes ; une classe abstraite peut avoir des méthodes concrètes et des propriétés** ✓
   - C) On peut instancier une classe abstraite mais pas une interface
   - D) Les interfaces sont ignorées par le DI container Symfony
   - **Expl :** Une classe peut implémenter plusieurs interfaces (pseudo-héritage multiple) mais n'étendre qu'une classe abstraite. Symfony se base massivement sur les interfaces pour le container : `LoggerInterface`, `EntityManagerInterface`, etc.

5. **Q :** Quel fichier Symfony configure les services, le container de dépendances et l'autowiring ?
   - A) `config/bundles.php`
   - B) `config/routes.yaml`
   - **C) `config/services.yaml`** ✓
   - D) `src/Kernel.php`
   - **Expl :** `config/services.yaml` déclare `autowire: true` et `autoconfigure: true` pour tous les services dans `src/`. On peut y surcharger des paramètres, définir des aliases d'interface et binder des arguments.

6. **Q :** Que signifie le mot-clé `readonly` sur une propriété PHP 8.1 ?
   - **A) La propriété ne peut être assignée qu'une fois (dans le constructeur) et ne peut plus être modifiée après** ✓
   - B) La propriété est accessible publiquement mais en écriture seulement depuis l'extérieur
   - C) La propriété est automatiquement initialisée à `null`
   - D) La propriété ne peut pas être sérialisée
   - **Expl :** `readonly` garantit l'immuabilité. Toute réassignation après l'initialisation lève une `Error`. Très utile pour les DTOs et les Value Objects. PHP 8.2 ajoute les classes `readonly`.

7. **Q :** Quelle commande du MakerBundle génère un controller vide ?
   - A) `symfony create:controller ArticleController`
   - B) `bin/console generate:controller ArticleController`
   - C) `bin/console make:crud ArticleController`
   - **D) `bin/console make:controller ArticleController`** ✓
   - **Expl :** `make:controller` crée `src/Controller/ArticleController.php` avec une route `#[Route]` et son template Twig associé. `make:crud` génère le CRUD complet avec formulaire.

8. **Q :** Quel répertoire contient le code source PHP (entités, controllers, services) d'une application Symfony ?
   - A) `lib/`
   - B) `app/`
   - **C) `src/`** ✓
   - D) `core/`
   - **Expl :** La structure Symfony place tout le code applicatif dans `src/` avec le namespace `App\`. Les templates vont dans `templates/`, la config dans `config/`, les assets dans `assets/`, les binaires dans `bin/`.

9. **Q :** Que fait un `trait` PHP dans le contexte de la programmation orientée objet ?
   - **A) Permet la réutilisation horizontale de méthodes dans plusieurs classes sans héritage** ✓
   - B) Crée automatiquement une classe enfant
   - C) Permet l'héritage multiple de classes concrètes
   - D) Encapsule des méthodes statiques uniquement
   - **Expl :** Les traits résolvent le problème de l'héritage simple de PHP. Doctrine utilise `TimestampableEntity`, Symfony Security utilise des traits pour `UserTrait`. Un trait peut avoir des propriétés et méthodes concrètes.

10. **Q :** Quel fichier Symfony liste les bundles activés selon l'environnement ?
    - A) `config/kernel.php`
    - B) `src/Kernel.php`
    - C) `config/framework.yaml`
    - **D) `config/bundles.php`** ✓
    - **Expl :** `config/bundles.php` retourne un tableau `[BundleClass::class => ['all' => true]]`. Flex le met à jour automatiquement à chaque `composer require`. `['dev' => true, 'test' => true]` active un bundle uniquement en dev/test.

---

### SF02 — Routing & Controllers (10 questions)

1. **Q :** Comment définir une route Symfony avec les attributs PHP 8 ?
   - A) `@Route("/articles", name="article_index")`
   - **B) `#[Route('/articles', name: 'article_index', methods: ['GET'])]`** ✓
   - C) `Route::get('/articles', 'ArticleController::index')`
   - D) `#[Path('/articles', as: 'article_index')]`
   - **Expl :** Les attributs PHP 8 (`#[...]`) remplacent les annotations Doctrine (`@...`). `name` définit le nom de route, `methods` restreint les méthodes HTTP. `bin/console debug:router` liste toutes les routes.

2. **Q :** Comment accéder à la valeur d'un paramètre de route `{id}` dans une méthode de controller ?
   - A) `$_GET['id']`
   - B) `$request->get('id')`
   - C) `$this->params->get('id')`
   - **D) En déclarant un paramètre dans la méthode avec le même nom : `public function show(int $id)`** ✓
   - **Expl :** Symfony injecte automatiquement les paramètres de route dans la méthode. Avec le MapEntity resolver (ValueResolver), `public function show(Article $article)` retourne directement l'entité.

3. **Q :** Que retourne la méthode `render()` d'un controller Symfony ?
   - **A) Un objet `Response` contenant le rendu Twig de la vue** ✓
   - B) Un tableau PHP associatif avec les données de la vue
   - C) Un objet `View` converti par le kernel
   - D) Une chaîne HTML brute
   - **Expl :** `$this->render('article/index.html.twig', ['articles' => $articles])` retourne un `Response`. Twig est rendu côté serveur. Pour du JSON : `$this->json($data)` retourne une `JsonResponse`.

4. **Q :** Comment générer l'URL d'une route nommée `article_show` dans un controller ?
   - A) `$this->url('article_show', ['id' => 1])`
   - B) `route('article_show', ['id' => 1])`
   - **C) `$this->generateUrl('article_show', ['id' => 1])`** ✓
   - D) `url_for('article_show', ['id' => 1])`
   - **Expl :** `generateUrl()` est un raccourci de `AbstractController` pour le service `UrlGeneratorInterface`. Pour une URL absolue : `generateUrl('...', [], UrlGeneratorInterface::ABSOLUTE_URL)`. Dans Twig : `{{ path('article_show', {id: article.id}) }}`.

5. **Q :** Quel raccourci `AbstractController` retourne une réponse JSON avec le bon `Content-Type` ?
   - A) `return $this->renderJson($data, 200)`
   - **B) `return $this->json($data, Response::HTTP_CREATED)`** ✓
   - C) `return response()->json($data)`
   - D) `return $this->asJson($data)`
   - **Expl :** `$this->json()` sérialise avec le composant Serializer de Symfony (ou `json_encode` si non installé), ajoute `Content-Type: application/json` et accepte un 2ème argument pour le code HTTP.

6. **Q :** Comment restreindre une route aux seules méthodes HTTP POST et PUT ?
   - A) `#[Route('/items', request: ['POST', 'PUT'])]`
   - B) `#[Route('/items', allow: ['POST', 'PUT'])]`
   - C) `#[Route('/items', http: ['POST', 'PUT'])]`
   - **D) `#[Route('/items', methods: ['POST', 'PUT'])]`** ✓
   - **Expl :** `methods` prend un tableau de verbes HTTP. Une requête GET sur cette route retournerait une 405 Method Not Allowed. On peut aussi mettre `methods: ['GET']` pour une route en lecture seule.

7. **Q :** Qu'est-ce que le mécanisme "Value Resolver" (ex-ParamConverter) Symfony ?
   - **A) Un système qui convertit automatiquement un paramètre de route en objet — ex: `{id}` → entité Doctrine récupérée en base** ✓
   - B) Un service qui transforme les formulaires Twig en JSON
   - C) Un système de cache pour les paramètres de configuration
   - D) Un transformateur de réponse HTTP
   - **Expl :** `#[MapEntity(id: 'id')]` ou simplement typer `Article $article` dans la signature : Symfony fait le `findOrFail` automatiquement. Si l'entité est introuvable, une 404 est levée.

8. **Q :** Comment effectuer une redirection vers une autre route dans un controller Symfony ?
   - A) `return $this->redirect('article_index')`
   - B) `return $this->forward('article_index')`
   - **C) `return $this->redirectToRoute('article_index')`** ✓
   - D) `return redirect()->route('article_index')`
   - **Expl :** `redirectToRoute()` génère une réponse 302. Pour un 301 permanent : `redirectToRoute('...', [], 301)`. `$this->redirect($url)` redirige vers une URL absolue. `forward()` délègue à un autre controller sans redirection HTTP.

9. **Q :** Quel objet Symfony encapsule toutes les données d'une requête HTTP ?
   - A) `HttpRequest`
   - **B) `Symfony\Component\HttpFoundation\Request`** ✓
   - C) `Symfony\Http\RequestObject`
   - D) `RequestBag`
   - **Expl :** `Request` expose `$request->query` (GET), `$request->request` (POST), `$request->files`, `$request->headers`, `$request->cookies`, `$request->attributes` (paramètres de route). C'est une abstraction propre de la superglobale `$_SERVER`.

10. **Q :** Comment ajouter un message flash dans un controller Symfony ?
    - A) `$session->flash('success', 'Sauvegardé')`
    - B) `$request->getSession()->addMessage('success', 'Sauvegardé')`
    - C) `$this->flashBag()->add('success', 'Sauvegardé')`
    - **D) `$this->addFlash('success', 'Sauvegardé')`** ✓
    - **Expl :** `addFlash()` est un raccourci d'`AbstractController`. Dans Twig : `{% for msg in app.flashes('success') %}...{% endfor %}`. Les messages flash sont stockés en session et consommés une seule fois.

---

### SF03 — Twig & Templates (10 questions)

1. **Q :** Quelle syntaxe Twig affiche une variable en échappant automatiquement le HTML ?
   - **A) `{{ variable }}`** ✓
   - B) `{! variable !}`
   - C) `<% variable %>`
   - D) `{# variable #}`
   - **Expl :** `{{ }}` échappe les caractères HTML (`<`, `>`, `"`, `&`). `{!! !!}` n'existe pas dans Twig (c'est Blade). Pour du HTML brut : `{{ variable|raw }}`. `{# #}` sont des commentaires.

2. **Q :** Comment hériter d'un template parent dans Twig ?
   - A) `@extends('base.html.twig')`
   - B) `{% include 'base.html.twig' %}`
   - **C) `{% extends 'base.html.twig' %}`** ✓
   - D) `{# extends 'base.html.twig' #}`
   - **Expl :** `{% extends %}` doit être la première balise du fichier. La vue enfant remplit les `{% block %}` définis dans le parent. `{{ parent() }}` inclut le contenu du bloc parent.

3. **Q :** Comment afficher du contenu HTML brut sans échappement automatique dans Twig ?
   - A) `{{ variable | html }}`
   - **B) `{{ variable | raw }}`** ✓
   - C) `{! variable !}`
   - D) `{% autoescape false %}{{ variable }}{% endautoescape %}`
   - **Expl :** `|raw` désactive l'échappement pour cette variable. À utiliser uniquement pour du contenu de confiance (HTML généré côté serveur). Pour du contenu utilisateur, toujours laisser l'échappement actif.

4. **Q :** Comment générer l'URL d'une route nommée `article_show` dans un template Twig ?
   - A) `{{ route('article_show', {id: article.id}) }}`
   - B) `{{ url_for('article_show', {id: article.id}) }}`
   - C) `{{ generate_url('article_show', {id: article.id}) }}`
   - **D) `{{ path('article_show', {id: article.id}) }}`** ✓
   - **Expl :** `path()` génère une URL relative. `url()` génère une URL absolue. Ces fonctions sont injectées par Symfony dans Twig. Paramètres supplémentaires = query string.

5. **Q :** Que fait le filtre Twig `|date('d/m/Y')` appliqué à une date ?
   - **A) Formate l'objet `DateTime` selon le format passé en argument**  ✓
   - B) Convertit une chaîne ISO en objet DateTime
   - C) Retourne la date courante dans le format donné
   - D) Compare deux dates et retourne la plus récente
   - **Expl :** `{{ article.createdAt|date('d/m/Y à H:i') }}` formate la date. Fonctionne avec les objets `DateTime`, `DateTimeImmutable` et les timestamps Unix. Le format suit la convention PHP `date()`.

6. **Q :** Comment définir un bloc remplaçable dans un template parent Twig ?
   - A) `{# block content #}...{# endblock #}`
   - B) `{{ block('content') }}`
   - **C) `{% block content %}...{% endblock %}`** ✓
   - D) `{% section content %}...{% endsection %}`
   - **Expl :** Les blocs sont les "trous" du layout que les vues enfants remplissent. `{% endblock content %}` (avec le nom) améliore la lisibilité pour les grands templates.

7. **Q :** Comment inclure le rendu d'un autre controller Symfony dans un template Twig ?
   - A) `{% include controller('App\\ArticleController::sidebar') %}`
   - B) `{{ controller('App\\ArticleController::sidebar') }}`
   - C) `{% render 'App\\ArticleController::sidebar' %}`
   - **D) `{{ render(controller('App\\ArticleController::sidebar')) }}`** ✓
   - **Expl :** `render()` fait une sous-requête interne et inclut le résultat. Utile pour les widgets indépendants (sidebar, widget récent). `render_esi()` pour ESI cache.

8. **Q :** Comment rendre des variables disponibles dans tous les templates Twig sans les passer à chaque `render()` ?
   - A) `$twig->setGlobal('key', $value)` dans le controller
   - **B) Configurer `twig.globals` dans `config/packages/twig.yaml` ou créer une extension Twig avec `getGlobals()`** ✓
   - C) Passer les variables via `$this->render('...', ['global' => $val])`
   - D) Utiliser `TwigGlobals::set('key', $val)` en static
   - **Expl :** `twig.globals: { site_name: 'Mon Blog' }` dans `twig.yaml` rend `site_name` accessible partout. Pour des données dynamiques (ex: user connecté) : `app.user` est déjà fourni par Symfony.

9. **Q :** Que fait `{% for item in items %}...{% else %}...{% endfor %}` dans Twig ?
   - **A) Itère sur `items` et affiche le bloc `else` si le tableau est vide** ✓
   - B) Filtre les items selon une condition dans le `else`
   - C) Exécute la boucle en parallèle
   - D) Pagine automatiquement les items
   - **Expl :** Le bloc `{% else %}` de Twig s'affiche quand l'itérable est vide — pas quand une condition est fausse comme dans d'autres langages. Équivalent de `@forelse/@empty` dans Blade.

10. **Q :** Comment créer une extension Twig avec un filtre personnalisé `|readingTime` ?
    - A) Créer une classe qui extends `TwigFilter`
    - B) Déclarer le filtre dans `config/packages/twig.yaml`
    - **C) Créer une classe implements `ExtensionInterface` (ou extends `AbstractExtension`) avec `getFilters()` retournant `[new TwigFilter('readingTime', [$this, 'calcReadingTime'])]`** ✓
    - D) Annoter la méthode avec `#[TwigFilter('readingTime')]`
    - **Expl :** Grâce à `autoconfigure: true`, toute classe implémentant `ExtensionInterface` est automatiquement taguée `twig.extension`. Pas besoin de la déclarer dans `services.yaml`.

---

### SF04 — Doctrine ORM (10 questions)

1. **Q :** Comment déclarer une entité Doctrine avec les attributs PHP 8 ?
   - A) `class Article extends DoctrineEntity { ... }`
   - B) `@Entity class Article { ... }`
   - C) `class Article implements MappedEntity { ... }`
   - **D) `#[ORM\Entity(repositoryClass: ArticleRepository::class)] class Article { ... }`** ✓
   - **Expl :** L'attribut `#[ORM\Entity]` marque la classe comme entité Doctrine. `repositoryClass` lie la classe repository. Chaque propriété est annotée : `#[ORM\Column(type: 'string', length: 255)]`.

2. **Q :** Quelle commande génère un fichier de migration à partir des changements d'entités ?
   - A) `bin/console doctrine:migrations:generate`
   - **B) `bin/console doctrine:migrations:diff`** ✓
   - C) `bin/console doctrine:schema:update --force`
   - D) `bin/console make:migration --compare`
   - **Expl :** `diff` compare le schéma de la base avec les entités et génère un fichier `migrations/Version*.php` avec les méthodes `up()` et `down()`. Toujours relire la migration générée avant de l'appliquer.

3. **Q :** Que fait `$entityManager->flush()` dans Doctrine ?
   - **A) Exécute toutes les opérations en attente (INSERT, UPDATE, DELETE) en une seule transaction vers la base** ✓
   - B) Vide le cache interne de Doctrine (Unit of Work)
   - C) Recharge toutes les entités depuis la base de données
   - D) Ferme la connexion à la base de données
   - **Expl :** Doctrine utilise le pattern "Unit of Work". `persist()` enregistre l'entité dans l'UoW. `flush()` synchronise l'état de l'UoW avec la base de données. Un seul `flush()` à la fin d'une opération est optimal.

4. **Q :** Comment déclarer une relation OneToMany entre `Article` et `Comment` dans l'entité `Article` ?
   - A) `#[ORM\Column(type: 'relation', targetEntity: Comment::class)]`
   - B) `#[ORM\ForeignKey(Comment::class)]`
   - **C) `#[ORM\OneToMany(targetEntity: Comment::class, mappedBy: 'article')] private Collection $comments;`** ✓
   - D) `#[ORM\Relation(type: 'oneToMany', entity: Comment::class)]`
   - **Expl :** `mappedBy` référence la propriété `article` dans l'entité `Comment` (côté qui possède la FK). Du côté `Comment` : `#[ORM\ManyToOne(inversedBy: 'comments')]`. Initialiser avec `$this->comments = new ArrayCollection()` dans le constructeur.

5. **Q :** Quelle méthode Doctrine retourne tous les enregistrements satisfaisant plusieurs critères ?
   - A) `$repo->findAll(['status' => 'published'])`
   - B) `$repo->filter(['status' => 'published'])`
   - C) `$repo->where(['status' => 'published'])->get()`
   - **D) `$repo->findBy(['status' => 'published'], ['createdAt' => 'DESC'], 10, 0)`** ✓  (answer at position 3)
   - **Expl :** `findBy(criteria, orderBy, limit, offset)` — 4 paramètres. `findOneBy(criteria)` pour un seul résultat. `findAll()` sans critères. Pour des requêtes complexes : QueryBuilder.

   Wait, that puts the correct answer at position 3. But my plan was:

   Actually for SF04, answers: [3, 1, 0, 2, 3, 1, 0, 2, 3, 1]
   
   Q5 answer at position 3 ✓ - OK

6. **Q :** Comment définir un callback Doctrine exécuté automatiquement avant la persistance d'une nouvelle entité ?
   - A) `#[ORM\BeforeSave]`
   - **B) `#[ORM\PrePersist]`** ✓  (position 1)
   - C) `#[ORM\OnCreate]`
   - D) `#[ORM\BeforeInsert]`
   - **Expl :** `#[ORM\PrePersist]` s'exécute avant un `INSERT`. `#[ORM\PreUpdate]` avant un `UPDATE`. `#[ORM\PostLoad]` après le chargement depuis la base. La classe doit être annotée `#[ORM\HasLifecycleCallbacks]`.

7. **Q :** Qu'est-ce que le DQL (Doctrine Query Language) ?
   - **A) Un langage de requêtes orienté objet qui opère sur des entités et propriétés PHP plutôt que sur des tables et colonnes SQL** ✓  (position 0)
   - B) Le langage SQL standard avec une syntaxe Doctrine spécifique
   - C) Un ORM exclusivement compatible avec MySQL
   - D) Un langage de définition de schéma de base de données
   - **Expl :** `SELECT a FROM App\Entity\Article a WHERE a.status = :s` — `a` est l'alias de l'entité PHP, pas de la table. DQL est traduit en SQL natif selon le driver. Préférer le QueryBuilder pour les requêtes dynamiques.

8. **Q :** Comment optimiser le chargement d'une relation pour éviter le problème N+1 dans un repository ?
   - A) `$repo->find($id, eager: ['comments'])`
   - B) `$repo->findWithEagerLoading($id, ['comments'])`
   - **C) `->leftJoin('a.comments', 'c')->addSelect('c')` dans le QueryBuilder** ✓  (position 2)
   - D) `Doctrine::setFetchMode('EAGER', 'comments')`
   - **Expl :** Sans cette optimisation, accéder à `$article->getComments()` dans une boucle génère 1 requête par article (N+1). Le `leftJoin + addSelect` charge tout en une seule requête SQL avec un JOIN.

9. **Q :** Quel est l'avantage des migrations Doctrine par rapport à `doctrine:schema:update --force` ?
   - A) Les migrations s'exécutent 10x plus vite
   - B) Les migrations supportent plus de types de colonnes
   - C) Les migrations permettent d'insérer des données fixtures
   - **D) Les migrations sont versionnées, réversibles (`down()`), et permettent de revoir/modifier les changements avant de les appliquer en production** ✓  (position 3)
   - **Expl :** `schema:update --force` modifie directement la base sans historique — dangereux en production. Les migrations permettent le rollback, le review en équipe via Git, et un déploiement contrôlé.

10. **Q :** Quelle méthode du repository Doctrine retourne tous les enregistrements satisfaisant plusieurs critères avec tri et limite ?
    - A) `$repo->select(['status' => 'published'])->orderBy('createdAt')->limit(10)`
    - **B) `$repo->findBy(['status' => 'published'], ['createdAt' => 'DESC'], 10, 0)`** ✓  (position 1)
    - C) `$repo->where(['status' => 'published'])->get(10)`
    - D) `$repo->query()->status('published')->latest()->take(10)`
    - **Expl :** `findBy(criteria, orderBy, limit, offset)` — 4 paramètres. `findOneBy(['slug' => $slug])` pour un seul résultat. Pour des requêtes complexes avec conditions dynamiques, utiliser le QueryBuilder.

---

### SF05 — Formulaires & Validation (10 questions)

1. **Q :** Comment créer et afficher un formulaire dans un controller Symfony ?
   - A) `$form = Form::create(ArticleType::class, $article)`
   - B) `$form = new ArticleType($article); $form->render()`
   - **C) `$form = $this->createForm(ArticleType::class, $article); return $this->render('...', ['form' => $form])`** ✓
   - D) `$form = FormBuilder::build(ArticleType::class); return $form->getResponse()`
   - **Expl :** `createForm()` est un raccourci d'`AbstractController`. On passe l'objet entité en 2ème argument : le formulaire sera pré-rempli et les données soumises y seront mappées après `handleRequest()`.

2. **Q :** Quelle contrainte Symfony valide qu'une valeur est une adresse email valide ?
   - **A) `#[Assert\Email]`** ✓
   - B) `#[Assert\ValidEmail]`
   - C) `#[Assert\Format('email')]`
   - D) `#[Assert\Type('email')]`
   - **Expl :** `#[Assert\Email(message: 'L\'email {{ value }} n\'est pas valide.')]` utilise `egulias/email-validator` pour une validation RFC complète. `mode: 'html5'` pour une validation plus souple.

3. **Q :** Comment vérifier qu'un formulaire soumis est valide dans un controller ?
   - A) `if ($form->isSubmitted() && $request->isMethod('POST') && $form->getErrors()->count() === 0)`
   - B) `if ($request->isPost() && $form->passes())`
   - C) `if ($form->submit() && $form->valid())`
   - **D) `if ($form->isSubmitted() && $form->isValid())`** ✓
   - **Expl :** `handleRequest($request)` doit être appelé en premier pour lier les données POST au formulaire. `isSubmitted()` vérifie qu'un submit a eu lieu, `isValid()` exécute les contraintes de validation.

4. **Q :** Quelle fonction Twig rend un champ de formulaire avec son label, son widget et ses erreurs en une seule ligne ?
   - A) `{{ form_field(form.email) }}`
   - **B) `{{ form_row(form.email) }}`** ✓
   - C) `{{ form_input(form.email) }}`
   - D) `{{ render_field(form.email) }}`
   - **Expl :** `form_row()` = `form_label()` + `form_widget()` + `form_errors()`. Pour personnaliser : `form_widget(form.email, {attr: {class: 'form-control'}})`. `form(form)` rend tout le formulaire.

5. **Q :** Comment Symfony protège-t-il automatiquement les formulaires contre les attaques CSRF ?
   - A) Il n'y a pas de protection CSRF native dans Symfony Forms
   - B) Il faut ajouter `#[IsCSRFProtected]` sur chaque FormType
   - **C) La protection CSRF est activée par défaut sur tous les formulaires via l'option `csrf_protection: true`** ✓
   - D) Il faut appeler `$this->validateCsrfToken($request, 'form_intention')` manuellement
   - **Expl :** Symfony ajoute automatiquement un champ caché `_token`. Si le token est manquant ou invalide, le formulaire est rejeté. On peut désactiver avec `'csrf_protection' => false` dans `configureOptions()`.

6. **Q :** Comment ajouter un champ de sélection d'entités (liste de catégories depuis la base) dans un FormType ?
   - **A) `->add('category', EntityType::class, ['class' => Category::class, 'choice_label' => 'name'])`** ✓
   - B) `->add('category', RelationType::class, ['entity' => Category::class])`
   - C) `->add('category', SelectType::class, ['from' => Category::class])`
   - D) `->add('category_id', IntegerType::class, ['map_to' => Category::class])`
   - **Expl :** `EntityType` fait une requête en base pour charger les options. `query_builder` permet de filtrer. `multiple: true` pour un champ multiple. `expanded: true` transforme le select en radio/checkboxes.

7. **Q :** Quelle contrainte Symfony valide qu'une valeur n'est pas vide (ni null, ni chaîne vide) ?
   - A) `#[Assert\Required]`
   - **B) `#[Assert\NotBlank]`** ✓
   - C) `#[Assert\NotEmpty]`
   - D) `#[Assert\Filled]`
   - **Expl :** `NotBlank` refuse `null`, `''`, `' '` (espaces). `NotNull` refuse seulement `null`. Pour les chiffres : `NotBlank` refuse aussi `0` si le contexte le détermine. `NotBlank(allowNull: true)` autorise `null` mais pas les chaînes vides.

8. **Q :** Comment valider des données sans formulaire (programmatiquement) en Symfony ?
   - A) `$errors = $entity->validate()`
   - B) `$errors = Validator::check($entity)`
   - C) `$errors = $this->validate($entity)`
   - **D) `$errors = $this->validator->validate($entity)` où `$this->validator` est un `ValidatorInterface` injecté** ✓
   - **Expl :** Le service `ValidatorInterface` s'injecte en autowiring. `$errors` est une `ConstraintViolationList`. `count($errors) > 0` indique des erreurs. On peut valider un groupe spécifique : `validate($entity, null, ['creation'])`.

9. **Q :** Comment créer un groupe de validation `publication` qui ne s'applique qu'à la publication d'un article ?
   - A) `#[Assert\NotBlank(on: 'publication')]`
   - B) `#[Assert\NotBlank]` avec `validate($article, ['Default'])`
   - **C) `#[Assert\NotBlank(groups: ['publication'])]` sur les propriétés + `validation_groups: ['Default', 'publication']` dans `configureOptions()`** ✓
   - D) Il faut créer deux FormTypes distincts
   - **Expl :** Les groupes permettent une validation contextuelle. `Default` est le groupe implicite. `validate($entity, null, ['Default', 'publication'])` exécute les contraintes des deux groupes.

10. **Q :** Que retourne `$this->createForm(ArticleType::class, $article)->createView()` ?
    - **A) Un objet `FormView` passé à Twig pour afficher le formulaire** ✓
    - B) Une chaîne HTML du formulaire rendu
    - C) Un tableau PHP des données du formulaire
    - D) Un objet `Response` avec le formulaire en body
    - **Expl :** `createView()` transforme le FormBuilder en `FormView` que Twig sait afficher. Depuis Symfony 4.1, on peut passer directement le formulaire (sans `createView()`) à `render()`.

---

### SF06 — Sécurité & Auth (10 questions)

1. **Q :** Quelle interface l'entité `User` doit-elle implémenter pour être reconnue par Symfony Security ?
   - A) `Symfony\Component\Security\AuthInterface`
   - **B) `Symfony\Component\Security\Core\User\UserInterface`** ✓
   - C) `Symfony\Component\Auth\UserContract`
   - D) `Symfony\Bundle\SecurityBundle\UserEntity`
   - **Expl :** `UserInterface` impose `getUserIdentifier()` (email ou username), `getRoles()`, `eraseCredentials()`. Pour l'auth par mot de passe : ajouter `PasswordAuthenticatedUserInterface` avec `getPassword()`.

2. **Q :** Comment lever une exception 403 si l'utilisateur n'a pas le rôle `ROLE_ADMIN` dans un controller ?
   - A) `if (!$user->hasRole('ROLE_ADMIN')) throw new AccessDeniedException()`
   - B) `$this->checkPermission('ROLE_ADMIN')`
   - C) `Auth::check('ROLE_ADMIN')`
   - **D) `$this->denyAccessUnlessGranted('ROLE_ADMIN')`** ✓
   - **Expl :** `denyAccessUnlessGranted()` lève une `AccessDeniedException` (→ 403). Alternativement : `#[IsGranted('ROLE_ADMIN')]` sur la méthode/classe. Dans Twig : `{% if is_granted('ROLE_ADMIN') %}`.

3. **Q :** Qu'est-ce qu'un Voter Symfony ?
   - **A) Une classe qui implémente la logique d'autorisation métier : peut-on effectuer cette action sur cette ressource avec cet utilisateur ?** ✓
   - B) Un middleware qui vérifie les tokens d'authentification
   - C) Un service qui gère les rôles et leurs hiérarchies
   - D) Un mécanisme de vote pour la mise en cache conditionnelle
   - **Expl :** `PostVoter::voteOnAttribute('EDIT', $post, $token)` : retourne `true` si l'utilisateur est le propriétaire ou `ROLE_ADMIN`. Plus flexible que les rôles simples pour les règles métier complexes.

4. **Q :** Comment sécuriser toutes les routes sous `/admin` dans `config/packages/security.yaml` ?
   - A) `access: [{path: '^/admin', role: 'ROLE_ADMIN'}]`
   - B) `firewall: {admin: {pattern: '^/admin', role: 'ROLE_ADMIN'}}`
   - **C) `access_control: [{path: '^/admin', roles: 'ROLE_ADMIN'}]`** ✓
   - D) `restrict: [{url: '/admin/*', require: 'ROLE_ADMIN'}]`
   - **Expl :** `access_control` définit des règles d'accès par pattern URL et rôles. Les règles sont évaluées dans l'ordre (première correspondance = décision). `IS_AUTHENTICATED_FULLY` pour exiger une auth non-"remember me".

5. **Q :** Quel attribut PHP permet de restreindre l'accès à une méthode de controller à `ROLE_ADMIN` ?
   - A) `#[Secured('ROLE_ADMIN')]`
   - **B) `#[IsGranted('ROLE_ADMIN')]`** ✓
   - C) `#[RequireRole('ROLE_ADMIN')]`
   - D) `#[Access('ROLE_ADMIN')]`
   - **Expl :** `#[IsGranted]` fonctionne aussi avec des Voters : `#[IsGranted('EDIT', subject: 'article')]` — `subject` référence un paramètre de la méthode. Renvoie 403 si l'accès est refusé.

6. **Q :** Comment définir une hiérarchie de rôles où `ROLE_ADMIN` hérite de `ROLE_EDITOR` et `ROLE_USER` ?
   - A) `class User { public function getInheritedRoles(): array { return ['ROLE_ADMIN' => ['ROLE_EDITOR', 'ROLE_USER']]; } }`
   - B) `access_control: [{role: ROLE_ADMIN, inherits: [ROLE_EDITOR, ROLE_USER]}]`
   - C) `ROLE_ADMIN: extends: [ROLE_EDITOR, ROLE_USER]` dans `security.yaml`
   - **D) `role_hierarchy: { ROLE_ADMIN: [ROLE_EDITOR, ROLE_USER], ROLE_EDITOR: [ROLE_USER] }` dans `security.yaml`** ✓
   - **Expl :** `role_hierarchy` évite de retourner manuellement tous les rôles dans `getRoles()`. Un `ROLE_ADMIN` a automatiquement `ROLE_EDITOR` et `ROLE_USER` sans les stocker en base.

7. **Q :** Quelle commande MakerBundle génère le système d'authentification complet avec formulaire de login ?
   - A) `bin/console make:login`
   - B) `bin/console generate:security --form-login`
   - **C) `bin/console make:auth`** ✓
   - D) `bin/console security:install --form`
   - **Expl :** `make:auth` génère le `LoginFormAuthenticator`, le controller `SecurityController`, le template `login.html.twig` et met à jour `security.yaml`. C'est le point de départ recommandé pour l'auth par formulaire.

8. **Q :** Comment récupérer l'utilisateur actuellement connecté dans un controller Symfony ?
   - **A) `$this->getUser()` (retourne `null` si non connecté)** ✓
   - B) `Auth::user()`
   - C) `$this->security->getCurrentUser()`
   - D) `$request->getUser()`
   - **Expl :** `getUser()` est un raccourci d'`AbstractController`. Le type de retour est `UserInterface|null`. En dehors d'un controller, injecter `Security $security` et appeler `$security->getUser()`.

9. **Q :** Qu'est-ce que le mécanisme "Remember Me" dans Symfony Security ?
   - A) Un système de cache qui mémorise les formulaires de login
   - **B) Un cookie de longue durée signé qui permet de reconnecter automatiquement l'utilisateur entre les sessions sans ressaisir son mot de passe** ✓
   - C) Un service qui journalise les tentatives de connexion
   - D) Une session persistante illimitée côté serveur
   - **Expl :** Configurer `remember_me:` dans le firewall. Le cookie contient une signature HMAC. `IS_AUTHENTICATED_REMEMBERED` vs `IS_AUTHENTICATED_FULLY` permet de re-demander le mot de passe pour les actions sensibles.

10. **Q :** Comment hasher un mot de passe avec le service approprié dans Symfony ?
    - A) `password_hash($password, PASSWORD_BCRYPT)`
    - B) `$user->encryptPassword($password)`
    - C) `$this->security->hashPassword($user, $password)`
    - **D) `$this->passwordHasher->hashPassword($user, $password)` via le service `UserPasswordHasherInterface`** ✓
    - **Expl :** `UserPasswordHasherInterface` utilise l'algorithme configuré dans `security.yaml` (`password_hashers: App\Entity\User: 'auto'`). `'auto'` choisit le meilleur algorithme disponible (bcrypt, argon2i, sodium).

---

### SF07 — API Platform & REST (10 questions)

1. **Q :** Comment exposer une entité Doctrine comme ressource API REST avec API Platform 3 ?
   - **A) Ajouter l'attribut `#[ApiResource]` sur la classe entité** ✓
   - B) Créer une classe qui extends `ApiResource`
   - C) Déclarer `#[RestEndpoint('/articles')]` sur le controller
   - D) Configurer dans `config/api_platform.yaml`
   - **Expl :** `#[ApiResource]` sur `Article` génère automatiquement les 5 opérations CRUD, la documentation Swagger sur `/api/docs`, la sérialisation JSON-LD/JSON et la validation Symfony.

2. **Q :** Quelle annotation Symfony Serializer contrôle les champs exposés selon le contexte (lecture/écriture) ?
   - A) `#[Expose('group_name')]`
   - B) `#[ApiField('group_name')]`
   - **C) `#[Groups(['article:read', 'article:write'])]`** ✓
   - D) `#[Serialize(groups: ['api'])]`
   - **Expl :** `normalizationContext: ['groups' => ['article:read']]` dans `#[ApiResource]` définit quels groupes sont utilisés en lecture. `denormalizationContext` pour l'écriture. Un champ sans `#[Groups]` est ignoré.

3. **Q :** Comment ajouter un filtre de recherche par titre (partiel) dans API Platform ?
   - A) `#[ApiFilter(Search::class, properties: ['title'])]`
   - **B) `#[ApiFilter(SearchFilter::class, properties: ['title' => 'partial'])]`** ✓
   - C) `#[Filter(type: 'search', field: 'title', strategy: 'partial')]`
   - D) Déclarer dans `config/api_platform/filters.yaml`
   - **Expl :** `'partial'` = LIKE %value%. `'exact'` = =. `'start'` = LIKE value%. `'end'` = LIKE %value. `'word_start'` = chaque mot commence par. L'URL devient `/api/articles?title=symfony`.

4. **Q :** Que génère automatiquement API Platform à l'URL `/api/docs` ?
   - A) La liste des entités exposées en JSON brut
   - B) Un dashboard d'administration des ressources
   - C) Une interface de gestion des migrations Doctrine
   - **D) La documentation Swagger/OpenAPI interactive permettant de tester l'API depuis le navigateur** ✓
   - **Expl :** API Platform génère la spec OpenAPI 3.0 et intègre Swagger UI. Chaque endpoint est documenté avec les schémas de requête/réponse. Accessible sans authentification (configurable).

5. **Q :** Comment créer une opération personnalisée dans API Platform 3 (ex: publier un article) ?
   - **A) Créer une classe `StateProcessor` implémentant `ProcessorInterface` et la référencer dans `#[ApiResource(operations: [new Post(processor: PublishProcessor::class)])]`** ✓
   - B) Ajouter une méthode `publish()` dans le repository
   - C) Créer un controller classique et l'associer via une route
   - D) Implémenter `CustomOperationInterface` sur l'entité
   - **Expl :** API Platform 3 remplace DataPersister/DataProvider par `StateProcessor` (écriture) et `StateProvider` (lecture). Le processor reçoit l'entité désérialisée et peut exécuter n'importe quelle logique métier.

6. **Q :** Comment configurer la pagination à 30 items par page sur une ressource API Platform ?
   - A) `#[ApiResource(itemsPerPage: 30)]`
   - B) `pagination_items_per_page: 30` dans `config/routes.yaml`
   - **C) `#[ApiResource(paginationItemsPerPage: 30)]`** ✓
   - D) `api_platform.pagination.items_per_page: 30` dans le fichier `.env`
   - **Expl :** `paginationEnabled: true` (défaut), `paginationItemsPerPage: 30`, `paginationMaximumItemsPerPage: 100`, `paginationClientItemsPerPage: true` (le client peut définir `?itemsPerPage=X`).

7. **Q :** Quel code HTTP API Platform retourne-t-il après une création réussie (POST) ?
   - A) 200 OK
   - **B) 201 Created** ✓
   - C) 202 Accepted
   - D) 204 No Content
   - **Expl :** Les codes HTTP REST sémantiques : `201` création, `200` lecture/mise à jour réussie, `204` suppression réussie (no content), `422` erreur de validation, `401` non authentifié, `403` non autorisé.

8. **Q :** Comment désactiver l'opération DELETE sur une ressource API Platform ?
   - A) `#[ApiResource(allowDelete: false)]`
   - B) Surcharger la méthode delete dans le repository
   - C) `#[ApiResource(deny: ['DELETE'])]`
   - **D) `#[ApiResource(operations: [new GetCollection(), new Get(), new Post(), new Put(), new Patch()])]` — ne pas inclure `Delete`** ✓
   - **Expl :** En listant explicitement les opérations désirées, on exclut celles non voulues. Sans l'attribut `operations`, toutes les opérations CRUD sont activées par défaut.

9. **Q :** Quel bundle populaire gère l'authentification JWT pour une API Symfony/API Platform ?
   - **A) `lexik/jwt-authentication-bundle`** ✓
   - B) `symfony/jwt-bundle`
   - C) `api-platform/jwt`
   - D) `nelmio/jwt-bundle`
   - **Expl :** LexikJWT génère/valide les tokens JWT, configure un firewall stateless, et expose `POST /api/login_check`. Les clés publique/privée sont générées avec `bin/console lexik:jwt:generate-keypair`.

10. **Q :** Comment exposer des champs différents selon l'opération (lecture vs écriture) dans API Platform ?
    - A) Créer un normalizer custom pour chaque opération
    - B) Utiliser des FormTypes différents pour GET et POST
    - **C) `#[ApiResource(normalizationContext: ['groups' => ['article:read']], denormalizationContext: ['groups' => ['article:write']])]` + `#[Groups]` sur chaque propriété** ✓
    - D) Configurer dans `config/serialization/App.Article.xml`
    - **Expl :** `normalizationContext` (sérialisation → JSON) pour la lecture. `denormalizationContext` (JSON → objet) pour l'écriture. Les propriétés en lecture seule (`id`, `createdAt`) n'ont que le groupe `:read`.

---

### SF08 — Services, Events & Déploiement (10 questions)

1. **Q :** Qu'est-ce que l'autowiring dans le container de services Symfony ?
   - A) Un système de hot-reload pour le développement
   - B) Un mécanisme de cache automatique des services fréquemment utilisés
   - C) Un système de routing basé sur les types de paramètres
   - **D) Le container injecte automatiquement les dépendances en se basant sur les type-hints PHP des constructeurs** ✓
   - **Expl :** `autowire: true` dans `services.yaml` (actif par défaut). Si un constructeur déclare `private LoggerInterface $logger`, Symfony injecte automatiquement le service correspondant au type. Plus besoin de `<argument type="service" id="..."/>`.

2. **Q :** Comment Symfony détecte-t-il automatiquement une extension Twig et la configure comme service ?
   - **A) Grâce à `autoconfigure: true` : toute classe implémentant `ExtensionInterface` reçoit automatiquement le tag `twig.extension`** ✓
   - B) En ajoutant `#[Tag('twig.extension')]` sur la classe
   - C) En déclarant `tags: [twig.extension]` dans `config/services.yaml`
   - D) En l'enregistrant dans `config/bundles.php`
   - **Expl :** `autoconfigure: true` (actif par défaut) inspecte les interfaces implémentées et ajoute les tags Symfony correspondants. C'est comme ça que les `EventSubscriberInterface`, `CommandInterface`, `VoterInterface` sont aussi auto-configurés.

3. **Q :** Comment dispatcher un événement Symfony depuis un service ?
   - A) `Event::dispatch(new ArticleCreated($article))`
   - B) `$eventDispatcher->emit(new ArticleCreated($article))`
   - **C) `$this->dispatcher->dispatch(new ArticleCreated($article))` (service `EventDispatcherInterface` injecté)** ✓
   - D) `$this->dispatchEvent(ArticleCreated::class, $article)`
   - **Expl :** `EventDispatcherInterface` s'injecte en autowiring. L'événement est n'importe quel objet PHP (POPO). Les subscribers/listeners qui écoutent ce type d'événement sont appelés synchronement.

4. **Q :** Qu'est-ce que Symfony Messenger ?
   - A) Un bundle de gestion des emails transactionnels
   - **B) Un composant de traitement de messages asynchrones : messages, handlers, transports (Redis, AMQP, Doctrine), retry automatique** ✓
   - C) Un système de notifications en temps réel (WebSocket)
   - D) Une bibliothèque de messagerie instantanée intégrée à Symfony
   - **Expl :** `dispatch(new SendEmailMessage($user))` → message mis en queue → `bin/console messenger:consume` → `SendEmailHandler::__invoke()` exécuté en background. Gère les retries, les délais et la dead-letter queue.

5. **Q :** Comment définir un handler Messenger pour traiter un message `SendEmailMessage` ?
   - A) `class SendEmailHandler extends MessageHandler { public function handle(SendEmailMessage $msg): void { ... } }`
   - B) `#[Handler(SendEmailMessage::class)] class SendEmailHandler { ... }`
   - C) Implémenter `MessageHandlerInterface` avec une méthode `handle()`
   - **D) `#[AsMessageHandler] class SendEmailHandler { public function __invoke(SendEmailMessage $message): void { ... } }`** ✓
   - **Expl :** `#[AsMessageHandler]` + `__invoke(MessageType $message)` — Symfony détecte le type du message via le type-hint. Un handler peut traiter plusieurs types de messages en ajoutant plusieurs méthodes `__invoke` ou en configurant `handles`.

6. **Q :** Quelle est la manière recommandée de créer un subscriber d'événement Symfony ?
   - **A) Implémenter `EventSubscriberInterface` et déclarer `getSubscribedEvents()` retournant un tableau `[EventClass::class => 'methodName']`** ✓
   - B) Extends `EventListener` avec une méthode `on(string $event)`
   - C) Annoter la méthode avec `#[EventListener(ArticleCreated::class)]` seulement
   - D) Déclarer les listeners dans `config/event_listeners.yaml`
   - **Expl :** `getSubscribedEvents()` retourne `[ArticleCreated::class => 'onArticleCreated', KernelEvents::REQUEST => ['onRequest', 10]]` (priorité optionnelle). Symfony auto-configure via `autoconfigure: true`.

7. **Q :** Comment utiliser le cache Symfony pour mémoriser le résultat d'un calcul coûteux pendant 1 heure ?
   - A) `Cache::remember('key', 3600, fn() => $this->compute())`
   - B) `$cache->set('key', $this->compute(), new \DateInterval('PT1H'))`
   - **C) `$value = $cache->get('key', function(ItemInterface $item) { $item->expiresAfter(3600); return $this->compute(); });`** ✓
   - D) `$this->cache->store('key', $this->compute(), ['ttl' => 3600])`
   - **Expl :** L'API PSR-6/PSR-16 de Symfony Cache : si la clé existe, retourne la valeur ; sinon exécute le callback, met en cache et retourne le résultat. `CacheInterface` ou `TagAwareCacheInterface` (avec tags pour l'invalidation groupée).

8. **Q :** Quel Dockerfile est recommandé pour déployer un projet Symfony en production ?
   - A) `FROM php:8.3` tout-en-un avec Nginx et PHP-FPM dans la même image
   - **B) Un Dockerfile multi-stage : stage 1 (composer:2) pour `composer install --no-dev`, stage 2 (php:8.3-fpm-alpine) pour copier `vendor/` et configurer OPcache** ✓
   - C) Utiliser l'image officielle `dunglas/symfony-docker` sans modification
   - D) Symfony ne supporte pas Docker nativement, utiliser un hébergeur classique
   - **Expl :** Multi-stage : le stage builder (`composer:2`) a tous les outils de build mais ne va pas en production. Le stage runner est minimal (Alpine = ~5MB base). `vendor/` copié avec `COPY --from=builder`. Image finale ~80MB.

9. **Q :** Que fait `bin/console cache:clear` en environnement de production ?
   - A) Supprime la base de données de cache (Redis, APCu)
   - B) Vide les sessions utilisateurs stockées
   - C) Réinitialise les migrations Doctrine
   - **D) Supprime le cache compilé Symfony (container, routing, Twig) et le recompile à chaud** ✓
   - **Expl :** Le cache Symfony compile le container DI, les routes et les templates Twig pour optimiser les performances. `cache:clear` vide et recompile. À exécuter après chaque déploiement. `--env=prod` pour l'environnement de production.

10. **Q :** Comment le profiler Symfony (toolbar de debug) est-il activé en développement ?
    - **A) Automatiquement quand `APP_ENV=dev` via la recipe Flex du bundle `symfony/profiler-pack`** ✓
    - B) En ajoutant `profiler: enabled: true` dans `config/packages/framework.yaml`
    - C) Via `bin/console profiler:enable --env=dev`
    - D) En installant `symfony/debug-bundle` et appelant `Debugger::enable()` dans `index.php`
    - **Expl :** `composer require --dev symfony/profiler-pack` installe la toolbar. Flex crée `config/packages/dev/web_profiler.yaml`. La toolbar apparaît automatiquement en `APP_ENV=dev`. Accessible aussi sur `/_profiler`.

---

### SFFINAL — QCM Final Symfony (10 questions)

1. **Q :** Quelle est la différence architecturale principale entre Symfony et Laravel ?
   - A) Symfony est un framework MVC complet, Laravel utilise le pattern MVVM
   - **B) Symfony est d'abord un ensemble de composants réutilisables indépendants ; Laravel est un framework "batteries included" qui en réutilise plusieurs** ✓
   - C) Laravel est plus performant grâce à son compilateur JIT intégré
   - D) Symfony ne supporte pas les API REST sans API Platform obligatoire
   - **Expl :** Les composants Symfony (`HttpFoundation`, `Routing`, `DI`, `Validator`…) sont utilisés par Laravel, Drupal, Magento, etc. Symfony = composants. Laravel = framework opinionated qui orchestre ces composants avec une DX optimisée.

2. **Q :** Comment Symfony gère-t-il l'injection de dépendances ?
   - A) Via des annotations `@inject` sur les propriétés de classe
   - B) En utilisant un Singleton Registry global (`Container::get('service')`)
   - C) Via `new ServiceClass()` appelé dans les controllers
   - **D) Via le Service Container avec autowiring : les type-hints PHP des constructeurs déterminent automatiquement les dépendances** ✓
   - **Expl :** Le container compile toutes les définitions en PHP optimisé (dans `var/cache/`). L'autowiring inspecte les type-hints pour résoudre les dépendances. C'est le cœur de Symfony — tout tourne autour du container.

3. **Q :** Que fait la commande `bin/console doctrine:migrations:migrate` ?
   - **A) Exécute toutes les migrations en attente dans l'ordre, en enregistrant chaque migration exécutée dans la table `doctrine_migration_versions`** ✓
   - B) Génère de nouvelles migrations depuis le schéma actuel
   - C) Annule (rollback) la dernière migration appliquée
   - D) Recrée toute la base de données depuis zéro
   - **Expl :** La table `doctrine_migration_versions` liste les migrations déjà appliquées. `migrate` ne joue que les nouvelles. `migrate --down` annule. `migrate first` retourne à l'état initial. Indispensable dans la CI/CD.

4. **Q :** Comment tester un controller Symfony en vérifiant la réponse HTTP avec PHPUnit ?
   - A) `$this->request('GET', '/articles')`
   - B) `$controller = new ArticleController(); $response = $controller->index(new Request());`
   - **C) `$client = static::createClient(); $client->request('GET', '/articles'); $this->assertResponseIsSuccessful();`** ✓
   - D) `$this->get('/articles')->assertStatus(200)`
   - **Expl :** `WebTestCase::createClient()` démarre le kernel Symfony en mémoire. `assertResponseIsSuccessful()` vérifie les codes 2xx. Autres assertions : `assertResponseStatusCodeSame(201)`, `assertJsonContains(['title' => '...'])`, `assertResponseHeaderSame('Content-Type', 'application/json')`.

5. **Q :** Pourquoi utiliser des groupes de sérialisation dans API Platform ?
   - A) Pour améliorer les performances de l'API grâce au cache de sérialisation
   - **B) Pour contrôler précisément quels champs sont exposés selon l'opération (lecture/écriture) et éviter la surexposition de données sensibles** ✓
   - C) Pour versionner automatiquement l'API (v1/v2)
   - D) Pour activer la pagination conditionnellement selon le contexte
   - **Expl :** Sans groupes, toutes les propriétés sont exposées — y compris les mots de passe hashés, les tokens, les données internes. `article:read` peut inclure `author.name` ; `article:write` accepte `title` et `content` mais pas `author`.

6. **Q :** Quel pattern architectural Doctrine encourage-t-il avec ses repositories ?
   - A) Active Record (l'entité contient la logique de persistance)
   - B) MVVM (Model-View-ViewModel)
   - C) Service Locator (recherche des services depuis un registre global)
   - **D) Repository Pattern : séparation entre l'entité (données + comportement métier) et le repository (requêtes de persistance)** ✓
   - **Expl :** Doctrine est un ORM Data Mapper — l'entité ne sait pas comment elle est persistée. Le repository centralise toutes les requêtes. Contrairement à Eloquent (Active Record) où `Article::where(...)->get()` est dans le model.

7. **Q :** Comment rendre des variables disponibles dans tous les templates Twig d'une application Symfony ?
   - **A) Créer une extension Twig avec `getGlobals()` retournant un tableau, ou configurer `twig.globals` dans `config/packages/twig.yaml`** ✓
   - B) Appeler `$twig->addGlobal('key', $value)` dans chaque controller
   - C) Passer systématiquement les variables dans chaque appel à `render()`
   - D) Déclarer les variables globales dans `config/services.yaml`
   - **Expl :** `twig.globals` est idéal pour des valeurs statiques (nom du site, version). Pour des données dynamiques calculées, une extension Twig avec `getGlobals()` est plus adaptée. `app.user`, `app.request`, `app.environment` sont fournis par défaut.

8. **Q :** Quelle est la meilleure approche pour une validation métier complexe (ex: vérifier l'unicité d'un slug en base) en Symfony ?
   - A) Écrire la validation directement dans le controller avant de persister
   - B) Utiliser des expressions régulières dans le FormType
   - **C) Créer une contrainte de validation personnalisée : une classe `Constraint` + une classe `ConstraintValidator`** ✓
   - D) Valider dans l'entité avec des méthodes `is*()` et les appeler manuellement
   - **Expl :** La contrainte custom s'utilise comme n'importe quelle autre : `#[UniqueSlug]`. Elle est testable unitairement. Symfony propose aussi `#[Assert\UniqueEntity]` intégré pour les cas d'unicité Doctrine simples.

9. **Q :** Qu'offre Symfony Messenger par rapport à un simple cron job pour le traitement asynchrone ?
   - A) Messenger est limité aux envois d'emails
   - **B) Messenger offre des queues persistantes, retry automatique configurable, workers dédiés, transports multiples (Redis, RabbitMQ, Doctrine), monitoring et dead-letter queues** ✓
   - C) Messenger ne supporte que les tâches synchrones (dispatch immédiat)
   - D) Les cron jobs sont recommandés en production car plus simples à monitorer
   - **Expl :** Un cron job ne gère pas les échecs, les retries ou la concurrence. Messenger peut avoir plusieurs workers parallèles, gérer les priorités entre queues, et relancer automatiquement les messages échoués avec délai exponentiel.

10. **Q :** Pourquoi utiliser `doctrine:migrations:diff` plutôt que `doctrine:schema:update --force` sur un projet en production ?
    - A) `diff` est significativement plus rapide à exécuter
    - B) `--force` ne fonctionne pas sur certains serveurs de production
    - C) `diff` supporte plus de types de colonnes Doctrine
    - **D) `diff` génère un fichier de migration versionné, réversible et auditable en équipe via Git — `--force` modifie la base sans historique ni possibilité de rollback** ✓
    - **Expl :** En équipe, les migrations dans Git permettent à chaque développeur d'appliquer les changements de schéma dans le bon ordre. En production, elles permettent le rollback et le suivi exact de l'état de la base. `--force` est acceptable uniquement en développement local.

---

## 11. Ordre de génération (13 étapes)

```
1.  formation-symfony/shared.css
2.  formation-symfony/shared.js
3.  formation-symfony/index.html
4.  formation-symfony/quiz/data.js
5.  formation-symfony/quiz/index.html
6.  formation-symfony/quiz/quiz.html
7.  Modules 01–08 : cours.html + exercices.php + solutions.php + mini-projet/index.html + solution/
    (générer par module, commencer par 01)
8.  formation-symfony/projet-final/index.html
9.  formation-symfony/projet-final/solution/ (app Symfony complète)
10. Mettre à jour index.html principal :
    - Trouver la carte Symfony (status: 'soon')
    - Changer en : path: 'formation-symfony/index.html', status: 'available'
```

---

## 12. Mise à jour index.html principal

Trouver la ligne contenant `'Symfony'` dans la section `formations` de `index.html` (racine du projet) et changer :
```js
// Avant
path: null, status: 'soon'

// Après
path: 'formation-symfony/index.html', status: 'available'
```

---

## 13. Notes importantes

- **Syntaxe PHP** : toujours `declare(strict_types=1)` en tête des fichiers PHP
- **PSR-12** : indentation 4 espaces, noms de classes PascalCase, méthodes camelCase
- **Attributs PHP 8** : `#[Route]`, `#[ORM\Entity]`, `#[Assert\NotBlank]`, `#[IsGranted]`, `#[ApiResource]`
- **Highlight.js** : utiliser `language-php`, `language-bash`, `language-yaml`, `language-twig`, `language-json`
- **var** dans quiz JS (pas `let/const`) pour compatibilité maximale
- **htmlEscape** : définir en tête de quiz.html (ne pas compter sur shared.js)
- **STORAGE_PREFIX** : `'symfony-quiz-result-'` (distinct des autres formations)
- **LocalStorage key** : `'formation-symfony-progress'`
- **Modules valides** : `['SF01','SF02','SF03','SF04','SF05','SF06','SF07','SF08','SFFINAL']`
- **Emojis modules** : 🏗️ SF01, 🛣️ SF02, 🎨 SF03, 🗄️ SF04, 📝 SF05, 🔐 SF06, ⚡ SF07, 🐳 SF08, 🏆 SFFINAL
- **shared.js** : copier le même pattern que formation-laravel/shared.js avec `window.htmlEscape` en premier
- **bin/console** : toujours utiliser `bin/console` (pas `php artisan`) pour Symfony
- **Docker** : Dockerfile Symfony = `php:8.3-fpm-alpine` + Nginx séparé + `composer install --no-dev --optimize-autoloader`
- **API Platform** : utiliser la version 3.x avec les StateProviders/StateProcessors (pas les anciens DataProviders)
- **Distribution des réponses QCM** :
  - SF01: [2, 0, 3, 1, 2, 0, 3, 2, 0, 3]
  - SF02: [1, 3, 0, 2, 1, 3, 0, 2, 1, 3]
  - SF03: [0, 2, 1, 3, 0, 2, 3, 1, 0, 2]
  - SF04: [3, 1, 0, 2, 3, 1, 0, 2, 3, 1]
  - SF05: [2, 0, 3, 1, 2, 0, 1, 3, 2, 0]
  - SF06: [1, 3, 0, 2, 1, 3, 2, 0, 1, 3]
  - SF07: [0, 2, 1, 3, 0, 2, 1, 3, 0, 2]
  - SF08: [3, 0, 2, 1, 3, 0, 2, 1, 3, 0]
  - SFFINAL: [1, 3, 0, 2, 1, 3, 0, 2, 1, 3]
- **Projet final** : Blog CMS avec API Platform — pas de mini-projet supplémentaire, le projet final EST la démonstration complète
```
