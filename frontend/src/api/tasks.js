const BASE = import.meta.env.VITE_API_BASE_URL;

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.detail) msg = data.detail;
    } catch {}
    throw new Error(msg);
  }

  if (res.status === 204) return null;
  return res.json();
}

export function fetchTasks({ 
  completed, 
  status, 
  priority, 
  category, 
  tags, 
  search, 
  overdue, 
  has_dependencies 
} = {}) {
  const params = new URLSearchParams();
  if (completed !== undefined && completed !== null) params.set("completed", String(completed));
  if (status) params.set("status", status);
  if (priority) params.set("priority", priority);
  if (category) params.set("category", category);
  if (tags && tags.length > 0) params.set("tags", tags.join(","));
  if (search) params.set("search", search);
  if (overdue !== undefined && overdue !== null) params.set("overdue", String(overdue));
  if (has_dependencies !== undefined && has_dependencies !== null) params.set("has_dependencies", String(has_dependencies));

  const qs = params.toString();
  return request(`/tasks${qs ? `?${qs}` : ""}`);
}

export function fetchTask(taskId) {
  return request(`/tasks/${taskId}`);
}

export function fetchStats() {
  return request("/tasks/stats");
}

export function createTask(payload) {
  return request("/tasks", { method: "POST", body: JSON.stringify(payload) });
}

export function updateTask(taskId, payload) {
  return request(`/tasks/${taskId}`, { method: "PUT", body: JSON.stringify(payload) });
}

export function deleteTask(taskId) {
  return request(`/tasks/${taskId}`, { method: "DELETE" });
}

export function deleteAllTasks() {
  return request("/tasks", { method: "DELETE" });
}

export function fetchCategories() {
  return request("/categories");
}

export function fetchTags() {
  return request("/tags");
}

export function fetchTaskDependencies(taskId) {
  return request(`/tasks/${taskId}/dependencies`);
}

export function fetchTaskDependents(taskId) {
  return request(`/tasks/${taskId}/dependents`);
}