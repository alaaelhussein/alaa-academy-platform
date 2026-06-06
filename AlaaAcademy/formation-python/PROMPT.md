# PROMPT — Formation Python Backend

## Objectif
Générer une formation complète **Python Backend** dans `formation-python/`,
en suivant **exactement** la même architecture que `formation-mysql/` et `formation-php/`.

---

## Stack technique
- **Langage principal** : Python 3.12+
- **Frameworks couverts** : Flask 3, FastAPI 0.111, Django 5 + DRF
- **ORM** : SQLAlchemy 2.x (Core + ORM), Alembic (migrations)
- **Validation** : Pydantic v2
- **Auth** : JWT (python-jose / PyJWT)
- **BDD fil rouge** : SQLite (dev) → PostgreSQL (prod)
- **Couleur accent** : `#3776ab` (bleu Python officiel)
- **Couleur accent 2** : `#ffd43b` (jaune Python officiel)
- **Gradient héro** : `linear-gradient(135deg, #3776ab 0%, #4b8dc0 55%, #ffd43b 90%)`
- **CSS variable** : `--python: #3776ab` / `--python-yellow: #ffd43b`
- **Badge classes** : `.badge-python`, `.btn-python`, `.btn-python-yellow`
- **Dark glassmorphism** : même système CSS que formation-mysql (variables CSS partagées)
- **Highlight.js** : version 11.9.0, langages `language-python`, `language-bash`, `language-json`
- **Quiz variable** : `const QUIZ_DATA_PY = { PY01 ... PY08, PYFINAL }`
- **Quiz storage key** : `'python-quiz-result-'`
- **Modules valides** : `['PY01','PY02','PY03','PY04','PY05','PY06','PY07','PY08','PYFINAL']`

---

## Structure générée

```
formation-python/
├── PROMPT.md
├── shared.css                 ← Thème Python (#3776ab / #ffd43b)
├── shared.js                  ← Identique à formation-mysql/shared.js
├── index.html                 ← Page d'accueil 8 modules + stats + QCM
├── quiz/
│   ├── data.js                ← QUIZ_DATA_PY : 90 questions (8×10 + PYFINAL×10)
│   ├── index.html             ← Liste des QCM
│   └── quiz.html              ← Moteur de quiz
├── 01-bases-python/
│   ├── cours.html
│   ├── exercices.py
│   ├── solutions.py
│   └── mini-projet/
│       ├── index.html
│       └── solution.py
├── 02-flask-bases/
│   ├── cours.html
│   ├── exercices.py
│   ├── solutions.py
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── app.py
│           └── requirements.txt
├── 03-fastapi-bases/
│   ├── cours.html
│   ├── exercices.py
│   ├── solutions.py
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── main.py
│           ├── schemas.py
│           └── requirements.txt
├── 04-sqlalchemy/
│   ├── cours.html
│   ├── exercices.py
│   ├── solutions.py
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── models.py
│           ├── database.py
│           ├── crud.py
│           └── requirements.txt
├── 05-api-rest/
│   ├── cours.html
│   ├── exercices.py
│   ├── solutions.py
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── main.py
│           ├── auth.py
│           ├── models.py
│           ├── schemas.py
│           └── requirements.txt
├── 06-validation-securite/
│   ├── cours.html
│   ├── exercices.py
│   ├── solutions.py
│   └── mini-projet/
│       ├── index.html
│       └── solution.py
├── 07-django/
│   ├── cours.html
│   ├── exercices.py
│   ├── solutions.py
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── manage.py
│           ├── taskapi/
│           │   ├── models.py
│           │   ├── serializers.py
│           │   ├── views.py
│           │   └── urls.py
│           └── requirements.txt
├── 08-deploiement/
│   ├── cours.html
│   ├── exercices.py
│   ├── solutions.py
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── Dockerfile
│           ├── docker-compose.yml
│           └── .env.example
└── projet-final/
    ├── index.html
    └── solution/
        ├── README.md
        ├── requirements.txt
        ├── .env.example
        ├── alembic.ini
        ├── alembic/
        │   └── versions/
        ├── app/
        │   ├── main.py          ← FastAPI app factory
        │   ├── database.py      ← SQLAlchemy engine + session
        │   ├── models.py        ← Tous les modèles ORM
        │   ├── schemas.py       ← Tous les schémas Pydantic
        │   ├── auth.py          ← JWT helpers
        │   ├── dependencies.py  ← Injection de dépendances
        │   └── routers/
        │       ├── users.py
        │       ├── projects.py
        │       ├── tasks.py
        │       └── stats.py
        └── Dockerfile
```

