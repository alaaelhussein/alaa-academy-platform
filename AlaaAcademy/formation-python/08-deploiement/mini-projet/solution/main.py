"""TaskAPI — Module 08 : Déploiement production.

App FastAPI avec :
- Logging JSON structuré
- Health check avec check DB
- Variables d'environnement via BaseSettings
- Configuration Gunicorn-ready
"""
from __future__ import annotations

import json
import logging
import time
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import AsyncGenerator

from fastapi import Depends, FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.base import BaseHTTPMiddleware
from fastapi.middleware.cors import CORSMiddleware
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy import create_engine, text
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

# ── Configuration ─────────────────────────────────────────────

class Settings(BaseSettings):
    app_name: str = "TaskAPI"
    environment: str = "development"
    debug: bool = False
    database_url: str = "sqlite:///./taskapi_deploy.db"
    secret_key: str = "dev-secret-key-change-in-production"
    access_token_expire_minutes: int = 60
    log_level: str = "INFO"
    log_format: str = "json"
    workers: int = 4

    model_config = SettingsConfigDict(env_file=".env", extra="ignore", case_sensitive=False)

settings = Settings()

# ── Logging JSON ──────────────────────────────────────────────

class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        data = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "module": record.module,
            "function": record.funcName,
            "line": record.lineno,
        }
        if record.exc_info:
            data["exception"] = self.formatException(record.exc_info)
        return json.dumps(data, ensure_ascii=False, default=str)

def configure_logging(level: str = "INFO", fmt: str = "json") -> None:
    handler = logging.StreamHandler()
    handler.setFormatter(JsonFormatter() if fmt == "json" else logging.Formatter(
        "%(asctime)s %(levelname)s %(name)s — %(message)s"
    ))
    logging.basicConfig(level=getattr(logging, level.upper()), handlers=[handler], force=True)
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)

configure_logging(settings.log_level, settings.log_format)
logger = logging.getLogger("taskapi")

# ── Base de données ───────────────────────────────────────────

engine = create_engine(
    settings.database_url,
    connect_args={"check_same_thread": False} if "sqlite" in settings.database_url else {},
)
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)

class Base(DeclarativeBase):
    pass

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ── Middleware ────────────────────────────────────────────────

class LoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next) -> Response:  # type: ignore[override]
        import uuid
        rid = str(uuid.uuid4())[:8]
        t0 = time.perf_counter()
        response = await call_next(request)
        ms = (time.perf_counter() - t0) * 1000
        response.headers["X-Request-ID"] = rid
        response.headers["X-Process-Time"] = f"{ms:.2f}ms"
        logger.info(
            "%s %s %d %.0fms [%s]",
            request.method, request.url.path, response.status_code, ms, rid,
        )
        return response

# ── Application ───────────────────────────────────────────────

_start_time = time.time()

@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    Base.metadata.create_all(bind=engine)
    logger.info("TaskAPI démarré [env=%s]", settings.environment)
    yield
    logger.info("TaskAPI arrêté")

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    debug=settings.debug,
    lifespan=lifespan,
)
app.add_middleware(LoggingMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Health checks ─────────────────────────────────────────────

@app.get("/health", tags=["Monitoring"])
async def health_check(db: Session = Depends(get_db)) -> dict:
    """Health check complet — retourne toujours 200 même si la DB est down."""
    checks: dict = {}

    # Check base de données
    try:
        db.execute(text("SELECT 1"))
        checks["database"] = {"status": "ok", "detail": None}
    except Exception as exc:
        checks["database"] = {"status": "error", "detail": str(exc)}
        logger.error("Health check DB failed: %s", exc)

    overall = "ok" if all(v["status"] == "ok" for v in checks.values()) else "degraded"

    return {
        "status": overall,
        "uptime_seconds": round(time.time() - _start_time, 1),
        "version": "1.0.0",
        "environment": settings.environment,
        "checks": checks,
    }

@app.get("/healthz/live", tags=["Monitoring"])
async def liveness() -> dict:
    """Liveness probe — Kubernetes redémarre si cette route échoue."""
    return {"status": "ok", "timestamp": datetime.now(timezone.utc).isoformat()}

@app.get("/healthz/ready", tags=["Monitoring"])
async def readiness(db: Session = Depends(get_db)) -> dict:
    """Readiness probe — retire le pod du load balancer si la DB est down."""
    try:
        db.execute(text("SELECT 1"))
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"Service indisponible : {exc}") from exc
    return {"status": "ready"}

@app.get("/", tags=["Root"])
async def root() -> dict:
    return {
        "message": f"Bienvenue sur {settings.app_name}",
        "docs": "/docs",
        "health": "/health",
        "version": "1.0.0",
    }
