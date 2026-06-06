"""Module 05 — API REST & Auth JWT : Exercices."""
from __future__ import annotations

# ─────────────────────────────────────────────────────────────
# EXERCICE 1 : create_access_token
# ─────────────────────────────────────────────────────────────
# TODO 1 : Implémentez `create_access_token(data: dict, expires_delta=None)` :
#   - Utilise python-jose : from jose import jwt
#   - SECRET_KEY = "ma-cle-secrete-de-test-longue"
#   - ALGORITHM = "HS256"
#   - Durée par défaut : 60 minutes
#   - Ajoute le champ "exp" (expiration) au payload
#   - Retourne le token JWT encodé (str)
#   - Testez avec : token = create_access_token({"sub": "42"})
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 2 : get_current_user
# ─────────────────────────────────────────────────────────────
# TODO 2 : Implémentez `get_current_user(token, db)` :
#   - Décode le token JWT avec jose.jwt.decode
#   - Extrait "sub" du payload → user_id
#   - Cherche l'utilisateur en DB : db.get(User, user_id)
#   - Lève HTTPException 401 si token invalide/expiré OU user introuvable
#   - Lève HTTPException 403 si user.is_active == False
#   - Hint : utilisez try/except JWTError
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 3 : POST /auth/login
# ─────────────────────────────────────────────────────────────
# TODO 3 : Créez la route POST /auth/login :
#   - Accepte OAuth2PasswordRequestForm (form_data.username + form_data.password)
#   - Cherche l'utilisateur par email = form_data.username
#   - Vérifie le mot de passe avec verify_password()
#   - Si invalide → 401 avec "Email ou mot de passe incorrect"
#   - Si valide → retourne {"access_token": ..., "token_type": "bearer"}
#   - Appliquez rate_limit(max_requests=5, window_seconds=60)
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 4 : Route protégée GET /me
# ─────────────────────────────────────────────────────────────
# TODO 4 : Créez la route GET /api/me :
#   - Injectez current_user: User = Depends(get_current_user)
#   - Retourne les informations de l'utilisateur courant
#     (id, email, username, is_active, created_at)
#   - N'exposez JAMAIS hashed_password dans la réponse !
#   - Utilisez un schéma Pydantic UserProfile comme response_model
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 5 : Middleware logging
# ─────────────────────────────────────────────────────────────
# TODO 5 : Créez un middleware `LoggingMiddleware(BaseHTTPMiddleware)` :
#   - Génère un UUID request_id court (8 premiers caractères)
#   - Mesure le temps d'exécution en ms avec time.perf_counter()
#   - Ajoute X-Request-ID et X-Process-Time aux headers de réponse
#   - Loggue : "METHOD /path STATUS XXXms [request_id]"
#   - Ajoutez le middleware à l'application avec app.add_middleware()
#
# Votre code ici :
