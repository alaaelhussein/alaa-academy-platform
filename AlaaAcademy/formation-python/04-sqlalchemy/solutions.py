"""Module 04 — SQLAlchemy : Solutions."""
from __future__ import annotations

from datetime import datetime
from typing import Optional

from sqlalchemy import (
    Integer, String, Text, Boolean, DateTime, ForeignKey,
    Column, Table, func, select, and_,
)
from sqlalchemy.orm import (
    DeclarativeBase, Mapped, mapped_column, relationship,
    Session, joinedload, selectinload,
)

# ─────────────────────────────────────────────────────────────
# SOLUTION 1 : Modèles User + Task + Project
# ─────────────────────────────────────────────────────────────

class Base(DeclarativeBase):
    pass

# Table d'association many-to-many Task ↔ Tag
task_tags = Table(
    "task_tags",
    Base.metadata,
    Column("task_id", Integer, ForeignKey("tasks.id", ondelete="CASCADE"), primary_key=True),
    Column("tag_id", Integer, ForeignKey("tags.id", ondelete="CASCADE"), primary_key=True),
)


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    username: Mapped[str] = mapped_column(String(50), unique=True)
    hashed_password: Mapped[str] = mapped_column(String(255))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())

    # Pourquoi : relationship() crée la navigation ORM sans requête SQL supplémentaire
    projects: Mapped[list["Project"]] = relationship("Project", back_populates="owner")
    tasks: Mapped[list["Task"]] = relationship("Task", back_populates="assignee")

    def __repr__(self) -> str:
        return f"<User id={self.id} email={self.email!r}>"


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(200))
    description: Mapped[Optional[str]] = mapped_column(Text)
    owner_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())

    owner: Mapped[User] = relationship("User", back_populates="projects")
    # Pourquoi cascade="all, delete-orphan" : supprimer les tâches orphelines auto
    tasks: Mapped[list["Task"]] = relationship(
        "Task", back_populates="project", cascade="all, delete-orphan"
    )


class Tag(Base):
    __tablename__ = "tags"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50), unique=True)
    color: Mapped[str] = mapped_column(String(7), default="#3776ab")  # hex color

    tasks: Mapped[list["Task"]] = relationship("Task", secondary=task_tags, back_populates="tags")


class Task(Base):
    __tablename__ = "tasks"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    description: Mapped[Optional[str]] = mapped_column(Text)
    # Pourquoi str plutôt qu'Enum SQL : plus flexible pour les migrations
    status: Mapped[str] = mapped_column(String(50), default="todo", index=True)
    due_date: Mapped[Optional[datetime]] = mapped_column(DateTime)
    project_id: Mapped[int] = mapped_column(ForeignKey("projects.id", ondelete="CASCADE"), index=True)
    assignee_id: Mapped[Optional[int]] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    updated_at: Mapped[Optional[datetime]] = mapped_column(DateTime, onupdate=func.now())

    project: Mapped[Project] = relationship("Project", back_populates="tasks")
    assignee: Mapped[Optional[User]] = relationship("User", back_populates="tasks")
    tags: Mapped[list[Tag]] = relationship("Tag", secondary=task_tags, back_populates="tasks")

    def __repr__(self) -> str:
        return f"<Task id={self.id} title={self.title!r} status={self.status!r}>"


class Comment(Base):
    __tablename__ = "comments"

    id: Mapped[int] = mapped_column(primary_key=True)
    content: Mapped[str] = mapped_column(Text)
    task_id: Mapped[int] = mapped_column(ForeignKey("tasks.id", ondelete="CASCADE"), index=True)
    author_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())


# ─────────────────────────────────────────────────────────────
# SOLUTION 2 : Insérer des données de test
# ─────────────────────────────────────────────────────────────

def seed_database(db: Session) -> None:
    # Pourquoi db.add_all : une seule opération DB au lieu de N appels db.add()
    alice = User(email="alice@test.com", username="alice", hashed_password="hashed_xxx")
    bob = User(email="bob@test.com", username="bob", hashed_password="hashed_yyy")
    db.add_all([alice, bob])
    db.flush()  # Obtenir les IDs sans commit

    project = Project(name="Formation Python", owner_id=alice.id)
    db.add(project)
    db.flush()

    tasks = [
        Task(title="Installer FastAPI", status="done", project_id=project.id, assignee_id=alice.id),
        Task(title="Créer les modèles SQLAlchemy", status="in_progress", project_id=project.id, assignee_id=bob.id),
        Task(title="Déployer sur Docker", status="todo", project_id=project.id),
    ]
    db.add_all(tasks)
    db.commit()
    print(f"Seed terminé : {len(tasks)} tâches créées")


# ─────────────────────────────────────────────────────────────
# SOLUTION 3 : Query avec joinedload
# ─────────────────────────────────────────────────────────────

def get_tasks_by_project(
    db: Session, project_id: int, status: str | None = None
) -> list[Task]:
    # Pourquoi joinedload : évite le problème N+1 quand on accède à task.assignee
    stmt = (
        select(Task)
        .where(Task.project_id == project_id)
        .options(joinedload(Task.assignee))
        .order_by(Task.created_at.desc())
    )
    if status:
        stmt = stmt.where(Task.status == status)
    # Pourquoi .unique() : nécessaire avec joinedload pour dédupliquer les rows
    return list(db.execute(stmt).unique().scalars().all())


# ─────────────────────────────────────────────────────────────
# SOLUTION 4 : Stats par projet
# ─────────────────────────────────────────────────────────────

def get_project_stats(db: Session, project_id: int) -> dict:
    # Pourquoi une seule requête avec func.sum + cast : évite N requêtes COUNT séparées
    stmt = select(
        func.count(Task.id).label("total"),
        func.sum((Task.status == "done").cast(Integer)).label("done"),
        func.sum((Task.status == "in_progress").cast(Integer)).label("in_progress"),
        func.sum((Task.status == "todo").cast(Integer)).label("todo"),
    ).where(Task.project_id == project_id)

    row = db.execute(stmt).one()
    total = row.total or 0
    done = row.done or 0

    return {
        "total_tasks": total,
        "done_tasks": done,
        "in_progress_tasks": row.in_progress or 0,
        "todo_tasks": row.todo or 0,
        # Pourquoi max(total, 1) : éviter la division par zéro
        "completion_rate": round(done / max(total, 1) * 100, 1),
    }


# ─────────────────────────────────────────────────────────────
# FONCTIONS CRUD SUPPLÉMENTAIRES (fil rouge TaskAPI)
# ─────────────────────────────────────────────────────────────

def get_user(db: Session, user_id: int) -> User | None:
    # Pourquoi db.get : optimisé pour les lookups par PK (utilise le cache de session)
    return db.get(User, user_id)


def create_task(db: Session, title: str, project_id: int, assignee_id: int | None = None) -> Task:
    task = Task(title=title, project_id=project_id, assignee_id=assignee_id)
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def update_task_status(db: Session, task_id: int, new_status: str) -> Task | None:
    task = db.get(Task, task_id)
    if task is None:
        return None
    # Pourquoi modifier l'attribut directement : SQLAlchemy détecte le changement (dirty tracking)
    task.status = new_status
    db.commit()
    db.refresh(task)
    return task
