"""Module 06 — Validation & Sécurité : Exercices."""
from __future__ import annotations

# ─────────────────────────────────────────────────────────────
# EXERCICE 1 : TaskCreateSchema avec due_date futur
# ─────────────────────────────────────────────────────────────
# TODO 1 : Créez un schéma `TaskCreateSchema` avec Pydantic v2 :
#   - title : str, min_length=3, nettoyé et mis en Title Case
#   - description : str | None, max_length=2000
#   - status : Enum (todo, in_progress, done, cancelled)
#   - due_date : datetime | None — doit être dans le futur (field_validator)
#   - tags : list[str] = [] — chaque tag en lowercase et stripped
#   - priority : int, ge=0, le=3 (0=normal, 1=bas, 2=haut, 3=urgent)
#   - Un @model_validator mode="after" : si status=="done" et due_date est None,
#     assigner due_date = datetime.now()
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 2 : PaginatedResponse[T] générique
# ─────────────────────────────────────────────────────────────
# TODO 2 : Implémentez la classe `PaginatedResponse(BaseModel, Generic[T])` :
#   - Champs : items: list[T], total: int, page: int, limit: int, pages: int,
#              has_next: bool, has_prev: bool
#   - Méthode classmethod `create(cls, items, total, page, limit)` qui calcule
#     automatiquement pages, has_next, has_prev
#   - Testez avec PaginatedResponse[TaskCreateSchema] et PaginatedResponse[dict]
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 3 : BaseSettings
# ─────────────────────────────────────────────────────────────
# TODO 3 : Créez une classe `AppSettings(BaseSettings)` :
#   - app_name : str = "TaskAPI"
#   - debug : bool = False
#   - database_url : str (valeur par défaut sqlite:///./taskapi.db)
#   - secret_key : str (OBLIGATOIRE — pas de valeur par défaut)
#   - allowed_origins : list[str] = ["http://localhost:3000"]
#   - max_page_size : int = 100
#   - Configurez env_file=".env"
#   - Créez un .env de test avec SECRET_KEY=test-secret et vérifiez la lecture
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 4 : Test 422 mot de passe court
# ─────────────────────────────────────────────────────────────
# TODO 4 : Écrivez des tests pytest avec TestClient :
#   - test_password_too_short : POST /auth/register avec password="123"
#     → doit retourner 422
#   - test_due_date_past : POST /tasks avec due_date dans le passé
#     → doit retourner 422
#   - test_pagination_defaults : GET /tasks → vérifie que page=1, limit=10 par défaut
#   - test_email_duplicate : POST /auth/register deux fois avec le même email
#     → second appel doit retourner 409
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 5 : Middleware X-Process-Time
# ─────────────────────────────────────────────────────────────
# TODO 5 : Créez un `ProcessTimeMiddleware(BaseHTTPMiddleware)` :
#   - Mesure le temps d'exécution avec time.perf_counter()
#   - Ajoute le header X-Process-Time: "XXX.XXms" à chaque réponse
#   - Testez : response.headers["X-Process-Time"] doit être présent
#   - Bonus : si le temps > 500ms, logguer un warning "Requête lente : ..."
#
# Votre code ici :
