from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from app.database import get_db
from app import models, schemas
from app.dependencies import get_current_user, PaginationParams

router = APIRouter(prefix="/api/v1/projects", tags=["projects"])


def _get_project_or_404(project_id: int, db: Session) -> models.Project:
    project = db.execute(
        select(models.Project).where(models.Project.id == project_id)
    ).scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail=f"Projet #{project_id} introuvable")
    return project


def _require_owner(project: models.Project, user: models.User) -> None:
    if project.owner_id != user.id:
        raise HTTPException(status_code=403, detail="Acces refuse — vous n'etes pas le proprietaire")


@router.get("", response_model=schemas.PaginatedResponse[schemas.ProjectResponse])
def list_projects(
    pagination: PaginationParams = Depends(),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    base  = select(models.Project).where(models.Project.owner_id == current_user.id)
    total = db.execute(select(func.count()).select_from(base.subquery())).scalar()
    items = db.execute(base.offset(pagination.offset).limit(pagination.limit)).scalars().all()
    pages = max(1, (total + pagination.limit - 1) // pagination.limit)
    return {"data": items, "total": total, "page": pagination.page, "pages": pages}


@router.post("", response_model=schemas.ProjectResponse, status_code=201)
def create_project(
    data: schemas.ProjectCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    project = models.Project(**data.model_dump(), owner_id=current_user.id)
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.get("/{project_id}", response_model=schemas.ProjectDetailResponse)
def get_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    project = _get_project_or_404(project_id, db)
    _require_owner(project, current_user)

    tasks = db.execute(
        select(models.Task).where(models.Task.project_id == project_id)
    ).scalars().all()

    task_stats = schemas.TaskSummary(
        total=len(tasks),
        todo=sum(1 for t in tasks if t.status == "todo"),
        in_progress=sum(1 for t in tasks if t.status == "in_progress"),
        done=sum(1 for t in tasks if t.status == "done"),
    )
    result = schemas.ProjectDetailResponse.model_validate(project)
    result.task_stats = task_stats
    return result


@router.put("/{project_id}", response_model=schemas.ProjectResponse)
def update_project(
    project_id: int,
    data: schemas.ProjectUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    project = _get_project_or_404(project_id, db)
    _require_owner(project, current_user)

    for field, value in data.model_dump(exclude_none=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


@router.delete("/{project_id}", status_code=204)
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    project = _get_project_or_404(project_id, db)
    _require_owner(project, current_user)
    db.delete(project)
    db.commit()