---

## Modules

| #  | Dossier                   | Titre                              | Mini-projet                    | Niveau        |
|----|---------------------------|------------------------------------|--------------------------------|---------------|
| 01 | `01-bases-python/`        | Fondamentaux Python                | Script d'analyse de données    | Débutant      |
| 02 | `02-flask-bases/`         | Flask — Routes & Templates         | API Livres (CRUD JSON)         | Débutant      |
| 03 | `03-fastapi-bases/`       | FastAPI — Async & OpenAPI          | API Produits avec Pydantic     | Intermédiaire |
| 04 | `04-sqlalchemy/`          | SQLAlchemy ORM & Alembic           | Modèles + Relations + CRUD     | Intermédiaire |
| 05 | `05-api-rest/`            | API REST — Auth JWT & Middleware   | API sécurisée avec auth        | Intermédiaire |
| 06 | `06-validation-securite/` | Pydantic avancé & Sécurité         | Validation + Rate limiting     | Avancé        |
| 07 | `07-django/`              | Django & Django REST Framework     | API Blog avec DRF              | Avancé        |
| 08 | `08-deploiement/`         | Docker, Gunicorn & CI/CD           | Dockeriser l'API FastAPI       | Avancé        |

---

## Données de test (schéma fil rouge)

Le fil rouge de toute la formation est une **API de Gestion de Tâches (TaskAPI)** :

```python
# Tables principales réutilisées dans tous les modules
# users       — id, username, email, password_hash, role, is_active, created_at
# projects    — id, title, description, owner_id FK, status, created_at
# tasks       — id, title, description, project_id FK, assignee_id FK,
#               status, priority, due_date, created_at, updated_at
# tags        — id, name, color
# task_tags   — task_id FK, tag_id FK  (many-to-many)
# comments    — id, task_id FK, author_id FK, content, created_at

# Statuts projet  : 'active' | 'archived' | 'completed'
# Statuts tâche   : 'todo' | 'in_progress' | 'done' | 'cancelled'
# Priorités       : 'low' | 'medium' | 'high' | 'critical'
# Rôles user      : 'user' | 'admin'
```

**Données de test à inclure dans chaque solution :**
- 3 utilisateurs (admin + 2 users)
- 3 projets (1 active, 1 completed, 1 archived)
- 8 tâches réparties sur les projets avec statuts variés
- 4 tags (bug, feature, urgent, docs)
- 6 associations task_tags
- 4 commentaires

---

## Détail par module

---

### Module 01 — Fondamentaux Python

**`cours.html` — sections :**
1. **Types de données** — int/float/str/bool, None, type(), isinstance(), cast
   - Tableau : type Python → équivalent JS → remarque
2. **Collections** — list, tuple, dict, set ; compréhensions de liste ; unpacking
3. **Fonctions** — def, *args, **kwargs, valeurs par défaut, annotations de type, docstrings
4. **Modules & imports** — import, from x import y, `__main__`, venv, pip
5. **Gestion d'erreurs** — try/except/finally/raise, hiérarchie des exceptions
6. **POO Python** — class, __init__, @property, @staticmethod, @classmethod, héritage, dataclass
7. **Fichiers & JSON** — open(), with, json.load/dump, pathlib.Path
8. **Typage statique** — typing module, list[str], dict[str,int], Optional, Union, TypeAlias (Python 3.10+)

**`exercices.py` — 6 TODO :**
1. Créer une classe `Task` avec dataclass (id, title, status, priority)
2. Écrire une fonction `filter_tasks(tasks, status)` avec typage
3. Sérialiser une liste de tâches en JSON vers un fichier `tasks.json`
4. Désérialiser depuis `tasks.json` et afficher les tâches `in_progress`
5. Créer une exception `TaskNotFoundError(Exception)` et l'utiliser
6. Écrire un générateur `paginate(items, page, size)` qui yield les items paginés

