import { RotateCcw, Trash2 } from 'lucide-react';
import { CATEGORIES, PRIORITIES, SORT_OPTIONS } from '../assets/taskConstants';

export default function FilterControls({
  categoryFilter,
  priorityFilter,
  sortBy,
  completedCount,
  hasActiveFilters,
  onCategoryChange,
  onPriorityChange,
  onSortChange,
  onResetFilters,
  onRequestClearCompleted,
}) {
  return (
    <div className="controls-bar">
      <div className="controls-group">
        <label className="control-field">
          <span>Category</span>
          <select
            value={categoryFilter}
            onChange={(event) => onCategoryChange(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="control-field">
          <span>Priority</span>
          <select
            value={priorityFilter}
            onChange={(event) => onPriorityChange(event.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">All</option>
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </label>

        <label className="control-field">
          <span>Sort</span>
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            aria-label="Sort tasks"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="controls-actions">
        {hasActiveFilters && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={onResetFilters}>
            <RotateCcw size={14} />
            Reset Filters
          </button>
        )}

        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          disabled={completedCount === 0}
          onClick={onRequestClearCompleted}
        >
          <Trash2 size={14} />
          Clear Completed ({completedCount})
        </button>
      </div>
    </div>
  );
}
