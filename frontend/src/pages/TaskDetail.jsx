import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchTask, updateTask, deleteTask } from '../api/tasks';
import Button from '../components/Button';
import { FiEdit, FiTrash2, FiSave, FiX } from 'react-icons/fi';

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    status: '',
    priority: '',
  });

  useEffect(() => {
    loadTask();
  }, [id]);

  const loadTask = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch the specific task by ID
      const foundTask = await fetchTask(id);
      
      setTask(foundTask);
      setEditForm({
        title: foundTask.title,
        description: foundTask.description || '',
        status: foundTask.status,
        priority: foundTask.priority,
      });
    } catch (e) {
      setError(e.message || 'Failed to load task');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const updated = {
        id: task.id,
        title: editForm.title,
        description: editForm.description,
        status: editForm.status,
        priority: editForm.priority,
        completed: editForm.status === 'done',
        created_at: task.created_at,
        updated_at: task.updated_at
      };
      await updateTask(task.id, updated);
      setTask(updated);
      setEditing(false);
    } catch (e) {
      setError(e.message || 'Failed to update task');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(task.id);
        navigate('/');
      } catch (e) {
        setError(e.message || 'Failed to delete task');
      }
    }
  };

  const statusStyle = (status) => {
    if (status === 'done') return 'bg-sage text-earth border border-earth/20';
    if (status === 'in_progress') return 'bg-bay text-earth border border-earth/20';
    return 'bg-white text-earth border border-earth/20';
  };

  const priorityStyle = (priority) => {
    if (priority === 'high') return 'bg-bay text-earth border border-earth/20';
    if (priority === 'medium') return 'bg-sage text-earth border border-earth/20';
    return 'bg-white text-earth border border-earth/20';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-sky text-earth">
        <div className="mx-auto max-w-3xl px-4 py-10">
          <div className="flex items-center justify-center py-12">
            <div className="text-sm text-earth/70">Loading task...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !task) {
    return (
      <div className="min-h-screen bg-sky text-earth">
        <div className="mx-auto max-w-3xl px-4 py-10">
          <Link 
            to="/" 
            className="inline-flex items-center text-sm text-earth/70 hover:text-earth mb-6"
          >
            ← Back to Dashboard
          </Link>
          <div className="rounded-xl border border-earth/20 bg-bay/40 p-4 text-sm">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky text-earth">
      <div className="mx-auto max-w-3xl px-4 py-10">
        {/* Navigation */}
        <Link 
          to="/" 
          className="inline-flex items-center text-sm text-earth/70 hover:text-earth mb-6 transition-colors"
        >
          ← Back to Dashboard
        </Link>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-earth/20 bg-bay/40 p-4 text-sm">
            {error}
          </div>
        )}

        {/* Task Detail */}
        <div className="rounded-xl border border-earth/15 bg-cream p-6 shadow-soft">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-earth">
                Task #{task?.id}
              </h1>
              <p className="text-sm text-earth/70 mt-1">
                Task details and management
              </p>
            </div>
            
            <div className="flex gap-2">
              {!editing ? (
                <>
                  <Button
                    onClick={() => setEditing(true)}
                    variant="primary"
                    icon={FiEdit}
                  >
                    Edit
                  </Button>
                  <Button
                    onClick={handleDelete}
                    variant="danger"
                    icon={FiTrash2}
                  >
                    Delete
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={handleSave}
                    variant="accent"
                    icon={FiSave}
                  >
                    Save
                  </Button>
                  <Button
                    onClick={() => setEditing(false)}
                    variant="ghost"
                    icon={FiX}
                  >
                    Cancel
                  </Button>
                </>
              )}
            </div>
          </div>

          {editing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-earth/70 mb-2">Title</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-earth/70 mb-2">Description</label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-earth/70 mb-2">Status</label>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
                  >
                    <option value="todo">To do</option>
                    <option value="in_progress">In progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-earth/70 mb-2">Priority</label>
                  <select
                    value={editForm.priority}
                    onChange={(e) => setEditForm(prev => ({ ...prev, priority: e.target.value }))}
                    className="w-full rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold text-earth mb-2">{task?.title}</h2>
                {task?.description && (
                  <p className="text-earth/70">{task.description}</p>
                )}
              </div>
              
              <div className="flex gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(task?.status)}`}>
                  {task?.status?.replace('_', ' ')}
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${priorityStyle(task?.priority)}`}>
                  {task?.priority} priority
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}