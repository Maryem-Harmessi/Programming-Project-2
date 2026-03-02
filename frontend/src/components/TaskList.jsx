import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import { FiEye, FiCheck, FiX, FiTrash2, FiClock, FiAlertCircle, FiLink } from 'react-icons/fi';

// Task status configuration
const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  DONE: 'done'
};

// Task priority configuration
const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

// Status styling configuration
const statusConfig = {
  [TASK_STATUS.DONE]: {
    className: 'bg-sage text-earth border border-earth/20',
    label: 'Done'
  },
  [TASK_STATUS.IN_PROGRESS]: {
    className: 'bg-bay text-earth border border-earth/20',
    label: 'In Progress'
  },
  [TASK_STATUS.TODO]: {
    className: 'bg-white text-earth border border-earth/20',
    label: 'To Do'
  }
};

// Priority styling configuration
const priorityConfig = {
  [TASK_PRIORITY.HIGH]: {
    className: 'bg-bay text-earth border border-earth/20',
    label: 'High Priority'
  },
  [TASK_PRIORITY.MEDIUM]: {
    className: 'bg-sage text-earth border border-earth/20',
    label: 'Medium Priority'
  },
  [TASK_PRIORITY.LOW]: {
    className: 'bg-white text-earth border border-earth/20',
    label: 'Low Priority'
  }
};

// Badge Component
const Badge = ({ type, value, className = '' }) => {
  const config = type === 'status' ? statusConfig[value] : priorityConfig[value];
  
  return (
    <span
      className={`
        inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium 
        whitespace-nowrap transition-colors
        ${config?.className || 'bg-gray-100 text-gray-800'}
        ${className}
      `}
      aria-label={config?.label || value}
    >
      {config?.label || value}
    </span>
  );
};

// Task Header Component
const TaskHeader = ({ task }) => {
  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col space-y-3 sm:flex-row sm:items-start sm:justify-between sm:space-y-0">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-earth leading-tight">
            <Link 
              to={`/task/${task.id}`}
              className="hover:text-bay transition-colors focus:outline-none focus:text-bay"
              aria-label={`View details for task: ${task.title}`}
            >
              <span className="text-earth/60 text-sm">#{task.id}</span>
              <span className="ml-2">{task.title}</span>
            </Link>
          </h3>
          
          {task.description && (
            <p className="mt-2 text-sm text-earth/70 leading-relaxed">
              {task.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:ml-4">
          <Badge type="status" value={task.status} />
          <Badge type="priority" value={task.priority} />
        </div>
      </div>

      {/* Additional metadata */}
      <div className="flex flex-wrap items-center gap-3 text-xs text-earth/70">
        {/* Category */}
        {task.category && (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-earth/5">
            <span className="font-medium">Category:</span> {task.category}
          </span>
        )}

        {/* Due Date */}
        {task.due_date && (
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md ${
            task.is_overdue ? 'bg-bay/20 text-earth font-medium' : 'bg-earth/5'
          }`}>
            <FiClock size={12} />
            {task.is_overdue && <FiAlertCircle size={12} className="text-bay" />}
            {formatDueDate(task.due_date)}
            {task.is_overdue && <span className="font-medium">(Overdue)</span>}
          </span>
        )}

        {/* Dependencies */}
        {task.dependencies && task.dependencies.length > 0 && (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-earth/5">
            <FiLink size={12} />
            {task.dependencies.length} {task.dependencies.length === 1 ? 'dependency' : 'dependencies'}
            {!task.can_start && <span className="text-bay font-medium">(Blocked)</span>}
          </span>
        )}
      </div>

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {task.tags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-bay/10 px-2.5 py-0.5 text-xs font-medium text-earth"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// Task Actions Component
const TaskActions = ({ task, onToggleDone, onDelete }) => {
  const isDone = task.status === TASK_STATUS.DONE;
  
  return (
    <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-earth/10">
      <Link to={`/task/${task.id}`} className="flex-shrink-0">
        <Button 
          variant="ghost" 
          icon={FiEye}
          size="sm"
          aria-label={`View details for ${task.title}`}
        >
          View Details
        </Button>
      </Link>
      
      <Button
        onClick={() => onToggleDone(task)}
        variant={isDone ? "secondary" : "sage"}
        icon={isDone ? FiX : FiCheck}
        size="sm"
        aria-label={`Mark task as ${isDone ? 'in progress' : 'done'}`}
      >
        Mark {isDone ? 'In Progress' : 'Done'}
      </Button>

      <Button 
        onClick={() => onDelete(task.id)}
        variant="danger"
        icon={FiTrash2}
        size="sm"
        aria-label={`Delete task: ${task.title}`}
      >
        Delete
      </Button>
    </div>
  );
};

// Task Item Component
const TaskItem = ({ task, onToggleDone, onDelete }) => (
  <li className="group">
    <article 
      className="
        block rounded-xl border border-earth/15 bg-cream p-6 
        shadow-soft transition-all duration-200 
        hover:shadow-lg hover:border-earth/25
        focus-within:ring-2 focus-within:ring-bay/20 focus-within:ring-offset-2
      "
      aria-labelledby={`task-${task.id}-title`}
    >
      <TaskHeader task={task} />
      <TaskActions 
        task={task} 
        onToggleDone={onToggleDone} 
        onDelete={onDelete} 
      />
    </article>
  </li>
);

// Empty State Component
const EmptyState = () => (
  <div className="text-center py-12">
    <div className="mx-auto w-24 h-24 bg-earth/5 rounded-full flex items-center justify-center mb-4">
      <FiCheck className="w-8 h-8 text-earth/30" />
    </div>
    <h3 className="text-lg font-medium text-earth mb-2">No tasks found</h3>
    <p className="text-sm text-earth/70 max-w-sm mx-auto">
      Get started by creating your first task using the form above.
    </p>
  </div>
);

// Main TaskList Component
const TaskList = ({ 
  tasks = [], 
  onToggleDone, 
  onDelete,
  loading = false,
  className = ''
}) => {
  // Loading state
  if (loading) {
    return (
      <div className="space-y-4" aria-label="Loading tasks">
        {[...Array(3)].map((_, index) => (
          <div 
            key={index}
            className="animate-pulse rounded-xl border border-earth/15 bg-cream p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="h-4 bg-earth/10 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-earth/5 rounded w-1/2"></div>
              </div>
              <div className="flex gap-2">
                <div className="h-6 bg-earth/10 rounded-full w-16"></div>
                <div className="h-6 bg-earth/10 rounded-full w-20"></div>
              </div>
            </div>
            <div className="flex gap-2 pt-4 border-t border-earth/10">
              <div className="h-8 bg-earth/10 rounded w-24"></div>
              <div className="h-8 bg-earth/10 rounded w-20"></div>
              <div className="h-8 bg-earth/10 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Empty state
  if (!tasks.length) {
    return <EmptyState />;
  }

  // Task list
  return (
    <div className={`space-y-6 ${className}`}>
      <ul className="space-y-8" role="list" aria-label="Task list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleDone={onToggleDone}
            onDelete={onDelete}
          />
        ))}
      </ul>
      
      {/* Task count summary */}
      <div className="text-center pt-4 border-t border-earth/10">
        <p className="text-sm text-earth/70">
          Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          {tasks.length > 0 && (
            <span className="ml-2">
              • {tasks.filter(t => t.status === TASK_STATUS.DONE).length} completed
            </span>
          )}
        </p>
      </div>
    </div>
  );
};

export default TaskList;