**`mini-projet/solution.py` :** Script CLI de gestion de tâches (CRUD sur fichier JSON) avec argparse, validation manuelle des champs, affichage tableau dans le terminal.

---

### Module 02 — Flask : Routes & Templates

**`cours.html` — sections :**
1. **Installation & Hello World** — `pip install flask`, `Flask(__name__)`, `app.run(debug=True)`, `FLASK_ENV`
2. **Routes & méthodes HTTP** — `@app.route()`, `methods=['GET','POST']`, paramètres d'URL `<int:id>`, `<string:slug>`
3. **Request & Response** — `request.json`, `request.args`, `request.form`, `jsonify()`, codes de statut
4. **Blueprint** — découpage en sous-modules, `register_blueprint()`
5. **Gestion d'erreurs Flask** — `@app.errorhandler(404)`, `abort()`, réponses JSON uniformes
6. **Configuration** — `app.config`, `Config` class, variables d'environnement avec `python-dotenv`
7. **Context Flask** — `g`, `current_app`, `before_request`, `after_request`

**`exercices.py` :**
1. Créer une route `GET /health` qui retourne `{"status": "ok", "version": "1.0"}`
2. Implémenter un CRUD en mémoire pour des livres (dict global comme "base de données")
3. Ajouter une gestion d'erreur 404 JSON
4. Découper en Blueprint `livres_bp`
5. Charger la config depuis un fichier `.env`

**Mini-projet : API Livres (CRUD JSON en mémoire)**
- `GET /api/livres` — liste avec filtre `?genre=`
- `GET /api/livres/:id`
- `POST /api/livres` — body JSON `{titre, auteur, genre, annee}`
- `PUT /api/livres/:id`
- `DELETE /api/livres/:id`
- Stockage : liste Python en mémoire (pas de BDD)

---

### Module 03 — FastAPI : Async, Pydantic & OpenAPI

**`cours.html` — sections :**
1. **FastAPI vs Flask** — tableau comparatif (performance, doc auto, typing, async natif)
2. **Hello FastAPI** — `FastAPI()`, `@app.get()`, `uvicorn`, auto-reload, `http://localhost:8000/docs`
3. **Path & Query parameters** — typage automatique, validation, `Optional`, `Query(...)`, `Path(...)`
4. **Schémas Pydantic v2** — `BaseModel`, champs obligatoires/optionnels, `Field(...)`, validators, `model_config`
5. **Request Body** — `@app.post()`, body Pydantic, réponse typée, `response_model`
6. **Async / Await** — `async def`, `await`, quand utiliser async, `httpx` async
7. **Dépendances** — `Depends()`, injection, dépendances communes (auth, pagination)
8. **Gestion d'erreurs** — `HTTPException`, `RequestValidationError`, handler global

**`exercices.py` :**
1. Déclarer un `ProductSchema` Pydantic avec validators (prix > 0, nom min 3 chars)
2. Créer un endpoint `POST /produits` qui valide et retourne le produit créé
3. Endpoint paginé `GET /produits?page=1&limit=10`
4. Dépendance `get_pagination` réutilisable qui extrait `page` et `limit`
5. `HTTPException` 404 si produit non trouvé

**Mini-projet : API Produits avec Pydantic**
- CRUD complet sur liste en mémoire
- Schémas `ProductCreate`, `ProductUpdate`, `ProductResponse`
- Pagination avec `PaginatedResponse[T]` générique
- Docs OpenAPI accessibles sur `/docs`

---

### Module 04 — SQLAlchemy ORM & Alembic

**`cours.html` — sections :**
1. **ORM vs SQL brut** — avantages/inconvénients, quand choisir quoi
2. **Engine & Session** — `create_engine()`, `sessionmaker`, `get_db()` dependency, `DATABASE_URL`
3. **Modèles déclaratifs** — `DeclarativeBase`, colonnes, types, `relationship()`, `back_populates`
4. **Relations** — One-to-Many, Many-to-Many (table association), `lazy='select'` vs `joined`
5. **CRUD avec ORM** — `session.add()`, `session.commit()`, `session.query()`, `select()` (style 2.x)
6. **Filtres & jointures ORM** — `.filter()`, `.where()`, `.join()`, `.options(joinedload())`
7. **Migrations Alembic** — `alembic init`, `alembic revision --autogenerate`, `alembic upgrade head`
8. **Transactions** — `begin()`, `rollback()`, gestion des erreurs DB

