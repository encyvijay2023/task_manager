import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ClipboardList, Filter, ListChecks, Plus, Search } from "lucide-react";

import { createTask, deleteTask, getTasks, updateTask } from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const emptyTask = {
  title: "",
  description: "",
  priority: "medium",
  status: "todo",
  due_date: "",
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [formTask, setFormTask] = useState(emptyTask);
  const [editingId, setEditingId] = useState(null);
  const [filters, setFilters] = useState({ search: "", status: "all", priority: "all" });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    setIsLoading(true);
    setError("");

    try {
      const data = await getTasks();
      setTasks(data || []);
    } catch (err) {
      setError("Could not load tasks. Start the Django server and check your database settings.");
    } finally {
      setIsLoading(false);
    }
  }

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = `${task.title} ${task.description}`.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.status === "all" || task.status === filters.status;
      const matchesPriority = filters.priority === "all" || task.priority === filters.priority;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, filters]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((task) => task.status === "done").length;
    const active = tasks.filter((task) => task.status !== "done").length;
    const high = tasks.filter((task) => task.priority === "high").length;
    return { total, done, active, high };
  }, [tasks]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const payload = {
      ...formTask,
      due_date: formTask.due_date || null,
    };

    try {
      if (editingId) {
        const updated = await updateTask(editingId, payload);
        setTasks((current) => current.map((task) => (task.id === editingId ? updated : task)));
      } else {
        const created = await createTask(payload);
        setTasks((current) => [created, ...current]);
      }
      setFormTask(emptyTask);
      setEditingId(null);
    } catch (err) {
      setError("Please check the task details and try again.");
    }
  }

  function handleEdit(task) {
    setEditingId(task.id);
    setFormTask({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      due_date: task.due_date || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
    } catch (err) {
      setError("Could not delete this task.");
    }
  }

  async function handleQuickStatus(task, status) {
    const updatedTask = { ...task, status, due_date: task.due_date || null };
    try {
      const updated = await updateTask(task.id, updatedTask);
      setTasks((current) => current.map((item) => (item.id === task.id ? updated : item)));
    } catch (err) {
      setError("Could not update the task status.");
    }
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <span className="eyebrow">Workspace</span>
          <h1>Task Manager</h1>
          <p>Plan the day, track priorities, and move work from idea to done.</p>
        </div>
        <div className="hero-actions">
          <button className="secondary-button" type="button" onClick={loadTasks}>
            <ListChecks size={18} />
            Refresh
          </button>
          <a className="primary-button" href="#task-form">
            <Plus size={18} />
            New Task
          </a>
        </div>
      </section>

      <section className="stats-grid" aria-label="Task summary">
        <article>
          <ClipboardList size={22} />
          <span>Total</span>
          <strong>{stats.total}</strong>
        </article>
        <article>
          <ListChecks size={22} />
          <span>Active</span>
          <strong>{stats.active}</strong>
        </article>
        <article>
          <CheckCircle2 size={22} />
          <span>Done</span>
          <strong>{stats.done}</strong>
        </article>
        <article>
          <AlertTriangle size={22} />
          <span>High Priority</span>
          <strong>{stats.high}</strong>
        </article>
      </section>

      <section className="workspace-grid">
        <TaskForm
          task={formTask}
          setTask={setFormTask}
          onSubmit={handleSubmit}
          isEditing={Boolean(editingId)}
          onCancel={() => {
            setEditingId(null);
            setFormTask(emptyTask);
          }}
        />

        <section className="task-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Board</span>
              <h2>Tasks</h2>
            </div>
            <span className="count-pill">{filteredTasks.length} shown</span>
          </div>

          <div className="filters">
            <label className="search-box">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search tasks"
                value={filters.search}
                onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
              />
            </label>
            <label>
              <Filter size={16} />
              <select
                value={filters.status}
                onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
              >
                <option value="all">All status</option>
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </label>
            <label>
              <Filter size={16} />
              <select
                value={filters.priority}
                onChange={(event) => setFilters((current) => ({ ...current, priority: event.target.value }))}
              >
                <option value="all">All priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </label>
          </div>

          {error && <p className="error-message">{error}</p>}

          <TaskList
            tasks={filteredTasks}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onQuickStatus={handleQuickStatus}
          />
        </section>
      </section>
    </main>
  );
}
