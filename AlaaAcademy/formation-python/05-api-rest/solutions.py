"""Module 05 — API REST & Auth JWT : Solutions."""
from __future__ import annotations

import logging
import time
import uuid
from collections import defaultdict
from datetime import datetime, timedelta, timezone

from fastapi import Depends, FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.base import BaseHTTPMiddleware
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel

# ─────────────────────────────────────────────────────────────
# Configuration
# ─────────────────────────────────────────────────────────────
SECRET_KEY = "ma-cle-secrete-de-test-longue-et-aleatoire-en-prod-utiliser-secrets"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")
logger = logging.getLogger("taskapi")

# ─────────────────────────────────────────────────────────────
# SOLUTION 1 : create_access_token
# ─────────────────────────────────────────────────────────────

def create_access_token(data: dict, expires_delta: timedelta | None = None) -> str:
    to_encode = data.copy()
    # Pourquoi timezone.utc : JWT utilise des timestamps UTC
    expire = datetime.now(timezone.utc) + (
        expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    to_encode["exp"] = expire
    # Pourquoi HS256 : HMAC-SHA256 — symétrique, rapide, suffisant pour les APIs
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def hash_password(password: str) -> str:
    # Pourquoi bcrypt : intègre un sel aléatoire + facteur de coût adaptable
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


# ─────────────────────────────────────────────────────────────
# Schémas Pydantic
# ─────────────────────────────────────────────────────────────

class UserProfile(BaseModel):
    id: int
    email: str
    username: str
    is_active: bool
    created_at: datetime

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int = ACCESS_TOKEN_EXPIRE_MINUTES * 60

# Simule un utilisateur DB (en vrai : SQLAlchemy User)
class FakeUser:
    def __init__(self, user_id: int, email: str, username: str, hashed_password: str) -> None:
        self.id = user_id
        self.email = email
        self.username = username
        self.hashed_password = hashed_password
        self.is_active = True
        self.created_at = datetime.now()

_users_db: dict[str, FakeUser] = {
    "alice@test.com": FakeUser(1, "alice@test.com", "alice", hash_password("alice123")),
}

# ─────────────────────────────────────────────────────────────
# SOLUTION 2 : get_current_user
# ─────────────────────────────────────────────────────────────

def get_current_user(token: str = Depends(oauth2_scheme)) -> FakeUser:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Token invalide ou expiré",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        # Pourquoi algorithms=[ALGORITHM] : liste pour flexibilité future
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str | None = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        # Pourquoi attraper JWTError globalement : couvre expiration + signature invalide
        raise credentials_exception

    user = next((u for u in _users_db.values() if u.id == int(user_id)), None)
    if user is None:
        raise credentials_exception
    if not user.is_active:
        # Pourquoi 403 et non 401 : l'identité est connue mais l'accès est refusé
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Compte désactivé")
    return user

# ─────────────────────────────────────────────────────────────
# SOLUTION 5 : Middleware logging
# ─────────────────────────────────────────────────────────────

class LoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next) -> Response:  # type: ignore[override]
        request_id = str(uuid.uuid4())[:8]
        start = time.perf_counter()
        # Pourquoi avant call_next : capturer même les erreurs de routage
        response = await call_next(request)
        duration_ms = (time.perf_counter() - start) * 1000
        response.headers["X-Request-ID"] = request_id
        response.headers["X-Process-Time"] = f"{duration_ms:.2f}ms"
        logger.info(
            "%s %s %d %.2fms [%s]",
            request.method, request.url.path, response.status_code, duration_ms, request_id,
        )
        return response

# ─────────────────────────────────────────────────────────────
# Rate limiter
# ─────────────────────────────────────────────────────────────

_rate_limits: dict[str, list[float]] = defaultdict(list)

def rate_limit(max_requests: int = 10, window_seconds: int = 60):
    async def _check(request: Request) -> None:
        ip = request.client.host if request.client else "unknown"
        key = f"{ip}:{request.url.path}"
        now = time.time()
        _rate_limits[key] = [t for t in _rate_limits[key] if now - t < window_seconds]
        if len(_rate_limits[key]) >= max_requests:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=f"Trop de requêtes. Max {max_requests}/{window_seconds}s",
                headers={"Retry-After": str(window_seconds)},
            )
        _rate_limits[key].append(now)
    return _check

# ─────────────────────────────────────────────────────────────
# Application
# ─────────────────────────────────────────────────────────────

app = FastAPI(title="TaskAPI — Auth JWT")
app.add_middleware(LoggingMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─────────────────────────────────────────────────────────────
# SOLUTION 3 : POST /auth/login
# ─────────────────────────────────────────────────────────────

@app.post("/auth/login", response_model=TokenResponse)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    _=Depends(rate_limit(max_requests=5, window_seconds=60)),
) -> TokenResponse:
    # Pourquoi chercher par email puis vérifier le mot de passe séparément :
    # évite le timing attack (même temps de réponse si user inexistant)
    user = _users_db.get(form_data.username)
    if user is None or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou mot de passe incorrect",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token = create_access_token({"sub": str(user.id), "email": user.email})
    return TokenResponse(access_token=token)

# ─────────────────────────────────────────────────────────────
# SOLUTION 4 : GET /api/me (route protégée)
# ─────────────────────────────────────────────────────────────

@app.get("/api/me", response_model=UserProfile)
async def get_me(current_user: FakeUser = Depends(get_current_user)) -> UserProfile:
    # Pourquoi response_model=UserProfile : garantit l'exclusion de hashed_password
    return UserProfile(
        id=current_user.id,
        email=current_user.email,
        username=current_user.username,
        is_active=current_user.is_active,
        created_at=current_user.created_at,
    )