**`exercices.py` :**
1. Déclarer les modèles `User`, `Project`, `Task` avec relations
2. Créer la DB et insérer des données de test
3. Requête : toutes les tâches d'un projet avec le nom de l'assigné (joinedload)
4. Requête : statistiques par projet (COUNT tâches, GROUP BY statut)
5. Migration Alembic : ajouter une colonne `estimated_hours` à Task

**Mini-projet : Modèles + Relations + CRUD**
- Tous les modèles du fil rouge créés
- `crud.py` avec fonctions `get_user`, `create_task`, `get_tasks_by_project`, `update_task_status`
- Données de test insérées via script

---

### Module 05 — API REST : Auth JWT & Middleware

**`cours.html` — sections :**
1. **Architecture REST** — stateless, resources, codes HTTP, versioning `/api/v1`
2. **JWT — théorie** — Header.Payload.Signature, claims standards, access/refresh tokens
3. **Auth JWT avec FastAPI** — `python-jose`, `create_access_token()`, `OAuth2PasswordBearer`
4. **Hachage mots de passe** — `passlib[bcrypt]`, `hash_password()`, `verify_password()`
5. **Dépendance `get_current_user`** — decode JWT, récupérer user en DB, gérer expiration
6. **Middleware** — `@app.middleware('http')`, logging des requêtes, temps de réponse
7. **CORS** — `CORSMiddleware`, origines autorisées, headers exposés
8. **Rate limiting** — `slowapi`, `@limiter.limit("10/minute")`, X-RateLimit headers

**`exercices.py` :**
1. Écrire `create_access_token(data, expires_delta)`
2. Écrire `get_current_user(token: str, db: Session)` qui lève 401 si invalide
3. Route `POST /auth/login` qui vérifie email/password et retourne un JWT
4. Route protégée `GET /me` accessible seulement avec token valide
5. Middleware qui log `METHOD /path → status code` dans la console

**Mini-projet : API sécurisée avec auth JWT**
- `POST /auth/register` — inscription
- `POST /auth/login` — connexion → JWT
- `GET /api/projects` — liste (authentifié)
- `POST /api/projects` — créer (authentifié)
- `DELETE /api/projects/:id` — supprimer (owner seulement)

---

### Module 06 — Validation Pydantic avancée & Sécurité

**`cours.html` — sections :**
1. **Validators Pydantic v2** — `@field_validator`, `@model_validator`, `mode='before'/'after'`
2. **Types personnalisés** — `Annotated`, `constr`, `conint`, `EmailStr`, `AnyHttpUrl`
3. **Sérialisation** — `model_dump()`, `model_dump_json()`, `exclude`, `include`, `by_alias`
4. **Schémas imbriqués & génériques** — `Generic[T]`, `PaginatedResponse[T]`, schémas héritables
5. **Sécurité OWASP** — injection SQL (SQLAlchemy paramétré), XSS (pas de HTML non sanitized), IDOR
6. **Variables d'environnement** — `pydantic-settings`, `BaseSettings`, `.env` et validation au démarrage
7. **Headers de sécurité** — `X-Content-Type-Options`, `X-Frame-Options`, middleware de sécurité
8. **Tests de sécurité** — `pytest`, `httpx.AsyncClient`, tester les routes protégées

**`exercices.py` :**
1. Créer `TaskCreateSchema` avec validator : due_date doit être dans le futur
2. Créer `PaginatedResponse[T]` générique utilisable avec n'importe quel modèle
3. `BaseSettings` avec `DATABASE_URL`, `SECRET_KEY`, `ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`
4. Tester avec pytest qu'un mot de passe trop court retourne 422
5. Middleware qui ajoute `X-Process-Time` header à chaque réponse

**Mini-projet : Validation + Rate limiting**
- Schémas complets avec tous les validators du fil rouge
- Rate limiting sur les routes d'auth (5 req/min)
- `BaseSettings` avec validation au démarrage
- 3 tests pytest couvrant la validation

