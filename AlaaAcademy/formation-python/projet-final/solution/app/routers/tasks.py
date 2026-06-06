from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from app.database import get_db
from app import models, schemas
from app.dependencies import get_current_user, PaginationParams


def _get_task_or_404(task_id: int, db: Session) -> models.Task:
    task = db.execute(
        select(models.Task).where(models.Task.id == task_id)
    ).scalar_one_or_none()
    if not task:
        raise HTTPException(status_code=404, detail=f"Tache #{task_id} introuvable")
    return task


def _require_project_access(task: models.Task, user: models.User, db: Session) -> None:
    project = db.execute(
        select(models.Project).where(models.Project.id == task.project_id)
    ).scalar_one_or_none()
    if not project or project.owner_id != user.id:
        raise HTTPException(status_code=403, detail="Acces refuse")


# ── /projects/:id/tasks ───────────────────────────────────
project_tasks_router = APIRouter(
    prefix="/api/v1/projects/{project_id}/tasks",
    tags=["tasks"],
)


@project_tasks_router.get("", response_model=schemas.PaginatedResponse[schemas.TaskResponse])
def list_tasks(
    project_id: int,
    status:   Optional[str] = Query(None),
    priority: Optional[str] = Query(None),
    pagination: PaginationParams = Depends(),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    project = db.execute(
        select(models.Project).where(models.Project.id == project_id)
    ).scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="Projet introuvable")
    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Acces refuse")

    base = select(models.Task).where(models.Task.project_id == project_id)
    if status:
        base = base.where(models.Task.status == status)
    if priority:
        base = base.where(models.Task.priority == priority)

    total = db.execute(select(func.count()).select_from(base.subquery())).scalar()
    items = db.execute(base.offset(pagination.offset).limit(pagination.limit)).scalars().all()
    pages = max(1, (total + pagination.limit - 1) // pagination.limit)
    return {"data": items, "total": total, "page": pagination.page, "pages": pages}


@project_tasks_router.post("", response_model=schemas.TaskResponse, status_code=201)
def create_task(
    project_id: int,
    data: schemas.TaskCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    project = db.execute(
        select(models.Project).where(models.Project.id == project_id)
    ).scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="Projet introuvable")
    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Acces refuse")

    task = models.Task(**data.model_dump(), project_id=project_id)
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


# ── /tasks/:id ────────────────────────────────────────────
tasks_router = APIRouter(prefix="/api/v1/tasks", tags=["tasks"])


@tasks_router.get("/{task_id}", response_model=schemas.TaskDetailResponse)
def get_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    task = _get_task_or_404(task_id, db)
    _require_project_access(task, current_user, db)

    comments = db.execute(
        select(models.Comment).where(models.Comment.task_id == task_id)
    ).scalars().all()

    result = schemas.TaskDetailResponse.model_validate(task)
    result.comments = list(comments)
    return result


@tasks_router.put("/{task_id}", response_model=schemas.TaskResponse)
def update_task(
    task_id: int,
    data: schemas.TaskUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    task = _get_task_or_404(task_id, db)
    _require_project_access(task, current_user, db)

    for field, value in data.model_dump(exclude_none=True).items():
        setattr(task, field, value)
    db.commit()
    db.refresh(task)
    return task


@tasks_router.patch("/{task_id}/status", response_model=schemas.TaskResponse)
def update_task_status(
    task_id: int,
    data: schemas.TaskStatusUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    task = _get_task_or_404(task_id, db)
    _require_project_access(task, current_user, db)
    task.status = data.status
    db.commit()
    db.refresh(task)
    return task


@tasks_router.delete("/{task_id}", status_code=204)
def delete_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    task = _get_task_or_404(task_id, db)
    _require_project_access(task, current_user, db)
    db.delete(task)
    db.commit()
