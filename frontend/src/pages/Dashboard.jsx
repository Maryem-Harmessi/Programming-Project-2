 import { useTasks } from '../hooks/useTasks';
import { useFilters } from '../hooks/useFilters';
import { useStats } from '../hooks/useStats';
import Filters from '../components/Filters';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Stats from '../components/Stats';
import SearchBar from '../components/SearchBar';
import CollapsibleSection from '../components/CollapsibleSection';
import Button from '../components/Button';
import { FiRefreshCw, FiTrash2, FiFilter, FiPlus } from 'react-icons/fi';

export default function Dashboard() {
  const { filters, setFilters } = useFilters();
  const { tasks, loading, error, createTask, toggleTaskDone, deleteTask, deleteAllTasks, loadTasks } = useTasks(filters);
  const { stats, loadStats } = useStats();

  const handleCreateTask = async (payload) => {
    await createTask(payload);
    await loadStats(); // Refresh stats after creating a task
  };

  const handleToggleTaskDone = async (task) => {
    await toggleTaskDone(task);
    await loadStats(); // Refresh stats after toggling task
  };

  const handleDeleteTask = async (id) => {
    await deleteTask(id);
    await loadStats(); // Refresh stats after deleting task
  };

  const handleDeleteAllTasks = async () => {
    await deleteAllTasks();
    await loadStats(); // Refresh stats after deleting all tasks
  };

  const handleRefresh = async () => {
    await loadTasks();
    await loadStats();
  };

  const handleSearch = (query) => {
    setFilters(prev => ({ ...prev, search: query }));
  };

  return (
    <div className="min-h-screen bg-sky text-earth">
      <div className="mx-auto max-w-5xl px-4 py-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl leading-tight">TaskFlow Pro</h1>
            <p className="mt-1 text-sm text-earth/70">
              Smart task management with dependencies, categories, and intelligent tracking
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              onClick={handleRefresh}
              disabled={loading}
              variant="secondary"
              icon={FiRefreshCw}
            >
              {loading ? 'Loading...' : 'Refresh'}
            </Button>

            <Button
              onClick={handleDeleteAllTasks}
              disabled={loading}
              variant="danger"
              icon={FiTrash2}
            >
              Delete all
            </Button>
          </div>
        </div>

        {/* Error */}
        {error ? (
          <div className="mt-6 rounded-xl border border-earth/20 bg-bay/40 p-4 text-sm">
            {error}
          </div>
        ) : null}

        {/* Stats */}
        <div className="mt-6 rounded-xl border border-earth/15 bg-cream p-6 shadow-soft">
          <Stats stats={stats} />
        </div>

        {/* Search Bar  */}
        <div className="mt-6">
          <SearchBar onSearch={handleSearch} placeholder="Search tasks by title or description..." />
        </div>

        {/* Filters */}
        <CollapsibleSection 
          title="Filter Tasks" 
          icon={FiFilter}
          defaultOpen={false}
          className="mt-6"
        >
          <Filters filters={filters} setFilters={setFilters} />
        </CollapsibleSection>

        {/* Create Task Form */}
        <CollapsibleSection 
          title="Create New Task" 
          icon={FiPlus}
          defaultOpen={false}
          className="mt-6"
        >
          <TaskForm onCreate={handleCreateTask} />
        </CollapsibleSection>

        {/* Task List */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-earth">
              Tasks ({tasks.length})
            </h2>
            {tasks.length > 0 && (
              <div className="text-sm text-earth/70">
                {tasks.filter(t => t.status === 'done').length} completed
              </div>
            )}
          </div>
          
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-sm text-earth/70">Loading tasks...</div>
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onToggleDone={handleToggleTaskDone}
              onDelete={handleDeleteTask}
            />
          )}
        </div>
      </div>
    </div>
  );
}