---

### Module 07 — Django & Django REST Framework

**`cours.html` — sections :**
1. **Django vs FastAPI** — tableau comparatif (batteries included vs lightweight, ORM intégré, admin)
2. **Projet Django** — `django-admin startproject`, `startapp`, `settings.py`, `urls.py`, structure
3. **Modèles Django** — `models.Model`, champs, `Meta`, migrations `makemigrations/migrate`
4. **Django Admin** — `admin.site.register()`, `ModelAdmin`, actions custom, list_display
5. **Django REST Framework** — `Serializer`, `ModelSerializer`, `ViewSet`, `Router`
6. **Authentification DRF** — `TokenAuthentication`, `IsAuthenticated`, `IsOwnerOrReadOnly`
7. **Filtres & pagination DRF** — `django-filter`, `PageNumberPagination`, `SearchFilter`
8. **Django ORM avancé** — `select_related`, `prefetch_related`, `annotate`, `aggregate`, `Q` objects

**`exercices.py` :**
1. Déclarer les modèles Task, Project pour Django (avec `__str__` et Meta)
2. Créer un `TaskSerializer` ModelSerializer avec nested `ProjectSerializer`
3. Créer un `TaskViewSet` avec filtre par statut et priorité
4. Ajouter une action custom `@action(detail=True, methods=['post'])` pour changer le statut
5. Écrire une query annotée : projets avec `nb_tasks=Count('tasks')` et `nb_done=Count(...)`

**Mini-projet : API Blog avec DRF**
- Modèles : `Post(title, content, author, status, tags)`, `Comment(post, author, content)`
- API complète avec `ModelViewSet`
- Authentification par token
- Pagination 10 items/page
- Filtre par statut et auteur

---

### Module 08 — Déploiement : Docker, Gunicorn & CI/CD

**`cours.html` — sections :**
1. **Variables d'environnement** — `.env`, `python-dotenv`, ne jamais committer les secrets, `.gitignore`
2. **ASGI vs WSGI** — uvicorn, gunicorn + uvicorn workers, workers = `2*CPU+1`
3. **Dockerfile Python** — multi-stage build, image `python:3.12-slim`, non-root user, COPY requirements first
4. **docker-compose** — service `app` + `db` (PostgreSQL), volumes, `depends_on`, `env_file`
5. **Health checks** — `GET /health` endpoint, Docker HEALTHCHECK, readiness vs liveness
6. **Logging structuré** — `logging`, format JSON, niveaux, rotation, ne pas logger les mots de passe
7. **CI/CD GitHub Actions** — workflow `test → build → push`, `pytest` dans CI, secrets GitHub
8. **Bonnes pratiques prod** — `DEBUG=False`, `ALLOWED_HOSTS`, HTTPS, limites de taille body

**`exercices.py` :**
1. Créer un `Dockerfile` optimisé pour FastAPI (multi-stage, slim, non-root)
2. Créer un `docker-compose.yml` avec app + postgres + healthcheck
3. Écrire le workflow GitHub Actions `.github/workflows/ci.yml`
4. Configurer le logging JSON avec le module `logging`
5. Endpoint `GET /health` qui vérifie la connexion DB

**Mini-projet : Dockeriser l'API FastAPI**
- `Dockerfile` + `docker-compose.yml` complets
- PostgreSQL comme BDD (non SQLite)
- Variables d'environnement via `.env.example`
- `docker compose up` → API disponible sur `:8000`

---

## Quiz — Contenu par module (10 questions chacun)

### PY01 — Fondamentaux Python
1. Type de `[]` en Python → `list`
2. Différence `tuple` vs `list` → immutabilité
3. Valeur de `bool(0)`, `bool("")`, `bool([])` → False tous les trois
4. `*args` vs `**kwargs` → positionnels vs nommés
5. Annotation de type `list[str]` depuis Python → 3.9
6. `@dataclass` — ce qu'il génère → `__init__`, `__repr__`, `__eq__`
7. `with open(f) as file` — garantie → `file.close()` même si exception
8. `isinstance(x, (int, float))` retourne → True si x est l'un des deux
9. Compréhension `[x**2 for x in range(5)]` → `[0,1,4,9,16]`
10. `json.dumps` vs `json.dump` → string vs fichier

