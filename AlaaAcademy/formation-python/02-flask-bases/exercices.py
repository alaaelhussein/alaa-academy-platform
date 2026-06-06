"""
Module 02 — Flask Bases
Exercices pratiques
====================
Lancez le serveur : python exercices.py
Testez avec : curl http://localhost:5000/health
"""

from flask import Flask, request, jsonify, abort

app = Flask(__name__)

# Stockage en mémoire (remplace la DB pour cet exercice)
_livres: list[dict] = []
_next_id: int = 1


# ═══════════════════════════════════════════════════════════
# Exercice 1 — Route /health
# ═══════════════════════════════════════════════════════════
# TODO : Créez une route GET /health qui retourne :
#   {"status": "ok", "version": "1.0", "service": "Bibliothèque API"}
#   Code HTTP : 200

# TODO : @app.get(...)
# def health(): ...


# ═══════════════════════════════════════════════════════════
# Exercice 2 — CRUD Livres en mémoire
# ═══════════════════════════════════════════════════════════

# TODO 2a : GET /api/livres
#   Paramètre optionnel : ?genre=roman
#   Retourne la liste filtrée si genre fourni, sinon toute la liste

# TODO : @app.get("/api/livres")
# def list_livres(): ...


# TODO 2b : GET /api/livres/<int:livre_id>
#   Retourne le livre, ou 404 si introuvable

# TODO : @app.get("/api/livres/<int:livre_id>")
# def get_livre(livre_id: int): ...


# TODO 2c : POST /api/livres
#   Body JSON requis : {titre, auteur, genre, annee}
#   Valider : titre et auteur obligatoires
#   Retourner le livre créé avec code 201

# TODO : @app.post("/api/livres")
# def create_livre(): ...


# TODO 2d : PUT /api/livres/<int:livre_id>
#   Met à jour les champs fournis (PATCH partiel)
#   Retourne 404 si introuvable

# TODO : @app.put("/api/livres/<int:livre_id>")
# def update_livre(livre_id: int): ...


# TODO 2e : DELETE /api/livres/<int:livre_id>
#   Supprime le livre, retourne 204 si succès, 404 si introuvable

# TODO : @app.delete("/api/livres/<int:livre_id>")
# def delete_livre(livre_id: int): ...


# ═══════════════════════════════════════════════════════════
# Exercice 3 — Gestionnaire d'erreur 404 JSON
# ═══════════════════════════════════════════════════════════
# TODO : Enregistrez un @app.errorhandler(404) qui retourne
#   {"error": "Ressource introuvable", "path": request.path}
#   avec le code 404

# TODO : @app.errorhandler(404)
# def not_found(e): ...


# ═══════════════════════════════════════════════════════════
# Exercice 4 — Blueprint
# ═══════════════════════════════════════════════════════════
# TODO : Déplacez les routes /api/livres dans un Blueprint
#   livres_bp = Blueprint("livres", __name__, url_prefix="/api/livres")
#   puis enregistrez-le sur l'app avec register_blueprint()
#
# (Vous pouvez le faire dans ce même fichier ou dans un fichier séparé)


# ═══════════════════════════════════════════════════════════
# Exercice 5 — Variables d'environnement
# ═══════════════════════════════════════════════════════════
# TODO : Lisez la variable d'environnement API_VERSION (défaut: "1.0")
#   et incluez-la dans la réponse /health
#
# import os
# API_VERSION = os.getenv("API_VERSION", "1.0")


if __name__ == "__main__":
    # Données de test
    _livres.extend([
        {"id": 1, "titre": "Clean Code", "auteur": "R. Martin", "genre": "technique", "annee": 2008},
        {"id": 2, "titre": "Le Petit Prince", "auteur": "A. de Saint-Exupéry", "genre": "roman", "annee": 1943},
    ])
    _next_id = 3
    app.run(debug=True, port=5000)
