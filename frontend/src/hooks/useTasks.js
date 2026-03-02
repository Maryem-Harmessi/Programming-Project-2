import { useState, useEffect } from 'react';
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  deleteAllTasks,
} from '../api/tasks';

export function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const completed =
        filters.completed === '' ? null : filters.completed === 'true';

      const data = await fetchTasks({
        completed,
        status: filters.status || null,
        priority: filters.priority || null,
        category: filters.category || null,
        tags: filters.tags && filters.tags.length > 0 ? filters.tags : null,
        search: filters.search || null,
        overdue: filters.overdue === '' ? null : filters.overdue === 'true',
        has_dependencies: filters.has_dependencies === '' ? null : filters.has_dependencies === 'true',
      });

      setTasks(data);
    } catch (e) {
      setError(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [
    filters.status, 
    filters.priority, 
    filters.completed, 
    filters.category, 
    filters.tags, 
    filters.search, 
    filters.overdue, 
    filters.has_dependencies
  ]);

  const handleCreateTask = async (payload) => {
    try {
      await createTask(payload);
      await loadTasks();
    } catch (e) {
      setError(e.message || 'Failed to create task');
    }
  };

  const handleToggleTaskDone = async (task) => {
    try {
      const nextStatus = task.status === 'done' ? 'in_progress' : 'done';
      const updated = {
        ...task,
        status: nextStatus,
        completed: nextStatus === 'done',
      };
      await updateTask(task.id, updated);
      await loadTasks();
    } catch (e) {
      setError(e.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      await loadTasks();
    } catch (e) {
      setError(e.message || 'Failed to delete task');
    }
  };

  const handleDeleteAllTasks = async () => {
    try {
      await deleteAllTasks();
      await loadTasks();
    } catch (e) {
      setError(e.message || 'Failed to delete all tasks');
    }
  };

  return {
    tasks,
    loading,
    error,
    loadTasks,
    createTask: handleCreateTask,
    toggleTaskDone: handleToggleTaskDone,
    deleteTask: handleDeleteTask,
    deleteAllTasks: handleDeleteAllTasks,
  };
}