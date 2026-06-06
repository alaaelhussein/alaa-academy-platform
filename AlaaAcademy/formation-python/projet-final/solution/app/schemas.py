from datetime import datetime
from typing import Generic, List, Optional, TypeVar
from pydantic import BaseModel, EmailStr, Field, field_validator

T = TypeVar("T")


# ── Pagination ────────────────────────────────────────────
class PaginatedResponse(BaseModel, Generic[T]):
    data: List[T]
    total: int
    page: int
    pages: int


# ── Auth ──────────────────────────────────────────────────
class UserCreate(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=8)


class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    role: str
    is_active: bool
    created_at: datetime
    model_config = {"from_attributes": True}


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class LoginRequest(BaseModel):
    email: str
    password: str


# ── Projects ──────────────────────────────────────────────
class ProjectCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = None
    status: str = "active"

    @field_validator("status")
    @classmethod
    def validate_status(cls, v: str) -> str:
        if v not in ("active", "completed", "archived"):
            raise ValueError("status doit etre active, completed ou archived")
        return v


class ProjectUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    status: Optional[str] = None


class TaskSummary(BaseModel):
    total: int
    todo: int
    in_progress: int
    done: int
    model_config = {"from_attributes": True}


class ProjectResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    owner_id: int
    status: str
    created_at: datetime
    model_config = {"from_attributes": True}


class ProjectDetailResponse(ProjectResponse):
    task_stats: Optional[TaskSummary] = None


# ── Tasks ─────────────────────────────────────────────────
class TaskCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = None
    assignee_id: Optional[int] = None
    status: str = "todo"
    priority: str = "medium"
    due_date: Optional[datetime] = None

    @field_validator("priority")
    @classmethod
    def validate_priority(cls, v: str) -> str:
        if v not in ("low", "medium", "high", "critical"):
            raise ValueError("priority doit etre low, medium, high ou critical")
        return v


class TaskUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    assignee_id: Optional[int] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    due_date: Optional[datetime] = None


class TaskStatusUpdate(BaseModel):
    status: str

    @field_validator("status")
    @classmethod
    def validate_status(cls, v: str) -> str:
        if v not in ("todo", "in_progress", "done"):
            raise ValueError("status doit etre todo, in_progress ou done")
        return v


class CommentResponse(BaseModel):
    id: int
    task_id: int
    author_id: int
    content: str
    created_at: datetime
    model_config = {"from_attributes": True}


class TaskResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    project_id: int
    assignee_id: Optional[int]
    status: str
    priority: str
    due_date: Optional[datetime]
    created_at: datetime
    model_config = {"from_attributes": True}


class TaskDetailResponse(TaskResponse):
    comments: List[CommentResponse] = []


# ── Stats ─────────────────────────────────────────────────
class StatsResponse(BaseModel):
    total_users: int
    total_projects: int
    total_tasks: int
    tasks_by_status: dict
    tasks_by_priority: dict
    completion_rate: float
