"""Module 03 — FastAPI Bases : Solutions."""
from __future__ import annotations

import math
from contextlib import asynccontextmanager
from datetime import datetime
from enum import Enum
from typing import AsyncGenerator

from fastapi import Depends, FastAPI, HTTPException, Query, Request, status
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field, field_validator, model_validator

# ─────────────────────────────────────────────────────────────
# SOLUTION 1 : Schéma Pydantic avec validators
# ─────────────────────────────────────────────────────────────

class CategoryEnum(str, Enum):
    ELECTRONIQUE = "electronique"
    VETEMENT = "vetement"
    ALIMENTAIRE = "alimentaire"

class ProductCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    price: float = Field(..., gt=0)
    stock: int = Field(..., ge=0)
    category: CategoryEnum

    @field_validator("name")
    @classmethod
    def name_title_case(cls, v: str) -> str:
        # Pourquoi : normaliser les noms pour l'affichage cohérent
        return v.title()

    @model_validator(mode="after")
    def check_alimentaire_stock(self) -> ProductCreate:
        # Pourquoi : règle métier — le stock alimentaire doit avoir un minimum
        if self.category == CategoryEnum.ALIMENTAIRE and self.stock < 10:
            raise ValueError("Stock alimentaire insuffisant (minimum 10)")
        return self

class ProductResponse(BaseModel):
    id: int
    name: str
    price: float
    stock: int
    category: CategoryEnum
    created_at: datetime

    model_config = {"from_attributes": True}

# ─────────────────────────────────────────────────────────────
# SOLUTION 2 : Route POST /produits
# ─────────────────────────────────────────────────────────────

produits_db: list[dict] = []
_next_id = 1

# ─────────────────────────────────────────────────────────────
# SOLUTION 5 : Exception personnalisée (définie avant l'app)
# ─────────────────────────────────────────────────────────────

class StockError(Exception):
    def __init__(self, code: str, message: str) -> None:
        # Pourquoi : exception métier distincte des erreurs HTTP génériques
        self.code = code
        self.message = message

@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    # Pourquoi : initialisation propre au démarrage
    produits_db.clear()
    yield

app = FastAPI(title="API Produits", lifespan=lifespan)

@app.exception_handler(StockError)
async def stock_error_handler(request: Request, exc: StockError) -> JSONResponse:
    # Pourquoi : 409 Conflict = état du serveur incompatible avec la requête
    return JSONResponse(
        status_code=status.HTTP_409_CONFLICT,
        content={"error": exc.code, "message": exc.message},
    )

@app.post("/produits", response_model=ProductResponse, status_code=201)
async def create_product(data: ProductCreate) -> dict:
    # Pourquoi : validator Pydantic s'exécute avant même d'entrer ici
    global _next_id
    if data.stock == 0 and data.category == CategoryEnum.ALIMENTAIRE:
        raise StockError("STOCK_ZERO", "Produit alimentaire sans stock refusé")
    produit = {
        "id": _next_id,
        **data.model_dump(),
        "created_at": datetime.now(),
    }
    produits_db.append(produit)
    _next_id += 1
    return produit

# ─────────────────────────────────────────────────────────────
# SOLUTION 4 : Classe PaginationParams (Depends)
# ─────────────────────────────────────────────────────────────

class PaginationParams:
    def __init__(
        self,
        page: int = Query(1, ge=1, description="Numéro de page"),
        limit: int = Query(10, ge=1, le=50, description="Éléments par page"),
    ) -> None:
        # Pourquoi : centraliser la logique de pagination évite la duplication
        self.page = page
        self.limit = limit
        self.offset = (page - 1) * limit

# ─────────────────────────────────────────────────────────────
# SOLUTION 3 : GET paginé avec filtre
# ─────────────────────────────────────────────────────────────

@app.get("/produits", response_model=dict)
async def list_products(
    pagination: PaginationParams = Depends(),
    category: CategoryEnum | None = Query(None),
) -> dict:
    # Pourquoi : filtrer AVANT de paginer pour un total correct
    filtered = produits_db
    if category:
        filtered = [p for p in produits_db if p["category"] == category.value]

    total = len(filtered)
    pages = math.ceil(total / pagination.limit) if total > 0 else 1
    items = filtered[pagination.offset : pagination.offset + pagination.limit]

    return {
        "items": items,
        "total": total,
        "page": pagination.page,
        "limit": pagination.limit,
        "pages": pages,
    }

# ─────────────────────────────────────────────────────────────
# SOLUTION 5 (suite) : GET + DELETE avec 404
# ─────────────────────────────────────────────────────────────

@app.get("/produits/{product_id}", response_model=ProductResponse)
async def get_product(product_id: int) -> dict:
    # Pourquoi : chercher par id dans la liste en O(n) — acceptable pour le cours
    produit = next((p for p in produits_db if p["id"] == product_id), None)
    if produit is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Produit {product_id} introuvable",
        )
    return produit

@app.delete("/produits/{product_id}", status_code=204)
async def delete_product(product_id: int) -> None:
    # Pourquoi : 204 No Content = succès sans corps de réponse
    global produits_db
    idx = next((i for i, p in enumerate(produits_db) if p["id"] == product_id), None)
    if idx is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Produit {product_id} introuvable",
        )
    produits_db.pop(idx)
