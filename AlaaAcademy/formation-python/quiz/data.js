/* ══════════════════════════════════════════════════
   Formation Python Backend — Données Quiz
   QUIZ_DATA_PY : 90 questions (PY01–PY08 + PYFINAL)
   Format : { q, choices: [A,B,C,D], answer: 0|1|2|3, expl }
   ══════════════════════════════════════════════════ */

var QUIZ_DATA_PY = {

  PY01: {
    id: "PY01",
    emoji: "🐍",
    titre: "Bases Python",
    module: "01-bases-python",
    couleur: "#3776ab",
    questions: [
      {
        q: "Quel type Python représente une séquence immuable d'éléments ?",
        choices: ["list", "tuple", "set", "dict"],
        answer: 1,
        expl: "Le tuple est immuable : une fois créé, on ne peut pas modifier ses éléments. La list est mutable, set non ordonné, dict clé-valeur."
      },
      {
        q: "Que retourne bool([]) en Python ?",
        choices: ["True", "False", "None", "TypeError"],
        answer: 1,
        expl: "En Python, les conteneurs vides ([], {}, (), '') sont évalués à False. C'est le concept de 'falsy values'."
      },
      {
        q: "Quelle annotation de type indique une valeur optionnelle en Python 3.10+ ?",
        choices: ["Optional[str]", "str | None", "Nullable[str]", "Maybe[str]"],
        answer: 1,
        expl: "Depuis Python 3.10, on peut écrire str | None au lieu de Optional[str]. Les deux sont valides, mais la syntaxe | est plus moderne."
      },
      {
        q: "Que signifie **kwargs dans une définition de fonction ?",
        choices: [
          "Arguments positionnels en tuple",
          "Arguments nommés en dictionnaire",
          "Pointeur vers la fonction parente",
          "Décompression d'un dictionnaire"
        ],
        answer: 1,
        expl: "**kwargs capture tous les arguments nommés non définis dans un dictionnaire. *args capture les positionnels dans un tuple."
      },
      {
        q: "Quel décorateur Python génère automatiquement __init__, __repr__ et __eq__ ?",
        choices: ["@classmethod", "@staticmethod", "@dataclass", "@property"],
        answer: 2,
        expl: "@dataclass (module dataclasses) génère ces méthodes spéciales automatiquement en lisant les annotations de type de la classe."
      },
      {
        q: "Quelle instruction garantit la fermeture d'un fichier même en cas d'exception ?",
        choices: ["try/finally", "with open(...) as f", "close() explicite", "using open(...)"],
        answer: 1,
        expl: "Le context manager 'with open(fichier) as f' appelle automatiquement f.close() à la sortie du bloc, même si une exception se produit."
      },
      {
        q: "Quelle est la valeur de [x**2 for x in range(4)] ?",
        choices: ["[1, 4, 9, 16]", "[0, 1, 4, 9]", "[0, 2, 4, 6]", "[1, 2, 3, 4]"],
        answer: 1,
        expl: "range(4) produit 0, 1, 2, 3. Les carrés sont 0, 1, 4, 9. La compréhension de liste crée [0, 1, 4, 9]."
      },
      {
        q: "Quelle est la différence entre json.dump et json.dumps ?",
        choices: [
          "dump est plus rapide",
          "dump écrit dans un fichier, dumps retourne une chaîne",
          "dumps supporte les types custom",
          "Aucune différence"
        ],
        answer: 1,
        expl: "json.dump(obj, fichier) sérialise vers un fichier ouvert. json.dumps(obj) retourne une chaîne JSON. Le 's' = 'string'."
      },
      {
        q: "Comment importer uniquement la classe Path du module pathlib ?",
        choices: ["import pathlib.Path", "from pathlib import Path", "include pathlib.Path", "use pathlib::Path"],
        answer: 1,
        expl: "La syntaxe 'from module import NomClasse' importe sélectivement. 'import pathlib' importerait tout le module."
      },
      {
        q: "Que se passe-t-il si on lève raise ValueError('msg') sans try/except ?",
        choices: [
          "Le programme continue",
          "Le programme s'arrête avec un traceback",
          "L'erreur est silencieuse",
          "None est retourné"
        ],
        answer: 1,
        expl: "Une exception non catchée remonte la pile d'appels jusqu'au sommet et arrête le programme avec un message de traceback."
      }
    ]
  },

  PY02: {
    id: "PY02",
    emoji: "🌶",
    titre: "Flask — Routes & API",
    module: "02-flask-bases",
    couleur: "#a8c5da",
    questions: [
      {
        q: "Quel décorateur Flask définit une route ?",
        choices: ["@app.get()", "@app.route()", "@app.url()", "@app.path()"],
        answer: 1,
        expl: "@app.route('/chemin') est le décorateur principal de Flask. Depuis Flask 2.0, @app.get(), @app.post() etc. sont aussi disponibles."
      },
      {
        q: "Comment lire le body JSON d'une requête POST en Flask ?",
        choices: ["request.body", "request.json", "request.data.json()", "request.get_data()"],
        answer: 1,
        expl: "request.json (ou request.get_json()) parse automatiquement le body JSON. request.data retourne les bytes bruts."
      },
      {
        q: "Quelle fonction Flask sérialise un dict en réponse JSON ?",
        choices: ["json.dumps()", "jsonify()", "Response()", "serialize()"],
        answer: 1,
        expl: "jsonify() crée une Response avec Content-Type application/json et encode le dict. Elle gère aussi les dates et types spéciaux."
      },
      {
        q: "Quel code HTTP indique la création réussie d'une ressource ?",
        choices: ["200 OK", "201 Created", "204 No Content", "202 Accepted"],
        answer: 1,
        expl: "201 Created est la réponse standard pour une création réussie via POST. 200 est pour une mise à jour, 204 pour une suppression sans body."
      },
      {
        q: "À quoi sert un Blueprint Flask ?",
        choices: [
          "Accélérer les requêtes",
          "Découper l'application en modules réutilisables",
          "Générer la documentation",
          "Gérer les migrations DB"
        ],
        answer: 1,
        expl: "Blueprint permet d'organiser une application Flask en sous-modules avec leurs propres routes, templates et filtres."
      },
      {
        q: "Que fait @app.before_request ?",
        choices: [
          "Exécute du code après chaque requête",
          "Exécute du code avant chaque requête",
          "Filtre les requêtes invalides",
          "Enregistre les logs"
        ],
        answer: 1,
        expl: "@app.before_request exécute la fonction décorée avant chaque requête. Utile pour l'authentification, le logging, la connexion DB."
      },
      {
        q: "Comment définir une route Flask avec un paramètre entier ?",
        choices: [
          "@app.route('/user/{int:id}')",
          "@app.route('/user/<int:id>')",
          "@app.route('/user/:id')",
          "@app.route('/user/[id]')"
        ],
        answer: 1,
        expl: "Flask utilise <type:nom> pour les paramètres d'URL. <int:id> convertit automatiquement en entier et retourne 404 si non entier."
      },
      {
        q: "Que fait abort(404) dans une vue Flask ?",
        choices: [
          "Retourne None",
          "Lève une exception HTTP 404",
          "Redirige vers la page d'accueil",
          "Log une erreur"
        ],
        answer: 1,
        expl: "abort() de Flask lève immédiatement une exception HTTPException avec le code spécifié. On peut la capturer avec @app.errorhandler."
      },
      {
        q: "Quel risque présente app.run(debug=True) en production ?",
        choices: [
          "Consomme plus de mémoire",
          "Expose les tracebacks et active le reloader",
          "Désactive le logging",
          "Bloque les connexions HTTPS"
        ],
        answer: 1,
        expl: "debug=True expose les tracebacks complets aux utilisateurs (fuite d'infos) et active le reloader automatique. Ne jamais activer en production."
      },
      {
        q: "Comment lire une variable d'environnement DATABASE_URL en Python ?",
        choices: ["env.get('DATABASE_URL')", "os.getenv('DATABASE_URL')", "sys.env['DATABASE_URL']", "config.DATABASE_URL"],
        answer: 1,
        expl: "os.getenv('NOM') retourne la valeur ou None. os.environ['NOM'] lève KeyError si absente. On peut aussi utiliser python-dotenv."
      }
    ]
  },

  PY03: {
    id: "PY03",
    emoji: "⚡",
    titre: "FastAPI — Async & OpenAPI",
    module: "03-fastapi-bases",
    couleur: "#10b981",
    questions: [
      {
        q: "Quelle commande démarre une application FastAPI avec rechargement automatique ?",
        choices: [
          "python main.py",
          "uvicorn main:app --reload",
          "flask run --debug",
          "fastapi run main.py"
        ],
        answer: 1,
        expl: "uvicorn est le serveur ASGI recommandé pour FastAPI. main:app désigne le fichier main.py et l'objet app. --reload surveille les changements."
      },
      {
        q: "Où FastAPI génère-t-il la documentation OpenAPI interactive ?",
        choices: ["/api", "/docs", "/swagger", "/openapi"],
        answer: 1,
        expl: "FastAPI génère /docs (Swagger UI) et /redoc (ReDoc) automatiquement. L'URL peut être changée dans le constructeur FastAPI()."
      },
      {
        q: "Que valide Query(ge=1, le=100) sur un paramètre ?",
        choices: [
          "Que la valeur soit un entier",
          "Que 1 <= valeur <= 100",
          "Que la valeur soit non nulle",
          "Que la valeur soit une chaîne"
        ],
        answer: 1,
        expl: "ge = greater or equal (>=), le = less or equal (<=). FastAPI retourne automatiquement 422 si la validation échoue."
      },
      {
        q: "À quoi sert response_model dans un décorateur FastAPI ?",
        choices: [
          "Valider le body entrant",
          "Filtrer et typer la réponse sortante",
          "Définir le Content-Type",
          "Activer la sérialisation JSON"
        ],
        answer: 1,
        expl: "response_model filtre les champs du modèle Pydantic retourné. Si la fonction retourne des champs en plus, ils sont exclus de la réponse."
      },
      {
        q: "Que permet Depends() dans FastAPI ?",
        choices: [
          "Importer des modules externes",
          "Injecter des dépendances dans les routes",
          "Gérer les erreurs HTTP",
          "Définir des paramètres requis"
        ],
        answer: 1,
        expl: "Depends() est le système d'injection de dépendances de FastAPI. Il execute la fonction dépendance et injecte son résultat dans la route."
      },
      {
        q: "Quand faut-il utiliser async def plutôt que def dans FastAPI ?",
        choices: [
          "Toujours",
          "Pour les opérations I/O non bloquantes (DB, HTTP)",
          "Seulement pour les routes GET",
          "Quand la réponse est un JSON"
        ],
        answer: 1,
        expl: "async def est utile pour les opérations I/O (appels DB async, requêtes HTTP). Pour du code CPU-bound ou bibliothèques synchrones, def suffit."
      },
      {
        q: "Quel objet FastAPI lève une erreur HTTP avec un message JSON automatique ?",
        choices: ["raise ValueError()", "raise HTTPException(status_code=404)", "abort(404)", "raise HttpError(404)"],
        answer: 1,
        expl: "HTTPException de FastAPI retourne automatiquement {\"detail\": \"...\"} avec le bon code HTTP. abort() vient de Flask/Werkzeug."
      },
      {
        q: "De quel module vient BaseModel utilisé dans FastAPI ?",
        choices: ["fastapi", "pydantic", "typing", "dataclasses"],
        answer: 1,
        expl: "BaseModel est la classe de base de Pydantic. FastAPI l'utilise intensivement pour la validation automatique des données."
      },
      {
        q: "Que fait @app.on_event('startup') dans FastAPI ?",
        choices: [
          "Exécute une route au démarrage",
          "Initialise des ressources avant d'accepter des requêtes",
          "Configure le logging",
          "Définit le port d'écoute"
        ],
        answer: 1,
        expl: "@app.on_event('startup') permet d'initialiser des connexions DB, charger des modèles ML, etc. avant que l'API accepte des requêtes."
      },
      {
        q: "Comment déclarer un paramètre de chemin obligatoire dans FastAPI ?",
        choices: [
          "def route(id: int = None)",
          "def route(id: int) avec @app.get('/items/{id}')",
          "def route(id: Optional[int])",
          "def route(id: Path(...))"
        ],
        answer: 1,
        expl: "FastAPI lie automatiquement le paramètre de fonction au paramètre d'URL {id}. Le typage int valide que c'est un entier."
      }
    ]
  },

  PY04: {
    id: "PY04",
    emoji: "🗄️",
    titre: "SQLAlchemy & Alembic",
    module: "04-sqlalchemy",
    couleur: "#d2a8ff",
    questions: [
      {
        q: "Que crée sessionmaker(bind=engine) ?",
        choices: [
          "Une connexion directe à la DB",
          "Une factory de sessions réutilisable",
          "Un pool de connexions",
          "Une transaction automatique"
        ],
        answer: 1,
        expl: "sessionmaker retourne une classe. Chaque appel à cette classe crée une nouvelle Session. C'est le pattern factory pour les sessions SQLAlchemy."
      },
      {
        q: "Quelle requête SQLAlchemy 2.x retourne tous les utilisateurs ?",
        choices: [
          "User.query.all()",
          "session.execute(select(User)).scalars().all()",
          "session.query(User).fetchall()",
          "db.select('SELECT * FROM users')"
        ],
        answer: 1,
        expl: "SQLAlchemy 2.x recommande select(Model). .scalars() extrait les objets ORM. .all() retourne la liste. User.query est le style 1.x (déprécié)."
      },
      {
        q: "Quelle est la différence entre joinedload et lazyload ?",
        choices: [
          "joinedload est plus lent",
          "joinedload charge en une requête JOIN, lazyload charge à l'accès",
          "lazyload lève une exception",
          "Aucune différence"
        ],
        answer: 1,
        expl: "joinedload = eager loading avec JOIN SQL, tout en une requête. lazyload = requête séparée au premier accès à la relation. Préférer joinedload pour éviter le problème N+1."
      },
      {
        q: "Quelle commande Alembic crée une migration en détectant les changements ?",
        choices: [
          "alembic create migration",
          "alembic revision --autogenerate -m 'description'",
          "alembic migrate --auto",
          "alembic makemigrations"
        ],
        answer: 1,
        expl: "--autogenerate compare les modèles Python avec la DB et génère le script de migration. -m ajoute un message descriptif."
      },
      {
        q: "Que fait session.commit() après session.add(obj) ?",
        choices: [
          "Ajoute l'objet en mémoire seulement",
          "Persiste les changements dans la base de données",
          "Ferme la session",
          "Envoie un INSERT sans valider"
        ],
        answer: 1,
        expl: "session.add() place l'objet dans la session (état 'pending'). session.commit() envoie le SQL à la DB et confirme la transaction."
      },
      {
        q: "Comment définir une relation many-to-many en SQLAlchemy ?",
        choices: [
          "ForeignKey sur les deux tables",
          "Table d'association + secondary= dans relationship()",
          "ManyToMany() directement",
          "Two ForeignKey() dans le même modèle"
        ],
        answer: 1,
        expl: "Il faut une table d'association (souvent Table()) et la passer via secondary= dans relationship(). SQLAlchemy gère automatiquement les INSERT/DELETE."
      },
      {
        q: "Que fait cascade='all, delete-orphan' sur une relation ?",
        choices: [
          "Interdit la suppression si des enfants existent",
          "Supprime automatiquement les enfants si le parent est supprimé",
          "Copie les enfants vers un autre parent",
          "Archive les enfants supprimés"
        ],
        answer: 1,
        expl: "'all' propage toutes les opérations. 'delete-orphan' supprime les enfants qui n'ont plus de parent. Utile pour les relations owner/children."
      },
      {
        q: "Quelle commande Alembic applique toutes les migrations en attente ?",
        choices: [
          "alembic run all",
          "alembic upgrade head",
          "alembic apply --all",
          "alembic migrate up"
        ],
        answer: 1,
        expl: "alembic upgrade head applique toutes les migrations jusqu'à la plus récente. alembic downgrade -1 revient d'un cran."
      },
      {
        q: "Quelle est la différence entre backref et back_populates ?",
        choices: [
          "backref est plus récent",
          "backref crée la relation inverse implicitement, back_populates est explicite",
          "back_populates supporte les many-to-many",
          "Aucune différence"
        ],
        answer: 1,
        expl: "backref crée automatiquement l'attribut inverse. back_populates exige de définir la relation dans les deux modèles, mais c'est plus lisible et recommandé."
      },
      {
        q: "Dans quel format SQLAlchemy définit-il les modèles en style 2.x ?",
        choices: [
          "class User(Model):",
          "class User(DeclarativeBase):",
          "class User(Base):",
          "class User(db.Model):"
        ],
        answer: 1,
        expl: "SQLAlchemy 2.x introduit DeclarativeBase comme classe de base. On crée d'abord class Base(DeclarativeBase): pass, puis class User(Base):"
      }
    ]
  },

  PY05: {
    id: "PY05",
    emoji: "🔐",
    titre: "API REST & Auth JWT",
    module: "05-api-rest",
    couleur: "#f0c419",
    questions: [
      {
        q: "Quelle est la structure d'un token JWT ?",
        choices: [
          "Username.Password.Signature",
          "Header.Payload.Signature",
          "Type.Claims.Secret",
          "Algorithm.Data.Hash"
        ],
        answer: 1,
        expl: "JWT = Header (algo) + Payload (claims) + Signature, séparés par des points et encodés en Base64URL. Le payload est lisible mais non modifiable sans invalider la signature."
      },
      {
        q: "Que fait OAuth2PasswordBearer(tokenUrl='token') dans FastAPI ?",
        choices: [
          "Crée un endpoint /token automatiquement",
          "Définit le schéma d'extraction du token Bearer dans OpenAPI",
          "Hash les mots de passe",
          "Génère les JWT"
        ],
        answer: 1,
        expl: "OAuth2PasswordBearer est un extracteur : il lit le header Authorization: Bearer <token> et passe la valeur à la dépendance. Il documente le schéma dans OpenAPI."
      },
      {
        q: "Quelle bibliothèque Python est recommandée pour hasher les mots de passe ?",
        choices: ["hashlib", "passlib[bcrypt]", "cryptography", "hmac"],
        answer: 1,
        expl: "passlib avec le backend bcrypt est recommandé. bcrypt ajoute un sel automatique et est conçu pour être lent (résistance aux attaques brute-force)."
      },
      {
        q: "Quel code HTTP retourner si un token JWT est invalide ou expiré ?",
        choices: ["400 Bad Request", "401 Unauthorized", "403 Forbidden", "404 Not Found"],
        answer: 1,
        expl: "401 Unauthorized signifie que l'authentification a échoué ou n'a pas été fournie. 403 Forbidden signifie authentifié mais pas autorisé pour cette ressource."
      },
      {
        q: "Où doit-on envoyer le token Bearer dans une requête HTTP ?",
        choices: [
          "Dans le body JSON",
          "Dans le header Authorization",
          "Dans les paramètres URL",
          "Dans un cookie"
        ],
        answer: 1,
        expl: "Le standard Bearer token : 'Authorization: Bearer <token>'. Mettre le token dans l'URL est une mauvaise pratique car il apparaît dans les logs."
      },
      {
        q: "À quoi sert CORSMiddleware dans FastAPI ?",
        choices: [
          "Compresser les réponses",
          "Autoriser les requêtes depuis d'autres origines (cross-origin)",
          "Authentifier les requêtes",
          "Logger les accès"
        ],
        answer: 1,
        expl: "CORS (Cross-Origin Resource Sharing) est une politique de sécurité du navigateur. CORSMiddleware ajoute les headers nécessaires pour autoriser les appels depuis d'autres domaines."
      },
      {
        q: "Quel claim JWT indique la date d'expiration ?",
        choices: ["iat (issued at)", "exp (expiration)", "sub (subject)", "jti (JWT ID)"],
        answer: 1,
        expl: "exp contient un timestamp UNIX. JWT expiré = 401. iat = quand le token a été émis. sub = sujet (souvent l'user ID). nbf = not before."
      },
      {
        q: "Que fait verify_password(plain_password, hashed_password) avec passlib ?",
        choices: [
          "Hash le mot de passe plain",
          "Retourne True si les mots de passe correspondent",
          "Déchiffre le hash",
          "Génère un nouveau sel"
        ],
        answer: 1,
        expl: "verify_password compare le mot de passe en clair avec le hash en recalculant le hash avec le même sel. Elle retourne True ou False."
      },
      {
        q: "Qu'est-ce que le rate limiting ?",
        choices: [
          "Limiter la taille des réponses",
          "Limiter le nombre de requêtes par intervalle de temps",
          "Limiter les connexions DB simultanées",
          "Limiter la taille du body JSON"
        ],
        answer: 1,
        expl: "Rate limiting protège contre les attaques brute-force et les abus. Exemple : 10 requêtes/minute par IP. slowapi et fastapi-limiter l'implémentent facilement."
      },
      {
        q: "Dans FastAPI, comment protéger toutes les routes d'un router avec une dépendance ?",
        choices: [
          "Ajouter Depends() sur chaque route",
          "APIRouter(dependencies=[Depends(get_current_user)])",
          "Utiliser un middleware global",
          "Configurer dans settings.py"
        ],
        answer: 1,
        expl: "En passant dependencies= au constructeur APIRouter, toutes les routes du router héritent de cette dépendance sans devoir l'ajouter manuellement."
      }
    ]
  },

  PY06: {
    id: "PY06",
    emoji: "🛡️",
    titre: "Pydantic avancé & Sécurité",
    module: "06-validation-securite",
    couleur: "#f85149",
    questions: [
      {
        q: "Quand s'exécute @field_validator('prix', mode='before') ?",
        choices: [
          "Après la conversion de type",
          "Avant la conversion de type",
          "Après tous les validators",
          "Uniquement à la sérialisation"
        ],
        answer: 1,
        expl: "mode='before' = avant la conversion de type Pydantic. Utile pour transformer la valeur avant validation (ex: strip(), lowercase()). mode='after' est post-conversion."
      },
      {
        q: "Quel package faut-il installer pour utiliser EmailStr dans Pydantic ?",
        choices: ["pydantic-email", "pydantic[email]", "email-validator", "pydantic-extra"],
        answer: 1,
        expl: "pydantic[email] installe email-validator en dépendance. EmailStr valide le format email et normalise la casse."
      },
      {
        q: "Comment exclure un champ lors de la sérialisation avec Pydantic v2 ?",
        choices: [
          "model.to_dict(exclude=['password'])",
          "model.model_dump(exclude={'password'})",
          "model.json(hide=['password'])",
          "model.dict(remove=['password'])"
        ],
        answer: 1,
        expl: "model_dump() remplace dict() en Pydantic v2. exclude accepte un set ou dict. Utile pour ne pas exposer les mots de passe dans les réponses."
      },
      {
        q: "Que fait BaseSettings de pydantic-settings ?",
        choices: [
          "Configure la DB automatiquement",
          "Charge les variables d'environnement avec validation Pydantic",
          "Génère un fichier .env",
          "Définit les paramètres de l'API"
        ],
        answer: 1,
        expl: "BaseSettings lit les variables d'environnement (et .env via python-dotenv) et les valide comme des champs Pydantic. Erreur au démarrage si une var obligatoire manque."
      },
      {
        q: "Pourquoi SQLAlchemy protège-t-il automatiquement contre l'injection SQL ?",
        choices: [
          "Il échappe les guillemets",
          "Il utilise des requêtes paramétrées automatiquement",
          "Il chiffre les requêtes",
          "Il valide le SQL avec un parseur"
        ],
        answer: 1,
        expl: "SQLAlchemy n'interpole jamais les valeurs dans le SQL. Il utilise des placeholders (?) et passe les valeurs séparément au driver, ce qui empêche l'injection SQL."
      },
      {
        q: "Qu'est-ce qu'une vulnérabilité IDOR ?",
        choices: [
          "Injection SQL directe",
          "Accès à une ressource d'un autre utilisateur via son ID",
          "Déni de service par injection",
          "Interception de token JWT"
        ],
        answer: 1,
        expl: "IDOR = Insecure Direct Object Reference. Exemple : GET /tasks/42 alors que la tâche 42 appartient à un autre utilisateur. Toujours vérifier l'ownership."
      },
      {
        q: "À quoi sert le header X-Content-Type-Options: nosniff ?",
        choices: [
          "Empêcher le clickjacking",
          "Empêcher le navigateur de deviner le type MIME",
          "Bloquer les scripts inline",
          "Forcer HTTPS"
        ],
        answer: 1,
        expl: "Sans ce header, les navigateurs peuvent 'deviner' le type de contenu et exécuter du JS dans un fichier image. nosniff force à respecter le Content-Type déclaré."
      },
      {
        q: "Que valide constr(min_length=8) en Pydantic ?",
        choices: [
          "Que la chaîne contient 8 chiffres",
          "Que la chaîne a au moins 8 caractères",
          "Que la chaîne n'a que 8 caractères",
          "Que la chaîne est composée de chiffres"
        ],
        answer: 1,
        expl: "constr(min_length=8) crée un type annoté qui valide la longueur minimale. Équivalent à Annotated[str, StringConstraints(min_length=8)] en Pydantic v2."
      },
      {
        q: "Comment tester une route FastAPI sans démarrer un vrai serveur ?",
        choices: [
          "requests.get('http://localhost:8000/route')",
          "pytest + httpx.AsyncClient(app=app)",
          "unittest.TestCase avec Flask test client",
          "curl dans un subprocess"
        ],
        answer: 1,
        expl: "httpx.AsyncClient avec app= envoie des requêtes directement à l'application ASGI sans réseau. TestClient de Starlette/FastAPI fait pareil en synchrone."
      },
      {
        q: "Quand s'exécute @model_validator(mode='after') en Pydantic v2 ?",
        choices: [
          "Avant la validation des champs",
          "Après la validation et conversion de tous les champs",
          "Avant l'instanciation",
          "Uniquement sur les classes héritées"
        ],
        answer: 1,
        expl: "mode='after' reçoit l'instance déjà construite avec tous les champs validés. Utile pour les validations croisées (ex: date_fin > date_debut)."
      }
    ]
  },

  PY07: {
    id: "PY07",
    emoji: "🦄",
    titre: "Django & DRF",
    module: "07-django",
    couleur: "#44b56c",
    questions: [
      {
        q: "Quelle commande crée un nouveau projet Django ?",
        choices: [
          "django new monprojet",
          "django-admin startproject monprojet",
          "python -m django create monprojet",
          "pip install django monprojet"
        ],
        answer: 1,
        expl: "django-admin startproject crée la structure de base : manage.py, settings.py, urls.py, wsgi.py. startapp crée une application dans le projet."
      },
      {
        q: "Quelle est la différence entre makemigrations et migrate ?",
        choices: [
          "Aucune différence",
          "makemigrations génère les fichiers de migration, migrate les applique",
          "migrate génère les fichiers, makemigrations les applique",
          "makemigrations fonctionne sans DB"
        ],
        answer: 1,
        expl: "makemigrations compare les modèles Python avec l'état précédent et génère les scripts Python. migrate exécute ces scripts sur la base de données."
      },
      {
        q: "Que génère automatiquement ModelSerializer en DRF ?",
        choices: [
          "Les URLs de l'API",
          "Les champs correspondant aux champs du modèle Django",
          "Les migrations",
          "La documentation OpenAPI"
        ],
        answer: 1,
        expl: "ModelSerializer lit les champs du Meta.model et génère automatiquement les champs du serializer. On n'a qu'à spécifier fields = '__all__' ou une liste."
      },
      {
        q: "Que génère Router() avec un ViewSet enregistré ?",
        choices: [
          "Seulement la liste et le détail",
          "Toutes les URLs CRUD automatiquement",
          "La documentation",
          "Le middleware d'authentification"
        ],
        answer: 1,
        expl: "DefaultRouter génère : list (GET /), create (POST /), retrieve (GET /:id), update (PUT /:id), partial_update (PATCH /:id), destroy (DELETE /:id)."
      },
      {
        q: "Quelle méthode ORM Django charge les FK en une seule requête ?",
        choices: [
          "prefetch_related()",
          "select_related()",
          "joinedload()",
          "eager_load()"
        ],
        answer: 1,
        expl: "select_related() fait un JOIN SQL pour les FK et OneToOne. prefetch_related() fait une deuxième requête séparée pour les ManyToMany et reverse FK."
      },
      {
        q: "Que fait @action(detail=True, methods=['post']) dans un ViewSet DRF ?",
        choices: [
          "Crée une route GET sur la liste",
          "Crée une action custom sur une instance (ex: /tasks/5/done/)",
          "Remplace destroy()",
          "Ajoute une permission"
        ],
        answer: 1,
        expl: "detail=True ajoute l'action sur /:pk/nom_action/. detail=False l'ajoute sur la liste. Le nom de l'URL est le nom de la méthode Python."
      },
      {
        q: "Que signifie IsOwnerOrReadOnly comme permission DRF ?",
        choices: [
          "Seul l'admin peut lire",
          "Lecture publique, écriture réservée au propriétaire",
          "Seul le propriétaire peut lire et écrire",
          "Lecture et écriture publiques"
        ],
        answer: 1,
        expl: "IsOwnerOrReadOnly autorise GET/HEAD/OPTIONS pour tous (read-only), mais PATCH/PUT/DELETE seulement si request.user == objet.owner."
      },
      {
        q: "Comment ajouter nb_tasks à chaque projet dans un QuerySet Django ?",
        choices: [
          "Project.objects.filter(nb_tasks=Count('tasks'))",
          "Project.objects.annotate(nb_tasks=Count('tasks'))",
          "Project.objects.aggregate(nb_tasks=Count('tasks'))",
          "Project.objects.extra(nb_tasks='COUNT(tasks)')"
        ],
        answer: 1,
        expl: "annotate() ajoute un champ calculé à chaque objet du QuerySet. aggregate() retourne un dictionnaire global. Count('tasks') compte les relations."
      },
      {
        q: "Quelle URL Django active l'interface d'administration ?",
        choices: ["/api/admin/", "/admin/", "/django-admin/", "/backoffice/"],
        answer: 1,
        expl: "path('admin/', admin.site.urls) dans urls.py expose l'admin sur /admin/. C'est un CRUD complet auto-généré pour tous les modèles enregistrés."
      },
      {
        q: "Comment filtrer les tâches par statut avec django-filter en DRF ?",
        choices: [
          "filter_fields = ['status'] dans le ViewSet",
          "filterset_fields = ['status'] dans le ViewSet",
          "QuerySet.filter(status=request.GET['status'])",
          "search_fields = ['status']"
        ],
        answer: 1,
        expl: "filterset_fields (ou filter_fields selon la version) dans le ViewSet active le filtrage automatique. ?status=todo génère automatiquement .filter(status='todo')."
      }
    ]
  },

  PY08: {
    id: "PY08",
    emoji: "🐳",
    titre: "Docker & Déploiement",
    module: "08-deploiement",
    couleur: "#0db7ed",
    questions: [
      {
        q: "Que signifie -w 4 dans gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app ?",
        choices: [
          "4 threads par worker",
          "4 processus workers",
          "Timeout de 4 secondes",
          "4 requêtes simultanées"
        ],
        answer: 1,
        expl: "-w = nombre de processus workers. La règle courante est 2*CPU+1. Chaque worker gère des requêtes indépendamment pour paralléliser."
      },
      {
        q: "Quel est l'avantage du multi-stage build Docker ?",
        choices: [
          "Build plus rapide",
          "Image finale plus légère sans les outils de build",
          "Supporte plusieurs OS",
          "Permet plusieurs entrypoints"
        ],
        answer: 1,
        expl: "Multi-stage : stage 1 = builder (avec gcc, pip, etc.), stage 2 = runner (copie seulement les binaires compilés). L'image finale ne contient pas les outils de build."
      },
      {
        q: "Quelle est la différence entre CMD et ENTRYPOINT dans un Dockerfile ?",
        choices: [
          "CMD exécute en root, ENTRYPOINT en user",
          "CMD est remplaçable au runtime, ENTRYPOINT est fixe",
          "ENTRYPOINT est déprécié",
          "CMD ne supporte pas les variables"
        ],
        answer: 1,
        expl: "ENTRYPOINT définit l'exécutable principal. CMD fournit les arguments par défaut. docker run image autre_commande remplace CMD mais pas ENTRYPOINT."
      },
      {
        q: "Que garantit depends_on: db dans docker-compose ?",
        choices: [
          "Que la DB est prête à recevoir des connexions",
          "Que le conteneur db démarre avant app",
          "Que la DB est sauvegardée",
          "Que les deux partagent le réseau"
        ],
        answer: 1,
        expl: "depends_on garantit l'ordre de démarrage des conteneurs, pas que la DB est prête. Pour attendre que PostgreSQL soit prêt, utiliser healthcheck + condition: service_healthy."
      },
      {
        q: "Bonne pratique pour les secrets (API keys) en production Docker ?",
        choices: [
          "Les mettre dans le Dockerfile",
          "Docker Secrets ou variables d'env injectées, jamais dans l'image",
          "Les chiffrer dans .env committé",
          "Les passer en argument --build-arg"
        ],
        answer: 1,
        expl: "Les secrets ne doivent jamais être dans l'image Docker (ils seraient dans les layers). Docker Secrets, AWS SSM/Secrets Manager ou env vars injectées au runtime sont les bonnes pratiques."
      },
      {
        q: "À quoi sert HEALTHCHECK dans un Dockerfile ?",
        choices: [
          "Tester les dépendances Python",
          "Permettre à Docker de tester périodiquement la santé du conteneur",
          "Vérifier la connexion réseau au build",
          "Scanner les vulnérabilités"
        ],
        answer: 1,
        expl: "HEALTHCHECK exécute une commande régulièrement. Si elle échoue trop souvent, le conteneur passe en état 'unhealthy'. Utilisé par Kubernetes et docker-compose pour les dépendances."
      },
      {
        q: "Combien de workers Gunicorn recommande-t-on pour un serveur à 4 CPU ?",
        choices: ["4", "9", "16", "2"],
        answer: 1,
        expl: "La règle est 2*CPU+1 = 2*4+1 = 9. C'est un point de départ ; ajuster selon la charge réelle et la mémoire disponible."
      },
      {
        q: "Pourquoi utiliser python:3.12-slim plutôt que python:3.12 ?",
        choices: [
          "slim est plus récent",
          "slim est beaucoup plus léger (~150MB vs ~900MB)",
          "slim inclut plus de paquets",
          "slim supporte ARM"
        ],
        answer: 1,
        expl: "python:3.12 = image Debian complète (~900MB). python:3.12-slim = Debian minimal (~150MB). python:3.12-alpine = encore plus petit mais peut poser des problèmes de compatibilité."
      },
      {
        q: "Que déclenche on: push: branches: [main] dans GitHub Actions ?",
        choices: [
          "Lance le workflow manuellement",
          "Lance le workflow à chaque push sur la branche main",
          "Lance le workflow toutes les heures",
          "Lance le workflow à chaque PR"
        ],
        answer: 1,
        expl: "Ce trigger lance le workflow CI/CD automatiquement à chaque git push vers main. on: pull_request le lancerait pour les PRs."
      },
      {
        q: "Pourquoi mettre DEBUG=False en production ?",
        choices: [
          "Améliore les performances",
          "Empêche l'affichage des tracebacks aux utilisateurs",
          "Désactive les logs",
          "Réduit l'utilisation mémoire"
        ],
        answer: 1,
        expl: "DEBUG=True expose les tracebacks complets (chemins de fichiers, variables, code source) aux utilisateurs en cas d'erreur. En prod, cela expose des infos sensibles."
      }
    ]
  },

  PYFINAL: {
    id: "PYFINAL",
    emoji: "🏆",
    titre: "QCM Final — Python Backend",
    module: null,
    couleur: "#f78166",
    questions: [
      {
        q: "Quelle architecture FastAPI sépare les routes par domaine fonctionnel ?",
        choices: [
          "Tout dans main.py",
          "APIRouter par ressource (users, projects, tasks)",
          "Un fichier par méthode HTTP",
          "Blueprints Flask"
        ],
        answer: 1,
        expl: "APIRouter permet de découper l'application en modules. Chaque router est enregistré dans main.py avec app.include_router(). C'est le pattern recommandé."
      },
      {
        q: "Comment protéger toutes les routes d'un APIRouter avec JWT ?",
        choices: [
          "Ajouter Depends(get_current_user) sur chaque route",
          "APIRouter(dependencies=[Depends(get_current_user)])",
          "Middleware global dans main.py",
          "Décorateur @protected sur le router"
        ],
        answer: 1,
        expl: "En passant dependencies= au constructeur APIRouter, toutes les routes héritent de la dépendance. Plus DRY que de l'ajouter manuellement partout."
      },
      {
        q: "Qu'est-ce qu'Alembic autogenerate compare pour créer une migration ?",
        choices: [
          "Les fichiers .py avec le schéma SQL",
          "Les modèles SQLAlchemy avec l'état actuel de la DB",
          "Les migrations précédentes entre elles",
          "Le code Python avec les migrations Django"
        ],
        answer: 1,
        expl: "Alembic inspecte les modèles SQLAlchemy (via MetaData) et l'état réel de la DB, puis génère les instructions ALTER TABLE, CREATE TABLE nécessaires."
      },
      {
        q: "Que paramètre pool_size=5 dans create_engine() ?",
        choices: [
          "Timeout de connexion en secondes",
          "Nombre maximum de connexions maintenues dans le pool",
          "Nombre de workers Gunicorn",
          "Taille maximum du body SQL"
        ],
        answer: 1,
        expl: "SQLAlchemy maintient un pool de connexions réutilisables. pool_size=5 garde 5 connexions ouvertes. max_overflow permet des connexions supplémentaires temporaires."
      },
      {
        q: "response_model=list[TaskResponse] dans FastAPI — que filtre-t-il ?",
        choices: [
          "Les tâches selon un statut",
          "Les champs non déclarés dans TaskResponse",
          "Les tâches vides",
          "Les champs None"
        ],
        answer: 1,
        expl: "response_model sérialise la réponse selon le schéma Pydantic. Si la fonction retourne des objets ORM avec des champs supplémentaires, seuls ceux de TaskResponse sont inclus."
      },
      {
        q: "Quel risque pose allow_origins=['*'] en production dans CORS ?",
        choices: [
          "Performance dégradée",
          "Toute origine peut faire des requêtes cross-origin à l'API",
          "Bloque les navigateurs modernes",
          "Désactive l'authentification"
        ],
        answer: 1,
        expl: "allow_origins=['*'] autorise tous les domaines. En production, spécifier les origines explicites (ex: https://monapp.com) pour limiter les accès non autorisés."
      },
      {
        q: "Quelle commande docker compose rebuild et redémarre les conteneurs ?",
        choices: [
          "docker compose restart",
          "docker compose up --build",
          "docker compose rebuild",
          "docker compose run --force"
        ],
        answer: 1,
        expl: "--build force la reconstruction des images avant de démarrer. Sans --build, docker compose up réutilise les images existantes même si le code a changé."
      },
      {
        q: "Quelle est la différence entre un access token et un refresh token JWT ?",
        choices: [
          "Aucune différence",
          "Access token de courte durée pour l'API, refresh token de longue durée pour renouveler",
          "Access token pour la lecture, refresh pour l'écriture",
          "Refresh token est plus sécurisé car chiffré"
        ],
        answer: 1,
        expl: "Access token : 15-60 min, envoyé à chaque requête API. Refresh token : 7-30 jours, stocké sécurisé, sert uniquement à obtenir un nouvel access token."
      },
      {
        q: "Comment PaginatedResponse[T] générique bénéficie-t-il aux routes FastAPI ?",
        choices: [
          "Améliore les performances",
          "Réutilise la structure {data, total, page, pages} pour n'importe quel type",
          "Génère la pagination automatiquement",
          "Remplace Depends()"
        ],
        answer: 1,
        expl: "Generic[T] permet d'écrire PaginatedResponse[TaskResponse] ou PaginatedResponse[ProjectResponse] avec le même schéma. OpenAPI génère le type correct dans la doc."
      },
      {
        q: "Que fait le logging structuré JSON en production ?",
        choices: [
          "Rend les logs lisibles dans le terminal",
          "Rend les logs parsables par des outils comme ELK, Datadog, CloudWatch",
          "Chiffre les logs sensibles",
          "Réduit la taille des logs"
        ],
        answer: 1,
        expl: "Les logs JSON structurés contiennent des champs clés/valeur (timestamp, level, message, request_id). Les outils de monitoring peuvent les indexer et les interroger facilement."
      }
    ]
  }

};
