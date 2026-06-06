"""Module 04 — SQLAlchemy : Exercices."""
from __future__ import annotations

# ─────────────────────────────────────────────────────────────
# EXERCICE 1 : Modèles User + Task
# ─────────────────────────────────────────────────────────────
# TODO 1 : Créez les modèles SQLAlchemy 2.x suivants :
#   - User : id (PK), email (unique), username, hashed_password,
#            is_active (bool, default=True), created_at (datetime, default=now)
#   - Task : id (PK), title (str 200), description (Text, nullable),
#            status (str, default="todo"), due_date (datetime, nullable),
#            project_id (FK→projects.id), assignee_id (FK→users.id, nullable),
#            created_at (datetime, default=now)
#   - Project : id (PK), name (str 200), owner_id (FK→users.id)
#   Ajoutez les relationship() entre User↔Project, User↔Task, Project↔Task
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 2 : Insérer des données de test
# ─────────────────────────────────────────────────────────────
# TODO 2 : Créez une fonction `seed_database(db: Session)` qui insère :
#   - 2 utilisateurs : alice@test.com et bob@test.com
#   - 1 projet pour Alice : "Formation Python"
#   - 3 tâches pour ce projet :
#       * "Installer FastAPI" — status="done" — assignée à Alice
#       * "Créer les modèles SQLAlchemy" — status="in_progress" — assignée à Bob
#       * "Déployer sur Docker" — status="todo" — non assignée
#   Utilisez db.add_all() pour ajouter plusieurs objets en une fois
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 3 : Query avec joinedload
# ─────────────────────────────────────────────────────────────
# TODO 3 : Créez une fonction `get_tasks_by_project(db, project_id, status=None)`:
#   - Utilise select(Task).options(joinedload(Task.assignee))
#   - Filtre par project_id
#   - Si status est fourni, filtre aussi par status
#   - Ordonne par created_at descendant
#   - Retourne une liste de Task avec l'assignee chargé (pas de lazy load)
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 4 : Stats par projet
# ─────────────────────────────────────────────────────────────
# TODO 4 : Créez une fonction `get_project_stats(db, project_id)` qui retourne:
#   {
#     "total_tasks": int,
#     "done_tasks": int,
#     "in_progress_tasks": int,
#     "todo_tasks": int,
#     "completion_rate": float (0.0 à 100.0),
#   }
#   Utilisez func.count() avec des conditions, en une seule requête SQL
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 5 : Migration Alembic
# ─────────────────────────────────────────────────────────────
# TODO 5 : (Pratique en dehors du script)
#   1. pip install alembic
#   2. alembic init alembic
#   3. Modifiez alembic/env.py pour pointer sur vos modèles
#      (target_metadata = Base.metadata)
#   4. alembic revision --autogenerate -m "initial schema"
#   5. Inspectez le fichier généré dans alembic/versions/
#   6. alembic upgrade head
#   7. Ajoutez un champ `priority: Mapped[int] = mapped_column(default=0)`
#      à Task, puis regénérez une migration
#
# Documentez ici les commandes que vous avez exécutées et les résultats :
# alembic revision --autogenerate -m "..."
# → Fichier créé : alembic/versions/xxxx_...py
# alembic upgrade head
# → Résultat : ...