### PY02 — Flask
1. Décorateur Flask pour une route → `@app.route()`
2. Lire le body JSON d'une requête → `request.json` ou `request.get_json()`
3. Retourner du JSON depuis une vue Flask → `jsonify()`
4. Code HTTP d'une ressource créée → 201
5. Blueprint sert à → découper l'app en modules
6. `before_request` sert à → exécuter du code avant chaque requête
7. Variable de config Flask lue depuis `.env` → `os.getenv()` ou `python-dotenv`
8. Route avec paramètre entier `/user/<int:id>` — type reçu → `int`
9. `abort(404)` → lève une exception HTTP 404
10. `app.run(debug=True)` — risque en prod → rechargement auto + traceback exposé

### PY03 — FastAPI
1. Démarrer FastAPI avec → `uvicorn main:app --reload`
2. Documentation OpenAPI auto accessible sur → `/docs`
3. `Query(ge=1, le=100)` valide → `1 ≤ valeur ≤ 100`
4. `response_model=` sert à → filtrer les champs retournés
5. `Depends()` permet → l'injection de dépendances
6. `async def` dans FastAPI — quand obligatoire → opérations I/O non bloquantes
7. `HTTPException(status_code=404)` retourne → JSON `{"detail":"..."}`
8. `BaseModel` vient de → Pydantic
9. `Path(min_length=1)` valide → chaîne non vide dans le chemin
10. `@app.on_event("startup")` sert à → initialiser des ressources au démarrage

### PY04 — SQLAlchemy
1. `sessionmaker(bind=engine)` crée → une factory de sessions
2. `relationship("Task", back_populates="project")` — ce qui est nécessaire côté Task → `back_populates="project"`
3. Requête SQLAlchemy 2.x pour tous les users → `session.execute(select(User)).scalars().all()`
4. `joinedload` vs `lazyload` → eager (JOIN) vs lazy (requête séparée)
5. Commande Alembic pour créer une migration → `alembic revision --autogenerate -m "msg"`
6. `session.commit()` après `session.add(obj)` → persiste en DB
7. Many-to-many en SQLAlchemy → table d'association + `secondary=`
8. `backref` vs `back_populates` → backref implicite vs explicite (recommandé: back_populates)
9. `cascade="all, delete-orphan"` → supprime les enfants si parent supprimé
10. `alembic upgrade head` → applique toutes les migrations en attente

### PY05 — API REST & Auth JWT
1. JWT = JSON Web Token — structure → Header.Payload.Signature
2. `OAuth2PasswordBearer(tokenUrl="token")` sert à → définir le schéma d'auth dans OpenAPI
3. `passlib[bcrypt]` sert à → hasher les mots de passe
4. `verify_password(plain, hashed)` retourne → True si correspondance
5. Middleware CORS sert à → autoriser les requêtes cross-origin
6. Status code pour token invalide → 401 Unauthorized
7. `python-jose` sert à → encoder/décoder des JWT
8. Claim JWT `exp` → date d'expiration (timestamp UNIX)
9. `Bearer` token — où le passer → Header `Authorization: Bearer <token>`
10. Rate limiting 10/min signifie → max 10 requêtes par minute par IP

### PY06 — Validation & Sécurité
1. `@field_validator("prix", mode="before")` → s'exécute avant la conversion de type
2. `EmailStr` vient de → `pydantic[email]`
3. `model_dump(exclude={"password"})` → sérialise sans le champ password
4. `BaseSettings` de `pydantic-settings` → charge les vars depuis `.env` automatiquement
5. Injection SQL évitée avec SQLAlchemy car → requêtes paramétrées automatiques
6. IDOR (Insecure Direct Object Reference) — protection → vérifier que l'user possède la ressource
7. Header `X-Content-Type-Options: nosniff` → empêche le MIME sniffing
8. `constr(min_length=8)` valide → chaîne d'au moins 8 caractères
9. `@model_validator(mode="after")` — quand s'exécute-t-il → après validation de tous les champs
10. `pytest` + `httpx.AsyncClient` permet → tester les routes FastAPI sans démarrer un vrai serveur

