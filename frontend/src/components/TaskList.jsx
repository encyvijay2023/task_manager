import { Check, Clock3, Pencil, Trash2 } from "lucide-react";

const statusLabels = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
};

export default function TaskList({ tasks, isLoading, onEdit, onDelete, onQuickStatus }) {
  if (isLoading) {
    return <div className="empty-state">Loading tasks...</div>;
  }

  if (!tasks.length) {
    return <div className="empty-state">No tasks match the current view.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className={`task-card ${task.status}`} key={task.id}>
          <div className="task-card-top">
            <div>
              <span className={`priority ${task.priority}`}>{task.priority}</span>
              <h3>{task.title}</h3>
            </div>
            <div className="icon-actions">
              <button type="button" title="Edit task" onClick={() => onEdit(task)}>
                <Pencil size={17} />
              </button>
              <button type="button" title="Delete task" onClick={() => onDelete(task.id)}>
                <Trash2 size={17} />
              </button>
            </div>
          </div>

          {task.description && <p>{task.description}</p>}

          <div className="task-meta">
            <span>
              <Clock3 size={16} />
              {task.due_date || "No due date"}
            </span>
            <span className="status-pill">{statusLabels[task.status]}</span>
          </div>

          <div className="status-actions">
            <button type="button" onClick={() => onQuickStatus(task, "todo")}>
              To Do
            </button>
            <button type="button" onClick={() => onQuickStatus(task, "in_progress")}>
              Progress
            </button>
            <button type="button" onClick={() => onQuickStatus(task, "done")}>
              <Check size={16} />
              Done
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
