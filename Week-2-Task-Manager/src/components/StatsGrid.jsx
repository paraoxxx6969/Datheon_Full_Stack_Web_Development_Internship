import { AlertTriangle, CheckCircle2, Clock, Layers } from 'lucide-react';

export default function StatsGrid({ stats }) {
  return (
    <section className="stats-section" aria-label="Task statistics">
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-head">
            <span className="stat-label">Total Tasks</span>
            <span className="stat-icon navy">
              <Layers size={16} />
            </span>
          </div>
          <div className="stat-value">{stats.total}</div>
        </div>

        <div className="stat-card">
          <div className="stat-head">
            <span className="stat-label">Active</span>
            <span className="stat-icon beige">
              <Clock size={16} />
            </span>
          </div>
          <div className="stat-value">{stats.active}</div>
        </div>

        <div className="stat-card">
          <div className="stat-head">
            <span className="stat-label">Completed</span>
            <span className="stat-icon green">
              <CheckCircle2 size={16} />
            </span>
          </div>
          <div className="stat-value">{stats.completed}</div>
        </div>

        <div className="stat-card">
          <div className="stat-head">
            <span className="stat-label">Overdue</span>
            <span className={`stat-icon ${stats.overdue > 0 ? 'red' : 'muted'}`}>
              <AlertTriangle size={16} />
            </span>
          </div>
          <div className="stat-value">{stats.overdue}</div>
        </div>
      </div>

      <div className="progress-card">
        <div className="progress-header">
          <div>
            <span className="progress-title">Completion Progress</span>
            <span className="progress-caption">
              {stats.completed} of {stats.total} {stats.total === 1 ? 'task' : 'tasks'} completed
            </span>
          </div>
          <span className="progress-percent">{stats.completionRate}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={stats.completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
        >
          <div
            className="progress-fill"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
      </div>
    </section>
  );
}
