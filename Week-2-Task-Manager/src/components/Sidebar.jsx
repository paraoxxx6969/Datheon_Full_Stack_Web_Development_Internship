import {
  AlertCircle,
  BookOpen,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Inbox,
  ListTodo,
  User,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../assets/taskConstants';

const VIEW_ICONS = {
  all: Inbox,
  active: ListTodo,
  completed: CheckCircle2,
  today: CalendarClock,
  overdue: AlertCircle,
};

const CATEGORY_ICONS = {
  Work: Briefcase,
  Personal: User,
  Study: BookOpen,
};

export default function Sidebar({
  statusFilter,
  categoryFilter,
  stats,
  mobileOpen,
  onCloseMobile,
  onSelectStatus,
  onSelectCategory,
}) {
  const views = [
    { id: 'all', label: 'All Tasks', count: stats.total },
    { id: 'active', label: 'Active Tasks', count: stats.active },
    { id: 'completed', label: 'Completed Tasks', count: stats.completed },
    { id: 'today', label: 'Due Today', count: stats.dueToday },
    { id: 'overdue', label: 'Overdue', count: stats.overdue, alert: stats.overdue > 0 },
  ];

  const handleStatusClick = (id) => {
    onSelectStatus(id);
    onCloseMobile();
  };

  const handleCategoryClick = (cat) => {
    onSelectCategory(cat === categoryFilter ? 'All' : cat);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Task navigation">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <span className="brand-badge">TF</span>
            <div>
              <div className="brand-name">TaskFlow</div>
              <div className="brand-sub">Productivity Workspace</div>
            </div>
          </div>

          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">Views</div>
          <nav className="sidebar-nav">
            {views.map((view) => {
              const Icon = VIEW_ICONS[view.id] || Inbox;
              const isActive = statusFilter === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleStatusClick(view.id)}
                >
                  <span className="sidebar-item-left">
                    <Icon size={17} />
                    <span>{view.label}</span>
                  </span>
                  <span className={`count-pill ${view.alert ? 'alert' : ''}`}>
                    {view.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">Categories</div>
          <nav className="sidebar-nav">
            <button
              type="button"
              className={`sidebar-item ${categoryFilter === 'All' ? 'active' : ''}`}
              onClick={() => {
                onSelectCategory('All');
                onCloseMobile();
              }}
            >
              <span className="sidebar-item-left">
                <span className="cat-dot cat-all" />
                <span>All Categories</span>
              </span>
              <span className="count-pill">{stats.total}</span>
            </button>

            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category] || Briefcase;
              const isActive = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(category)}
                >
                  <span className="sidebar-item-left">
                    <Icon size={16} />
                    <span>{category}</span>
                  </span>
                  <span className="count-pill">{stats.byCategory[category] || 0}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="storage-note">
            Data persists locally in your browser&apos;s <code>localStorage</code>.
          </div>
        </div>
      </aside>
    </>
  );
}