### PY07 — Django
1. Démarrer un projet Django → `django-admin startproject monprojet`
2. `makemigrations` vs `migrate` → créer vs appliquer les migrations
3. `ModelSerializer` — ce qu'il génère automatiquement → champs depuis le modèle Django
4. `ViewSet` + `Router` → génère automatiquement les URLs CRUD
5. `select_related` vs `prefetch_related` → FK (JOIN) vs ManyToMany (2 requêtes)
6. `@action(detail=True)` dans un ViewSet → action custom sur une instance (ex: `/tasks/5/done/`)
7. `IsOwnerOrReadOnly` sert à → lecture publique, écriture owner seulement
8. `annotate(nb=Count("tasks"))` → ajoute `nb` à chaque objet du queryset
9. Django Admin → interface CRUD auto sur `/admin/`
10. `django-filter` sert à → filtrage déclaratif sur les QuerySets

### PY08 — Déploiement
1. `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app` — `-w 4` signifie → 4 workers process
2. Multi-stage Docker build — avantage → image finale plus légère (sans outils de build)
3. `CMD ["gunicorn", ...]` vs `ENTRYPOINT` → CMD remplaçable, ENTRYPOINT fixe
4. `depends_on: db` dans docker-compose — garantie → app démarre après db (pas que db est prête)
5. `.env` en production — bonne pratique → utiliser des secrets managers, jamais committer
6. `HEALTHCHECK` Docker → Docker teste périodiquement si le conteneur est sain
7. `DEBUG=False` en prod — importance → pas d'exposition des tracebacks
8. Workers recommandés pour Gunicorn → `2 * nombre_de_CPU + 1`
9. `python:3.12-slim` vs `python:3.12` → slim est plus légère (~50MB vs ~900MB)
10. GitHub Actions `on: push: branches: [main]` → CI lancée à chaque push sur main

### PYFINAL — Projet Final
1. Architecture FastAPI recommandée → routers séparés par ressource
2. `Depends(get_current_user)` dans un router → protège toutes les routes du router
3. Alembic `--autogenerate` compare → les modèles Python avec la DB réelle
4. Pool SQLAlchemy `pool_size=5` → max 5 connexions simultanées maintenues
5. `response_model=List[TaskResponse]` filtre → les champs non déclarés dans TaskResponse
6. CORS `allow_origins=["*"]` en prod → risque de sécurité (toutes origines autorisées)
7. `docker compose up --build` → rebuild l'image avant de démarrer
8. JWT refresh token — différence avec access token → durée de vie plus longue, usage limité
9. `cascade="all, delete-orphan"` sur `tasks` d'un `Project` → tasks supprimées si projet supprimé
10. Logging JSON en prod — avantage → parsable par ELK, Datadog, CloudWatch

---

## Projet Final — API TaskManager complète

### Description
Construire une **API REST complète** avec :
- FastAPI comme framework
- SQLAlchemy 2.x + Alembic pour la persistance
- Pydantic v2 pour la validation
- JWT pour l'authentification
- Docker pour le déploiement

### Endpoints requis

**Auth**
- `POST /api/v1/auth/register` — inscription (username, email, password)
- `POST /api/v1/auth/login` — connexion → `{access_token, token_type}`
- `GET /api/v1/auth/me` — profil utilisateur connecté

**Projects**
- `GET /api/v1/projects` — liste (authentifié, seulement ses projets)
- `POST /api/v1/projects` — créer
- `GET /api/v1/projects/:id` — détail avec stats (nb tâches par statut)
- `PUT /api/v1/projects/:id` — mettre à jour (owner)
- `DELETE /api/v1/projects/:id` — supprimer (owner, cascade tasks)

**Tasks**
- `GET /api/v1/projects/:id/tasks` — liste paginée avec filtres `?status=&priority=&assignee=`
- `POST /api/v1/projects/:id/tasks` — créer une tâche
- `GET /api/v1/tasks/:id` — détail avec commentaires et tags
- `PUT /api/v1/tasks/:id` — mettre à jour
- `PATCH /api/v1/tasks/:id/status` — changer le statut uniquement
- `DELETE /api/v1/tasks/:id` — supprimer

