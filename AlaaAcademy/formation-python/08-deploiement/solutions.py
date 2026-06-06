"""Module 08 — Déploiement : Solutions (code Python)."""
from __future__ import annotations

import json
import logging
import time
from datetime import datetime, timezone

# ─────────────────────────────────────────────────────────────
# SOLUTION 4 : Logging JSON structuré
# ─────────────────────────────────────────────────────────────

class JsonFormatter(logging.Formatter):
    """Formateur JSON pour les logs de production."""

    def format(self, record: logging.LogRecord) -> str:
        # Pourquoi UTC : normaliser les timestamps sur plusieurs serveurs/fuseaux
        log_data: dict = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "module": record.module,
            "function": record.funcName,
            "line": record.lineno,
        }
        if record.exc_info:
            # Pourquoi inclure l'exception : stacktrace lisible dans les dashboards log
            log_data["exception"] = self.formatException(record.exc_info)
        if hasattr(record, "extra"):
            log_data.update(record.extra)   # type: ignore[union-attr]
        return json.dumps(log_data, ensure_ascii=False, default=str)


def configure_logging(log_level: str = "INFO", format_type: str = "json") -> None:
    """Configure le logger root avec le bon formatter."""
    handler = logging.StreamHandler()
    if format_type == "json":
        handler.setFormatter(JsonFormatter())
    else:
        handler.setFormatter(
            logging.Formatter("%(asctime)s %(levelname)s %(name)s — %(message)s")
        )
    # Pourquoi force=True : reconfigure même si basicConfig a déjà été appelé
    logging.basicConfig(
        level=getattr(logging, log_level.upper()),
        handlers=[handler],
        force=True,
    )
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)
    logging.getLogger("sqlalchemy.engine").setLevel(logging.WARNING)


# ─────────────────────────────────────────────────────────────
# SOLUTION 5 : Endpoint /health avec check DB
# ─────────────────────────────────────────────────────────────

_start_time = time.time()

# ── Code à intégrer dans main.py FastAPI :
HEALTH_ENDPOINT_CODE = '''
from fastapi import FastAPI, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
import time

app = FastAPI()
_start_time = time.time()

@app.get("/health", tags=["Monitoring"])
async def health_check(db: Session = Depends(get_db)) -> dict:
    """Health check — toujours retourne 200 même si la DB est down."""
    checks: dict = {}

    # ── Check base de données
    try:
        db.execute(text("SELECT 1"))
        checks["database"] = {"status": "ok", "detail": None}
    except Exception as exc:
        # Pourquoi ne pas lever d\'exception : le health check doit toujours répondre
        checks["database"] = {"status": "error", "detail": str(exc)}

    overall = "ok" if all(v["status"] == "ok" for v in checks.values()) else "degraded"

    return {
        "status": overall,
        "uptime_seconds": round(time.time() - _start_time, 1),
        "version": "1.0.0",
        "checks": checks,
    }

@app.get("/healthz/live", tags=["Monitoring"])
async def liveness() -> dict:
    # Pourquoi liveness séparé : Kubernetes redémarre si cette route échoue
    return {"status": "ok"}

@app.get("/healthz/ready", tags=["Monitoring"])
async def readiness(db: Session = Depends(get_db)) -> dict:
    # Pourquoi readiness séparé : retire le pod du load balancer si la DB est down
    db.execute(text("SELECT 1"))
    return {"status": "ready"}
'''

# ─────────────────────────────────────────────────────────────
# Fichiers de déploiement (contenu commenté)
# ─────────────────────────────────────────────────────────────

DOCKERFILE_CONTENT = """
# ── Stage 1 : Builder
FROM python:3.12-slim AS builder
WORKDIR /build
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \\
    pip install --no-cache-dir --target=/build/packages -r requirements.txt

# ── Stage 2 : Runtime
FROM python:3.12-slim AS runtime
LABEL maintainer="Formation Python Backend"
ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1 \\
    PYTHONPATH=/app/packages
WORKDIR /app
COPY --from=builder /build/packages /app/packages
RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser
COPY --chown=appuser:appgroup . .
USER appuser
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \\
    CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
"""

DOCKER_COMPOSE_CONTENT = """
version: "3.9"
services:
  app:
    build: { context: ., target: runtime }
    ports: ["8000:8000"]
    env_file: [.env]
    depends_on:
      db: { condition: service_healthy }
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "python", "-c", "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"]
      interval: 30s
      timeout: 10s
      retries: 3

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: taskuser
      POSTGRES_PASSWORD: taskpass
      POSTGRES_DB: taskapi
    volumes: [postgres_data:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U taskuser -d taskapi"]
      interval: 10s
      timeout: 5s
      retries: 5
    restart: unless-stopped

volumes:
  postgres_data:
"""

if __name__ == "__main__":
    configure_logging(log_level="INFO", format_type="json")
    logger = logging.getLogger("taskapi.deploy")
    logger.info("Test du logger JSON structuré")
    logger.warning("Ceci est un avertissement")

    print("\n=== Dockerfile ===")
    print(DOCKERFILE_CONTENT)
    print("\n=== docker-compose.yml ===")
    print(DOCKER_COMPOSE_CONTENT)
    print("\n=== Endpoint /health ===")
    print(HEALTH_ENDPOINT_CODE)
