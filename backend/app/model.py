from pydantic import BaseModel, Field, validator
from typing import Literal, List, Optional
from datetime import datetime

Status = Literal["todo", "in_progress", "done"]
Priority = Literal["low", "medium", "high"]

class Task(BaseModel):
    id: int
    title: str
    description: str | None = None

    status: Status = "todo"
    completed: bool = False
    priority: Priority = "medium"
    
    tags: List[str] = Field(default_factory=list)
    category: str | None = None
    due_date: datetime | None = None
    dependencies: List[int] = Field(default_factory=list)
    
    # Computed fields
    is_overdue: bool = False
    can_start: bool = True

    created_at: datetime | None = None
    updated_at: datetime | None = None

    @validator('tags')
    def validate_tags(cls, v):
        # Remove duplicates and empty strings, convert to lowercase
        return list(set(tag.lower().strip() for tag in v if tag.strip()))

    @validator('category')
    def validate_category(cls, v):
        if v:
            return v.lower().strip()
        return v

class TaskCreate(BaseModel):
    title: str
    description: str | None = None
    status: Status = "todo"
    priority: Priority = "medium"
    tags: List[str] = Field(default_factory=list)
    category: str | None = None
    due_date: datetime | None = None
    dependencies: List[int] = Field(default_factory=list)

    @validator('tags')
    def validate_tags(cls, v):
        return list(set(tag.lower().strip() for tag in v if tag.strip()))

    @validator('category')
    def validate_category(cls, v):
        if v:
            return v.lower().strip()
        return v

class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    status: Status | None = None
    priority: Priority | None = None
    tags: List[str] | None = None
    category: str | None = None
    due_date: datetime | None = None
    dependencies: List[int] | None = None

    @validator('tags')
    def validate_tags(cls, v):
        if v is not None:
            return list(set(tag.lower().strip() for tag in v if tag.strip()))
        return v

    @validator('category')
    def validate_category(cls, v):
        if v:
            return v.lower().strip()
        return v

class TaskSearch(BaseModel):
    query: str | None = None
    status: Status | None = None
    priority: Priority | None = None
    category: str | None = None
    tags: List[str] | None = None
    completed: bool | None = None
    overdue: bool | None = None
    has_due_date: bool | None = None
    limit: int = Field(default=100, ge=1, le=1000)
    offset: int = Field(default=0, ge=0)
