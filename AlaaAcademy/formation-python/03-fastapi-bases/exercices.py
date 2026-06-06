"""Module 03 — FastAPI Bases : Exercices."""
from __future__ import annotations

# ─────────────────────────────────────────────────────────────
# EXERCICE 1 : Schéma Pydantic avec validators
# ─────────────────────────────────────────────────────────────
# TODO 1 : Créez un schéma `ProductCreate` avec Pydantic v2 :
#   - name : str, min_length=2, max_length=100
#   - price : float, gt=0 (doit être positif)
#   - stock : int, ge=0 (doit être >= 0)
#   - category : Enum avec ELECTRONIQUE, VETEMENT, ALIMENTAIRE
#   - Ajoutez un @field_validator sur "name" pour le mettre en Title Case
#   - Ajoutez un @model_validator mode="after" : si category==ALIMENTAIRE
#     et stock < 10, levez une ValueError("Stock alimentaire insuffisant")
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 2 : Route POST /produits
# ─────────────────────────────────────────────────────────────
# TODO 2 : Créez une application FastAPI avec :
#   - Une liste en mémoire `produits_db: list[dict]`
#   - POST /produits : accepte un ProductCreate, retourne ProductResponse
#     (id auto-incrémenté, created_at = datetime.now())
#   - response_model=ProductResponse, status_code=201
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 3 : GET paginé
# ─────────────────────────────────────────────────────────────
# TODO 3 : Ajoutez une route GET /produits :
#   - Query params : page (int, défaut 1), limit (int, défaut 10, max 50)
#   - Retourne un dict avec keys : "items", "total", "page", "limit", "pages"
#   - "pages" = ceil(total / limit)
#   - Filtrez aussi par "category" (optional Query param)
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 4 : Dépendance get_pagination
# ─────────────────────────────────────────────────────────────
# TODO 4 : Refactorisez en créant une classe `PaginationParams` :
#   - Attributs : page, limit, offset
#   - Utilisez Depends() dans les routes pour injecter la pagination
#   - La route GET /produits doit utiliser PaginationParams = Depends()
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 5 : HTTPException 404 + handler personnalisé
# ─────────────────────────────────────────────────────────────
# TODO 5 : Ajoutez :
#   - GET /produits/{product_id} : retourne le produit ou 404 avec
#     detail="Produit {product_id} introuvable"
#   - DELETE /produits/{product_id} : supprime ou 404, retourne 204
#   - Une classe `StockError(Exception)` avec attributs code + message
#   - Un @app.exception_handler(StockError) retournant 409 Conflict
#   - Dans POST /produits, si stock==0 et category==ALIMENTAIRE,
#     lever StockError("STOCK_ZERO", "Produit alimentaire sans stock refusé")
#
# Votre code ici :
