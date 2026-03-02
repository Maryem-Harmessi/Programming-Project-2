from fastapi import FastAPI, HTTPException, Query
from typing import List, Optional
from datetime import datetime

from .model import Task, TaskCreate, TaskUpdate, Priority, Status
from .storage import load_tasks, save_tasks

app = FastAPI(title="Task Management API")

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def compute_task_fields(task: dict, all_tasks: List[dict]) -> dict:
    """Compute is_overdue and can_start fields for a task"""
    # Check if task is overdue
    if task.get("due_date") and task.get("status") != "done":
        due_date = datetime.fromisoformat(task["due_date"]) if isinstance(task["due_date"], str) else task["due_date"]
        task["is_overdue"] = due_date < datetime.utcnow()
    else:
        task["is_overdue"] = False
    
    # Check if task can start (all dependencies are completed)
    dependencies = task.get("dependencies", [])
    if dependencies:
        task["can_start"] = all(
            any(t["id"] == dep_id and t.get("status") == "done" for t in all_tasks)
            for dep_id in dependencies
        )
    else:
        task["can_start"] = True
    
    return task

@app.get("/")
def root():
    return {"message": "API is running"}

@app.get("/tasks", response_model=List[Task])
def get_tasks(
    completed: Optional[bool] = None,
    priority: Optional[Priority] = None,
    status: Optional[Status] = None,
    category: Optional[str] = None,
    tags: Optional[str] = Query(None, description="Comma-separated list of tags"),
    search: Optional[str] = Query(None, description="Search in title and description"),
    overdue: Optional[bool] = None,
    has_dependencies: Optional[bool] = None,
):
    """
    Get all tasks with optional filtering:
    - completed: Filter by completion status
    - priority: Filter by priority level
    - status: Filter by task status
    - category: Filter by category
    - tags: Filter by tags (comma-separated)
    - search: Search in title and description
    - overdue: Filter overdue tasks
    - has_dependencies: Filter tasks with/without dependencies
    """
    tasks = load_tasks()
    
    # Compute fields for all tasks
    tasks = [compute_task_fields(t, tasks) for t in tasks]
    
    # Apply filters
    if completed is not None:
        tasks = [t for t in tasks if t.get("completed") == completed]

    if priority is not None:
        tasks = [t for t in tasks if t.get("priority") == priority]

    if status is not None:
        tasks = [t for t in tasks if t.get("status") == status]
    
    if category is not None:
        tasks = [t for t in tasks if t.get("category", "").lower() == category.lower()]
    
    if tags:
        tag_list = [tag.strip().lower() for tag in tags.split(",")]
        tasks = [t for t in tasks if any(tag in t.get("tags", []) for tag in tag_list)]
    
    if search:
        search_lower = search.lower()
        tasks = [
            t for t in tasks 
            if search_lower in t.get("title", "").lower() 
            or search_lower in t.get("description", "").lower()
        ]
    
    if overdue is not None:
        tasks = [t for t in tasks if t.get("is_overdue") == overdue]
    
    if has_dependencies is not None:
        if has_dependencies:
            tasks = [t for t in tasks if t.get("dependencies", [])]
        else:
            tasks = [t for t in tasks if not t.get("dependencies", [])]

    return tasks

@app.get("/tasks/stats")
def task_stats():
    """Get task statistics including categories and tags"""
    tasks = load_tasks()
    total = len(tasks)
    completed = sum(1 for t in tasks if t.get("completed") is True)
    pending = total - completed
    percentage = (completed / total * 100) if total > 0 else 0.0
    
    # Compute additional stats
    tasks_with_computed = [compute_task_fields(t, tasks) for t in tasks]
    overdue = sum(1 for t in tasks_with_computed if t.get("is_overdue"))
    with_due_date = sum(1 for t in tasks if t.get("due_date"))
    
    # Get all unique categories and tags
    categories = list(set(t.get("category") for t in tasks if t.get("category")))
    all_tags = []
    for t in tasks:
        all_tags.extend(t.get("tags", []))
    unique_tags = list(set(all_tags))
    
    # Count tasks by category
    category_counts = {}
    for cat in categories:
        category_counts[cat] = sum(1 for t in tasks if t.get("category") == cat)
    
    return {
        "total": total,
        "completed": completed,
        "pending": pending,
        "completion_percentage": round(percentage, 2),
        "overdue": overdue,
        "with_due_date": with_due_date,
        "categories": categories,
        "category_counts": category_counts,
        "tags": unique_tags,
        "tag_count": len(unique_tags)
    }

@app.get("/tasks/{task_id}", response_model=Task)
def get_task(task_id: int):
    """Get a specific task by ID"""
    tasks = load_tasks()
    for t in tasks:
        if t["id"] == task_id:
            return compute_task_fields(t, tasks)
    raise HTTPException(status_code=404, detail="Task not found")

