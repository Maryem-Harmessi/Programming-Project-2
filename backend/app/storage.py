import json
import os
from typing import List, Dict, Any

TASKS_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "tasks.txt")

def load_tasks() -> List[Dict[str, Any]]:
    if not os.path.exists(TASKS_FILE):
        return []
    tasks: List[Dict[str, Any]] = []
    with open(TASKS_FILE, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            tasks.append(json.loads(line))
    return tasks

def save_tasks(tasks: List[Dict[str, Any]]) -> None:
    with open(TASKS_FILE, "w", encoding="utf-8") as f:
        for task in tasks:
            f.write(json.dumps(task) + "\n")