**Stats**
- `GET /api/v1/stats` — KPIs globaux (nb projets, tâches, taux de complétion)

### Critères de validation
- [ ] Toutes les routes authentifiées retournent 401 sans token
- [ ] `POST /auth/register` avec email déjà utilisé → 409
- [ ] Pagination `GET /tasks?page=2&limit=5` retourne `{data, total, page, pages}`
- [ ] Suppression d'un projet cascade sur ses tâches
- [ ] Alembic migrations fonctionnelles (`alembic upgrade head`)
- [ ] `docker compose up` → API disponible sur `:8000`
- [ ] `/docs` affiche la documentation OpenAPI complète
- [ ] Tests pytest : au moins 5 tests couvrant auth + CRUD

---

## Règles de génération

### Fichiers Python (cours, exercices, solutions)

- `exercices.py` : contient des `# TODO :` à la place du code
- `solutions.py` : contient le code complet avec commentaires `# Pourquoi : ...`
- Toujours inclure les imports nécessaires en tête de fichier
- Utiliser les annotations de type partout (Python 3.12+)
- Docstrings courtes pour les fonctions complexes (une ligne)

### cours.html

- Structure identique à formation-mysql : header sticky + sidebar 220px + main 820px
- Sections avec `<pre><code class="language-python">` + highlight.js
- Sidebar : sections du cours + mini-projet + QCM + Précédent/Suivant
- Accent couleur : `#3776ab` (bleu Python) sur les h2 des sections
- Blocs de code Python réels et exécutables (pas de pseudo-code)
- Chaque bloc de code précédé d'un commentaire `# ✅ Bon pattern` ou `# ❌ À éviter`

### index.html (accueil formation)

- Héro avec gradient Python (bleu → jaune)
- 8 cartes modules avec numéro, titre, description, badges tech
- Section QCM identique à formation-mysql
- LocalStorage progress key : `'formation-python-progress'`

### shared.css

Variables CSS à définir :
```css
--python: #3776ab;
--python-light: #4b8dc0;
--python-yellow: #ffd43b;
--glow-python: 0 0 20px rgba(55,118,171,0.4);
```
Classes : `.btn-python`, `.btn-python-yellow`, `.badge-python`, `.badge-python-yellow`
Gradient barre de progression : `linear-gradient(90deg, #3776ab, #ffd43b)`

### Sécurité & bonnes pratiques

- Toujours utiliser des requêtes paramétrées SQLAlchemy (jamais de f-string SQL)
- Toujours hasher les mots de passe avec bcrypt (jamais en clair)
- Toujours valider les données entrantes avec Pydantic
- Montrer le pattern `try/except/rollback` pour les transactions
- Indiquer clairement les dépendances : `pip install package==version`

---

## Ordre de génération suggéré

```
1. shared.css + shared.js
2. index.html (page d'accueil)
3. quiz/data.js + quiz/index.html + quiz/quiz.html
4. 01-bases-python/cours.html + exercices.py + solutions.py + mini-projet/
5. 02-flask-bases/cours.html + exercices.py + solutions.py + mini-projet/
6. 03-fastapi-bases/cours.html + exercices.py + solutions.py + mini-projet/
7. 04-sqlalchemy/cours.html + exercices.py + solutions.py + mini-projet/
8. 05-api-rest/cours.html + exercices.py + solutions.py + mini-projet/
9. 06-validation-securite/cours.html + exercices.py + solutions.py + mini-projet/
10. 07-django/cours.html + exercices.py + solutions.py + mini-projet/
11. 08-deploiement/cours.html + exercices.py + solutions.py + mini-projet/
12. projet-final/index.html + solution/ (app complète)
13. Mettre à jour index.html principal (carte Python → available)
```

---

## Mise à jour index.html principal

Carte Python dans `data.js` ou le tableau JS de l'index principal :

```js
// AVANT
{ title: 'Python Backend', path: null, status: 'soon', modules: 0 }

// APRÈS
{
  title: 'Python Backend',
  subtitle: 'Flask · FastAPI · Django',
  path: 'formation-python/index.html',
  status: 'available',
  modules: 8,
  hours: 12,
  qcm: 90,
  color: '#3776ab',
  icon: '🐍',
}
```
