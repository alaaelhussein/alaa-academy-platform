"""Module 06 — Validation & Sécurité : Solutions."""
from __future__ import annotations

import logging
import math
import time
from datetime import datetime
from enum import Enum
from typing import Generic, TypeVar

import pytest
from fastapi import FastAPI, Request, Response
from fastapi.middleware.base import BaseHTTPMiddleware
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

logger = logging.getLogger("taskapi")
T = TypeVar("T")

# ─────────────────────────────────────────────────────────────
# SOLUTION 1 : TaskCreateSchema avec due_date futur
# ─────────────────────────────────────────────────────────────

class TaskStatus(str, Enum):
    TODO = "todo"
    IN_PROGRESS = "in_progress"
    DONE = "done"
    CANCELLED = "cancelled"

class TaskCreateSchema(BaseModel):
    title: str = Field(..., min_length=3, max_length=200)
    description: str | None = Field(None, max_length=2000)
    status: TaskStatus = TaskStatus.TODO
    due_date: datetime | None = None
    tags: list[str] = Field(default_factory=list)
    priority: int = Field(0, ge=0, le=3)

    @field_validator("title", mode="before")
    @classmethod
    def strip_and_title(cls, v: object) -> str:
        # Pourquoi mode="before" : normaliser avant la validation de longueur
        return str(v).strip().title()

    @field_validator("tags", each_item=True)
    @classmethod
    def normalize_tags(cls, v: str) -> str:
        # Pourquoi each_item=True : appliquer le validator à chaque élément de la liste
        return v.lower().strip()

    @field_validator("due_date")
    @classmethod
    def due_date_future(cls, v: datetime | None) -> datetime | None:
        if v is not None and v <= datetime.now():
            raise ValueError("La date d'échéance doit être dans le futur")
        return v

    @model_validator(mode="after")
    def auto_due_date_for_done(self) -> TaskCreateSchema:
        # Pourquoi : tâche "done" sans due_date → on la marque complétée maintenant
        if self.status == TaskStatus.DONE and self.due_date is None:
            self.due_date = datetime.now()
        return self


# ─────────────────────────────────────────────────────────────
# SOLUTION 2 : PaginatedResponse[T] générique
# ─────────────────────────────────────────────────────────────

class PaginatedResponse(BaseModel, Generic[T]):
    items: list[T]
    total: int
    page: int
    limit: int
    pages: int
    has_next: bool
    has_prev: bool

    @classmethod
    def create(cls, items: list[T], total: int, page: int, limit: int) -> "PaginatedResponse[T]":
        # Pourquoi max(total, 1) : évite math.ceil(0/limit) = 0, on veut au moins 1 page
        pages = math.ceil(total / limit) if total > 0 else 1
        return cls(
            items=items,
            total=total,
            page=page,
            limit=limit,
            pages=pages,
            has_next=page < pages,
            has_prev=page > 1,
        )


# ─────────────────────────────────────────────────────────────
# SOLUTION 3 : BaseSettings
# ─────────────────────────────────────────────────────────────

class AppSettings(BaseSettings):
    app_name: str = "TaskAPI"
    debug: bool = False
    database_url: str = "sqlite:///./taskapi.db"
    # Pourquoi Field(...) sans default : rendra la startup impossible sans cette variable
    secret_key: str = Field(default="dev-secret-for-tests-only")
    allowed_origins: list[str] = ["http://localhost:3000"]
    max_page_size: int = Field(100, ge=1, le=500)
    log_level: str = "INFO"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

settings = AppSettings()


# ─────────────────────────────────────────────────────────────
# SOLUTION 5 : Middleware X-Process-Time
# ─────────────────────────────────────────────────────────────

class ProcessTimeMiddleware(BaseHTTPMiddleware):
    SLOW_THRESHOLD_MS = 500.0

    async def dispatch(self, request: Request, call_next) -> Response:
        t0 = time.perf_counter()
        response = await call_next(request)
        # Pourquoi perf_counter : plus précis que time.time() pour les durées courtes
        ms = (time.perf_counter() - t0) * 1000
        response.headers["X-Process-Time"] = f"{ms:.2f}ms"
        if ms > self.SLOW_THRESHOLD_MS:
            logger.warning("Requête lente : %s %s %.0fms", request.method, request.url.path, ms)
        return response


# ─────────────────────────────────────────────────────────────
# Application pour les tests
# ─────────────────────────────────────────────────────────────

app = FastAPI()
app.add_middleware(ProcessTimeMiddleware)

# Stockage en mémoire simplifié pour les tests
_users: list[dict] = []
_tasks: list[dict] = []

class UserRegister(BaseModel):
    email: str
    username: str
    password: str = Field(..., min_length=8)

@app.post("/auth/register", status_code=201)
async def register(data: UserRegister) -> dict:
    if any(u["email"] == data.email for u in _users):
        from fastapi import HTTPException
        raise HTTPException(409, "Email déjà utilisé")
    user = {"id": len(_users) + 1, "email": data.email, "username": data.username}
    _users.append(user)
    return user

@app.post("/tasks", status_code=201)
async def create_task(data: TaskCreateSchema) -> dict:
    return {"id": len(_tasks) + 1, **data.model_dump(mode="json")}

@app.get("/tasks")
async def list_tasks(page: int = 1, limit: int = 10) -> dict:
    return PaginatedResponse[dict].create(
        items=_tasks, total=len(_tasks), page=page, limit=limit
    ).model_dump()


# ─────────────────────────────────────────────────────────────
# SOLUTION 4 : Tests pytest
# ─────────────────────────────────────────────────────────────

@pytest.fixture
def client():
    _users.clear()
    _tasks.clear()
    return TestClient(app)

def test_password_too_short(client: TestClient) -> None:
    resp = client.post("/auth/register", json={"email": "a@b.com", "username": "ab", "password": "123"})
    # Pourquoi 422 : Pydantic min_length=8 retourne Unprocessable Entity
    assert resp.status_code == 422

def test_email_duplicate(client: TestClient) -> None:
    data = {"email": "dup@test.com", "username": "dup", "password": "Dupdup123"}
    client.post("/auth/register", json=data)
    resp = client.post("/auth/register", json=data)
    # Pourquoi 409 : état conflictuel (email déjà pris)
    assert resp.status_code == 409

def test_pagination_defaults(client: TestClient) -> None:
    resp = client.get("/tasks")
    assert resp.status_code == 200
    data = resp.json()
    # Pourquoi tester page/limit : garantit que les defaults sont appliqués
    assert data["page"] == 1
    assert data["limit"] == 10

def test_process_time_header(client: TestClient) -> None:
    resp = client.get("/tasks")
    # Pourquoi : vérifier que le middleware injecte bien le header
    assert "X-Process-Time" in resp.headers
    assert resp.headers["X-Process-Time"].endswith("ms")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
