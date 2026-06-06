"""
Module 02 — Flask Bases
Solutions commentées
Lancez : python solutions.py
"""

import os
from flask import Flask, Blueprint, request, jsonify, abort

app = Flask(__name__)

# ── Config depuis l'environnement ────────────────────────
API_VERSION = os.getenv("API_VERSION", "1.0")

# ── Stockage en mémoire ───────────────────────────────────
_livres: list[dict] = [
    {"id": 1, "titre": "Clean Code",      "auteur": "R. Martin",          "genre": "technique", "annee": 2008},
    {"id": 2, "titre": "Le Petit Prince", "auteur": "A. de Saint-Exupéry","genre": "roman",     "annee": 1943},
    {"id": 3, "titre": "Dune",            "auteur": "F. Herbert",          "genre": "science-fiction", "annee": 1965},
]
_next_id: int = 4


# ── Blueprint livres ──────────────────────────────────────
livres_bp = Blueprint("livres", __name__, url_prefix="/api/livres")

@livres_bp.get("/")
def list_livres():
    # Pourquoi .get() : évite KeyError si le param est absent
    genre = request.args.get("genre")
    if genre:
        result = [l for l in _livres if l.get("genre") == genre]
    else:
        result = _livres
    return jsonify(result)

@livres_bp.get("/<int:livre_id>")
def get_livre(livre_id: int):
    livre = next((l for l in _livres if l["id"] == livre_id), None)
    # Pourquoi abort(404) : Flask gère l'exception et appelle notre handler
    if livre is None:
        abort(404, description=f"Livre #{livre_id} introuvable")
    return jsonify(livre)

@livres_bp.post("/")
def create_livre():
    global _next_id
    data = request.get_json(silent=True)
    # Pourquoi silent=True : ne lève pas d'exception si le body n'est pas du JSON
    if not data:
        return jsonify({"error": "Body JSON requis"}), 400

    titre  = data.get("titre",  "").strip()
    auteur = data.get("auteur", "").strip()
    if not titre:
        return jsonify({"error": "Le titre est obligatoire", "field": "titre"}), 400
    if not auteur:
        return jsonify({"error": "L'auteur est obligatoire", "field": "auteur"}), 400

    livre = {
        "id":     _next_id,
        "titre":  titre,
        "auteur": auteur,
        "genre":  data.get("genre", ""),
        "annee":  data.get("annee"),
    }
    _livres.append(livre)
    _next_id += 1
    # Pourquoi 201 : code HTTP standard pour une ressource créée avec succès
    return jsonify(livre), 201

@livres_bp.put("/<int:livre_id>")
def update_livre(livre_id: int):
    livre = next((l for l in _livres if l["id"] == livre_id), None)
    if livre is None:
        abort(404, description=f"Livre #{livre_id} introuvable")

    data = request.get_json(silent=True) or {}
    # Pourquoi itérer sur les clés autorisées : éviter les injections de champs
    for champ in ("titre", "auteur", "genre", "annee"):
        if champ in data:
            livre[champ] = data[champ]
    return jsonify(livre)

@livres_bp.delete("/<int:livre_id>")
def delete_livre(livre_id: int):
    global _livres
    avant = len(_livres)
    _livres = [l for l in _livres if l["id"] != livre_id]
    if len(_livres) == avant:
        abort(404, description=f"Livre #{livre_id} introuvable")
    # Pourquoi 204 et "" : standard REST — pas de body pour une suppression réussie
    return "", 204


# ── Routes principales ─────────────────────────────────────
@app.get("/health")
def health():
    return jsonify({"status": "ok", "version": API_VERSION, "service": "Bibliothèque API"})

# ── Enregistrement Blueprint ──────────────────────────────
app.register_blueprint(livres_bp)

# ── Gestionnaires d'erreurs globaux ───────────────────────
@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Ressource introuvable", "path": request.path, "detail": str(e.description)}), 404

@app.errorhandler(400)
def bad_request(e):
    return jsonify({"error": str(e.description)}), 400

@app.errorhandler(405)
def method_not_allowed(e):
    return jsonify({"error": "Méthode HTTP non autorisée"}), 405


if __name__ == "__main__":
    app.run(debug=True, port=5000)