@app.post("/tasks", response_model=Task)
def create_task(payload: TaskCreate):
    """Create a new task with optional tags, category, due date, and dependencies"""
    tasks = load_tasks()
    next_id = (max([t["id"] for t in tasks]) + 1) if tasks else 1
    now = datetime.utcnow()
    
    # Validate dependencies exist
    if payload.dependencies:
        existing_ids = {t["id"] for t in tasks}
        invalid_deps = [dep for dep in payload.dependencies if dep not in existing_ids]
        if invalid_deps:
            raise HTTPException(
                status_code=400, 
                detail=f"Invalid dependency IDs: {invalid_deps}"
            )
    
    new_task = {
        "id": next_id,
        "title": payload.title,
        "description": payload.description,
        "status": payload.status,
        "completed": (payload.status == "done"),
        "priority": payload.priority,
        "tags": payload.tags,
        "category": payload.category,
        "due_date": payload.due_date.isoformat() if payload.due_date else None,
        "dependencies": payload.dependencies,
        "is_overdue": False,
        "can_start": True,
        "created_at": now.isoformat(),
        "updated_at": now.isoformat(),
    }
    
    tasks.append(new_task)
    save_tasks(tasks)
    return compute_task_fields(new_task, tasks)

@app.put("/tasks/{task_id}", response_model=Task)
def update_task(task_id: int, payload: TaskUpdate):
    """Update a task with partial updates supported"""
    tasks = load_tasks()

    for i, t in enumerate(tasks):
        if t["id"] == task_id:
            # Validate dependencies if provided
            if payload.dependencies is not None:
                existing_ids = {task["id"] for task in tasks}
                invalid_deps = [dep for dep in payload.dependencies if dep not in existing_ids and dep != task_id]
                if invalid_deps:
                    raise HTTPException(
                        status_code=400,
                        detail=f"Invalid dependency IDs: {invalid_deps}"
                    )
                # Check for circular dependencies
                if task_id in payload.dependencies:
                    raise HTTPException(
                        status_code=400,
                        detail="Task cannot depend on itself"
                    )
            
            # Preserve original created_at timestamp
            original_created_at = t.get("created_at")
            
            # Update only provided fields
            updated = {
                "id": task_id,
                "title": payload.title if payload.title is not None else t.get("title"),
                "description": payload.description if payload.description is not None else t.get("description"),
                "status": payload.status if payload.status is not None else t.get("status"),
                "priority": payload.priority if payload.priority is not None else t.get("priority"),
                "tags": payload.tags if payload.tags is not None else t.get("tags", []),
                "category": payload.category if payload.category is not None else t.get("category"),
                "due_date": payload.due_date.isoformat() if payload.due_date is not None else t.get("due_date"),
                "dependencies": payload.dependencies if payload.dependencies is not None else t.get("dependencies", []),
                "completed": ((payload.status if payload.status is not None else t.get("status")) == "done"),
                "created_at": original_created_at,
                "updated_at": datetime.utcnow().isoformat()
            }
            
            tasks[i] = updated
            save_tasks(tasks)
            return compute_task_fields(updated, tasks)

    raise HTTPException(status_code=404, detail="Task not found")

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    """Delete a task and remove it from other tasks' dependencies"""
    tasks = load_tasks()
    new_tasks = [t for t in tasks if t["id"] != task_id]
    if len(new_tasks) == len(tasks):
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Remove this task from dependencies of other tasks
    for task in new_tasks:
        if "dependencies" in task and task_id in task["dependencies"]:
            task["dependencies"].remove(task_id)
    
    save_tasks(new_tasks)
    return {"message": f"Task {task_id} deleted"}

@app.delete("/tasks")
def delete_all_tasks():
    """Delete all tasks"""
    save_tasks([])
    return {"message": "All tasks deleted"}

@app.get("/categories", response_model=List[str])
def get_categories():
    """Get all unique categories"""
    tasks = load_tasks()
    categories = list(set(t.get("category") for t in tasks if t.get("category")))
    return sorted(categories)

@app.get("/tags", response_model=List[str])
def get_tags():
    """Get all unique tags"""
    tasks = load_tasks()
    all_tags = []
    for t in tasks:
        all_tags.extend(t.get("tags", []))
    return sorted(list(set(all_tags)))

@app.get("/tasks/{task_id}/dependencies", response_model=List[Task])
def get_task_dependencies(task_id: int):
    """Get all tasks that this task depends on"""
    tasks = load_tasks()
    task = next((t for t in tasks if t["id"] == task_id), None)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    dependencies = task.get("dependencies", [])
    dep_tasks = [compute_task_fields(t, tasks) for t in tasks if t["id"] in dependencies]
    return dep_tasks

@app.get("/tasks/{task_id}/dependents", response_model=List[Task])
def get_task_dependents(task_id: int):
    """Get all tasks that depend on this task"""
    tasks = load_tasks()
    task = next((t for t in tasks if t["id"] == task_id), None)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    dependents = [compute_task_fields(t, tasks) for t in tasks if task_id in t.get("dependencies", [])]
    return dependents