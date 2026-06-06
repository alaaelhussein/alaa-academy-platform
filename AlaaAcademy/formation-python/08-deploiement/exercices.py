"""Module 08 — Déploiement : Exercices."""
from __future__ import annotations

# ─────────────────────────────────────────────────────────────
# EXERCICE 1 : Dockerfile FastAPI
# ─────────────────────────────────────────────────────────────
# TODO 1 : Créez un Dockerfile multi-stage pour une app FastAPI :
#   Stage builder (python:3.12-slim) :
#     - WORKDIR /build
#     - Copier requirements.txt
#     - pip install --target=/build/packages -r requirements.txt
#   Stage runtime (python:3.12-slim) :
#     - PYTHONPATH=/app/packages, PYTHONUNBUFFERED=1
#     - Créer un user non-root "appuser"
#     - Copier les packages depuis builder
#     - Copier le code source
#     - HEALTHCHECK avec curl ou python urllib
#     - CMD uvicorn main:app --host 0.0.0.0 --port 8000
#
# Créez le fichier Dockerfile dans votre dossier de travail


# ─────────────────────────────────────────────────────────────
# EXERCICE 2 : docker-compose avec PostgreSQL
# ─────────────────────────────────────────────────────────────
# TODO 2 : Créez un docker-compose.yml avec :
#   Service "app" :
#     - Build depuis le Dockerfile
#     - Port 8000:8000
#     - env_file: .env
#     - depends_on: db (condition: service_healthy)
#     - healthcheck sur /health
#   Service "db" :
#     - Image postgres:16-alpine
#     - Variables POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB
#     - Volume nommé pour la persistance
#     - healthcheck pg_isready
#   Volume nommé "postgres_data"
#
# Créez le fichier docker-compose.yml dans votre dossier de travail


# ─────────────────────────────────────────────────────────────
# EXERCICE 3 : Workflow CI GitHub Actions
# ─────────────────────────────────────────────────────────────
# TODO 3 : Créez .github/workflows/ci.yml avec :
#   - Déclenché sur push/PR vers main
#   - Job "test" :
#       * python 3.12, cache pip
#       * pip install -r requirements.txt
#       * ruff check . (linting)
#       * pytest --cov=. -v
#   - Job "build" (seulement sur main) :
#       * docker build -t taskapi:${{ github.sha }} .
#       * Vérifier que le container répond sur /health
#
# Créez le fichier .github/workflows/ci.yml


# ─────────────────────────────────────────────────────────────
# EXERCICE 4 : Logging JSON structuré
# ─────────────────────────────────────────────────────────────
# TODO 4 : Implémentez `JsonFormatter(logging.Formatter)` :
#   - format(record) retourne un JSON avec :
#     timestamp (ISO 8601 UTC), level, logger, message,
#     module, function, line
#   - Si record.exc_info : ajouter "exception" avec formatException()
#   - Créez configure_logging(log_level="INFO", format_type="json")
#     qui configure le root logger avec ce formatter
#   - Testez : logger.info("Test") doit sortir un JSON valide
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 5 : Endpoint /health avec check DB
# ─────────────────────────────────────────────────────────────
# TODO 5 : Créez un endpoint GET /health :
#   - Vérifie la connexion DB avec SELECT 1
#   - Retourne :
#     {
#       "status": "ok" | "degraded",
#       "uptime_seconds": float,
#       "version": "1.0.0",
#       "checks": {
#         "database": {"status": "ok" | "error", "detail": str | None}
#       }
#     }
#   - Si la DB est down → status="degraded" mais réponse 200 quand même
#     (le health check doit toujours répondre pour ne pas redémarrer le pod)
#   - Bonus : ajouter un endpoint GET /healthz/live (liveness) et /healthz/ready
#
# Votre code ici :
