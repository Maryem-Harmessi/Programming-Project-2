export default function Filters({ filters, setFilters }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      {/* Status */}
      <div className="grid gap-1">
        <label className="text-xs font-medium text-earth/70">Status</label>
        <select
          className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
          value={filters.status}
          onChange={(e) =>
            setFilters((f) => ({ ...f, status: e.target.value }))
          }
        >
          <option value="">All</option>
          <option value="todo">To do</option>
          <option value="in_progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* Priority */}
      <div className="grid gap-1">
        <label className="text-xs font-medium text-earth/70">Priority</label>
        <select
          className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
          value={filters.priority}
          onChange={(e) =>
            setFilters((f) => ({ ...f, priority: e.target.value }))
          }
        >
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* Completed */}
      <div className="grid gap-1">
        <label className="text-xs font-medium text-earth/70">Completed</label>
        <select
          className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
          value={filters.completed}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              completed: e.target.value,
            }))
          }
        >
          <option value="">All</option>
          <option value="true">true</option>
          <option value="false">false</option>
        </select>
      </div>

      {/* Reset button */}
      <button
        onClick={() =>
          setFilters({ status: "", priority: "", completed: "" })
        }
        className="ml-auto rounded-xl bg-sage px-4 py-2 text-sm font-semibold text-earth shadow-soft hover:opacity-90"
      >
        Reset
      </button>
    </div>
  );
}