import { CalendarDays, Save, X } from "lucide-react";

export default function TaskForm({ task, setTask, onSubmit, isEditing, onCancel }) {
  function updateField(field, value) {
    setTask((current) => ({ ...current, [field]: value }));
  }

  return (
    <section className="form-panel" id="task-form">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Create</span>
          <h2>{isEditing ? "Edit Task" : "New Task"}</h2>
        </div>
      </div>

      <form onSubmit={onSubmit} className="task-form">
        <label>
          Title
          <input
            required
            maxLength="180"
            type="text"
            placeholder="Design dashboard layout"
            value={task.title}
            onChange={(event) => updateField("title", event.target.value)}
          />
        </label>

        <label>
          Description
          <textarea
            rows="5"
            placeholder="Add notes, context, or next steps"
            value={task.description}
            onChange={(event) => updateField("description", event.target.value)}
          />
        </label>

        <div className="form-row">
          <label>
            Priority
            <select value={task.priority} onChange={(event) => updateField("priority", event.target.value)}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </label>

          <label>
            Status
            <select value={task.status} onChange={(event) => updateField("status", event.target.value)}>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </label>
        </div>

        <label>
          Due Date
          <span className="date-input">
            <CalendarDays size={18} />
            <input type="date" value={task.due_date} onChange={(event) => updateField("due_date", event.target.value)} />
          </span>
        </label>

        <div className="form-actions">
          <button className="primary-button" type="submit">
            <Save size={18} />
            {isEditing ? "Save Changes" : "Add Task"}
          </button>
          {isEditing && (
            <button className="ghost-button" type="button" onClick={onCancel}>
              <X size={18} />
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
