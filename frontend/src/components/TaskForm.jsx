import { useState, useEffect } from "react";
import Button from "./Button";
import { FiPlus, FiX } from "react-icons/fi";
import { fetchCategories, fetchTags, fetchTasks } from "../api/tasks";

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);
  const [dueDate, setDueDate] = useState("");
  const [dependencies, setDependencies] = useState([]);
  
  // Available options
  const [availableCategories, setAvailableCategories] = useState([]);
  const [availableTags, setAvailableTags] = useState([]);
  const [availableTasks, setAvailableTasks] = useState([]);

  useEffect(() => {
    loadOptions();
  }, []);

  const loadOptions = async () => {
    try {
      const [cats, tgs, tsks] = await Promise.all([
        fetchCategories(),
        fetchTags(),
        fetchTasks()
      ]);
      setAvailableCategories(cats);
      setAvailableTags(tgs);
      setAvailableTasks(tsks);
    } catch (error) {
      console.error("Failed to load options:", error);
    }
  };

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await onCreate({
      title: title.trim(),
      description: description.trim() ? description.trim() : null,
      status,
      priority,
      category: category.trim() || null,
      tags: tags,
      due_date: dueDate ? new Date(dueDate).toISOString() : null,
      dependencies: dependencies,
    });

    // Reset form
    setTitle("");
    setDescription("");
    setStatus("todo");
    setPriority("medium");
    setCategory("");
    setTags([]);
    setTagInput("");
    setDueDate("");
    setDependencies([]);
    
    // Reload options to include new category/tags
    loadOptions();
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      {/* Title + Description */}
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft placeholder:text-earth/40 focus:outline-none focus:ring-2 focus:ring-bay/50"
          placeholder="Task title (required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft placeholder:text-earth/40 focus:outline-none focus:ring-2 focus:ring-bay/50"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {/* Status, Priority, Category, Due Date */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {/* Status */}
        <div className="grid gap-1">
          <label className="text-xs font-medium text-earth/70">Status</label>
          <select
            className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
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
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Category */}
        <div className="grid gap-1">
          <label className="text-xs font-medium text-earth/70">Category</label>
          <input
            list="categories"
            className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft placeholder:text-earth/40 focus:outline-none focus:ring-2 focus:ring-bay/50"
            placeholder="e.g., work, personal"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <datalist id="categories">
            {availableCategories.map(cat => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>

        {/* Due Date */}
        <div className="grid gap-1">
          <label className="text-xs font-medium text-earth/70">Due Date</label>
          <input
            type="datetime-local"
            className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      {/* Tags */}
      <div className="grid gap-2">
        <label className="text-xs font-medium text-earth/70">Tags</label>
        <div className="flex flex-wrap gap-2 items-center">
          {tags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-bay/20 px-3 py-1 text-xs font-medium text-earth"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="hover:text-earth/70 transition-colors"
              >
                <FiX size={14} />
              </button>
            </span>
          ))}
          <input
            list="tags"
            className="flex-1 min-w-[150px] rounded-xl border border-earth/20 bg-white px-3 py-1.5 text-sm text-earth shadow-soft placeholder:text-earth/40 focus:outline-none focus:ring-2 focus:ring-bay/50"
            placeholder="Add tag and press Enter"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={handleKeyPress}
            onBlur={addTag}
          />
          <datalist id="tags">
            {availableTags.map(tag => (
              <option key={tag} value={tag} />
            ))}
          </datalist>
        </div>
      </div>

      {/* Dependencies */}
      <div className="grid gap-2">
        <label className="text-xs font-medium text-earth/70">
          Dependencies (tasks that must be completed first)
        </label>
        <select
          multiple
          className="rounded-xl border border-earth/20 bg-white px-3 py-2 text-sm text-earth shadow-soft focus:outline-none focus:ring-2 focus:ring-bay/50 min-h-[80px]"
          value={dependencies}
          onChange={(e) => setDependencies(Array.from(e.target.selectedOptions, option => parseInt(option.value)))}
        >
          {availableTasks.map(task => (
            <option key={task.id} value={task.id}>
              #{task.id} - {task.title} ({task.status})
            </option>
          ))}
        </select>
        <p className="text-xs text-earth/60">Hold Ctrl/Cmd to select multiple tasks</p>
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <Button
          type="submit"
          variant="accent"
          icon={FiPlus}
        >
          Add task
        </Button>
      </div>
    </form>
  );
}