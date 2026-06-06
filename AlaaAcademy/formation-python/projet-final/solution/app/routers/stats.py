from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from app.database import get_db
from app import models, schemas
from app.dependencies import get_current_user

router = APIRouter(prefix="/api/v1", tags=["stats"])


@router.get("/stats", response_model=schemas.StatsResponse)
def get_stats(
    db: Session = Depends(get_db),
    _: models.User = Depends(get_current_user),
):
    total_users    = db.execute(select(func.count(models.User.id))).scalar()
    total_projects = db.execute(select(func.count(models.Project.id))).scalar()
    total_tasks    = db.execute(select(func.count(models.Task.id))).scalar()

    tasks_by_status: dict = {}
    for s in ("todo", "in_progress", "done"):
        tasks_by_status[s] = db.execute(
            select(func.count(models.Task.id)).where(models.Task.status == s)
        ).scalar()

    tasks_by_priority: dict = {}
    for p in ("low", "medium", "high", "critical"):
        tasks_by_priority[p] = db.execute(
            select(func.count(models.Task.id)).where(models.Task.priority == p)
        ).scalar()

    done_count      = tasks_by_status["done"]
    completion_rate = round(done_count / total_tasks * 100, 1) if total_tasks > 0 else 0.0

    return schemas.StatsResponse(
        total_users=total_users,
        total_projects=total_projects,
        total_tasks=total_tasks,
        tasks_by_status=tasks_by_status,
        tasks_by_priority=tasks_by_priority,
        completion_rate=completion_rate,
    )
