import { Menu, Plus, Search, X } from 'lucide-react';

export default function TopBar({
  title,
  searchQuery,
  onSearchChange,
  onOpenNewTask,
  onOpenMobileSidebar,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="icon-btn mobile-only"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={19} />
        </button>
        <div>
          <h1 className="topbar-title">{title}</h1>
          <p className="topbar-subtitle">Organize priorities, deadlines, and daily focus.</p>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            placeholder="Search tasks..."
            aria-label="Search tasks by title or description"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <button type="button" className="btn btn-primary" onClick={onOpenNewTask}>
          <Plus size={17} />
          <span>New Task</span>
        </button>
      </div>
    </header>
  );
}
