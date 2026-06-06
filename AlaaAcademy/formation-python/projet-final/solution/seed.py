"""
Charge des donnees de test dans la base TaskManager.
Usage : python seed.py
"""
import os
import sys
from datetime import datetime, timedelta

sys.path.insert(0, os.path.dirname(__file__))

from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from app.database import Base
from app.models import User, Project, Task, Tag, Comment
from app.auth import hash_password

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./taskmanager.db")
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, connect_args=connect_args)


def seed():
    Base.metadata.create_all(bind=engine)

    with Session(engine) as db:
        # Purge
        for model in (Comment, Task, Project, User, Tag):
            db.query(model).delete()
        db.commit()

        # ── Utilisateurs ──────────────────────────────────
        alice   = User(username="alice",   email="alice@example.com",   password_hash=hash_password("password123"), role="admin")
        bob     = User(username="bob",     email="bob@example.com",     password_hash=hash_password("password123"))
        charlie = User(username="charlie", email="charlie@example.com", password_hash=hash_password("password123"))
        db.add_all([alice, bob, charlie])
        db.commit()

        # ── Tags ──────────────────────────────────────────
        tags = [
            Tag(name="backend",  color="#3776ab"),
            Tag(name="frontend", color="#f0c419"),
            Tag(name="bug",      color="#f85149"),
            Tag(name="feature",  color="#3fb950"),
            Tag(name="docs",     color="#79c0ff"),
        ]
        db.add_all(tags)
        db.commit()

        # ── Projets ───────────────────────────────────────
        p1 = Project(title="TaskManager API",     description="API REST FastAPI — projet principal",  owner_id=alice.id, status="active")
        p2 = Project(title="Dashboard Analytics", description="Tableaux de bord KPIs",               owner_id=alice.id, status="active")
        p3 = Project(title="Blog Personnel",      description="CMS Django minimal",                   owner_id=bob.id,   status="completed")
        db.add_all([p1, p2, p3])
        db.commit()

        # ── Taches ────────────────────────────────────────
        now = datetime.utcnow()
        tasks = [
            Task(title="Implémenter auth JWT",        description="Register/login/me avec bcrypt",       project_id=p1.id, assignee_id=alice.id,   status="done",        priority="critical", due_date=now - timedelta(days=2)),
            Task(title="CRUD Projects",               description="Endpoints avec ownership check",       project_id=p1.id, assignee_id=bob.id,     status="done",        priority="high"),
            Task(title="CRUD Tasks avec filtres",     description="Pagination + query params",            project_id=p1.id, assignee_id=bob.id,     status="in_progress", priority="high",     due_date=now + timedelta(days=3)),
            Task(title="Endpoint /stats",             description="KPIs globaux agreges",                 project_id=p1.id, assignee_id=charlie.id, status="todo",        priority="medium"),
            Task(title="Dockerfile multi-stage",      description="python:3.12-slim, utilisateur non-root", project_id=p1.id,                       status="todo",        priority="medium",   due_date=now + timedelta(days=7)),
            Task(title="Graphiques Chart.js",         description="Courbes CA mensuel",                   project_id=p2.id, assignee_id=charlie.id, status="in_progress", priority="medium"),
            Task(title="Export CSV",                  description="Donnees filtrees en CSV",              project_id=p2.id,                          status="todo",        priority="low",      due_date=now + timedelta(days=14)),
            Task(title="Setup Django + DRF",          description="Projet Django avec authentification",  project_id=p3.id, assignee_id=bob.id,     status="done",        priority="high"),
            Task(title="API Articles ViewSet",        description="ViewSet + Router DRF",                 project_id=p3.id, assignee_id=bob.id,     status="done",        priority="high"),
        ]
        db.add_all(tasks)
        db.commit()

        # ── Commentaires ──────────────────────────────────
        comments = [
            Comment(task_id=tasks[0].id, author_id=alice.id,   content="JWT implemente avec python-jose. Access token 30 min."),
            Comment(task_id=tasks[0].id, author_id=bob.id,     content="Teste avec Postman — fonctionne bien."),
            Comment(task_id=tasks[2].id, author_id=bob.id,     content="Pagination OK, filtres status et priority en cours."),
            Comment(task_id=tasks[5].id, author_id=charlie.id, content="Utilisation de Chart.js 4.x avec plugin annotation."),
        ]
        db.add_all(comments)
        db.commit()

        print(f"Seed termine : {3} users, {3} projets, {len(tasks)} taches, {len(comments)} commentaires")
        print("Connexion : alice@example.com / password123")


if __name__ == "__main__":
    seed()
