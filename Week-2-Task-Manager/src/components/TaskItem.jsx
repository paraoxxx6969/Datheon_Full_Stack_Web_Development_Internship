import { Calendar, Check, Pencil, Trash2 } from 'lucide-react';
import { formatCreatedAt, formatDueDateLabel, isDueToday, isOverdue } from '../utils/dateUtils';

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const overdue = isOverdue(task.dueDate, task.completed);
  const dueToday = !task.completed && isDueToday(task.dueDate);
  const dueLabel = formatDueDateLabel(task.dueDate, task.completed);

  return (
    <article className={`task-card ${task.completed ? 'completed' : ''}`}>
      <button
        type="button"
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark "${task.title}" as active` : `Mark "${task.title}" as completed`}
        aria-pressed={task.completed}
      >
        {task.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="task-content">
        <div className="task-top-row">
          <h3 className="task-title">{task.title}</h3>
          <div className="task-badges">
            <span className={`badge badge-cat-${task.category.toLowerCase()}`}>
              {task.category}
            </span>
            <span className={`badge badge-prio-${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>
          </div>
        </div>

        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}

        <div className="task-meta">
          <span
            className={`due-pill ${
              overdue ? 'overdue' : dueToday ? 'today' : ''
            }`}
          >
            <Calendar size={13} />
            {dueLabel}
          </span>
          <span className="created-label">
            Created {formatCreatedAt(task.createdAt)}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="action-icon-btn"
          onClick={() => onEdit(task)}
          aria-label={`Edit "${task.title}"`}
          title="Edit task"
        >
          <Pencil size={15} />
        </button>
        <button
          type="button"
          className="action-icon-btn danger"
          onClick={() => onDelete(task)}
          aria-label={`Delete "${task.title}"`}
          title="Delete task"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </article>
  );
}
