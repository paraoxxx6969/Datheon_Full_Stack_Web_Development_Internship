import { useCallback, useMemo, useState } from 'react';
import { AlertCircle, CheckSquare, Plus, Sparkles, X } from 'lucide-react';
import { STATUS_FILTERS } from './assets/taskConstants';
import { useTasks } from './hooks/useTasks';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatsGrid from './components/StatsGrid';
import FilterControls from './components/FilterControls';
import TaskItem from './components/TaskItem';
import TaskFormModal from './components/TaskFormModal';
import ConfirmModal from './components/ConfirmModal';
import ToastContainer from './components/ToastContainer';

export default function App() {
  const {
    tasks,
    stats,
    storageWarning,
    dismissStorageWarning,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    loadSamples,
    filterAndSortTasks,
  } = useTasks();

  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('due-asc');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [confirmState, setConfirmState] = useState(null);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const visibleTasks = useMemo(
    () =>
      filterAndSortTasks({
        statusFilter,
        categoryFilter,
        priorityFilter,
        searchQuery,
        sortBy,
      }),
    [filterAndSortTasks, statusFilter, categoryFilter, priorityFilter, searchQuery, sortBy]
  );

  const currentViewTitle = useMemo(() => {
    const found = STATUS_FILTERS.find((item) => item.id === statusFilter);
    const base = found ? found.label : 'All Tasks';
    return categoryFilter !== 'All' ? `${base} · ${categoryFilter}` : base;
  }, [statusFilter, categoryFilter]);

  const hasActiveFilters =
    statusFilter !== 'all' ||
    categoryFilter !== 'All' ||
    priorityFilter !== 'All' ||
    searchQuery.trim() !== '';

  const handleResetFilters = () => {
    setStatusFilter('all');
    setCategoryFilter('All');
    setPriorityFilter('All');
    setSearchQuery('');
  };

  const handleOpenNewTask = () => {
    setEditingTask(null);
    setFormModalOpen(true);
  };

  const handleOpenEditTask = (task) => {
    setEditingTask(task);
    setFormModalOpen(true);
  };

  const handleSaveTask = (formValues) => {
    if (editingTask) {
      updateTask(editingTask.id, formValues);
      showToast('Task updated successfully.');
    } else {
      addTask(formValues);
      showToast('New task added.');
    }
    setFormModalOpen(false);
    setEditingTask(null);
  };

  const handleToggleTask = (taskId) => {
    const completed = toggleTask(taskId);
    showToast(completed ? 'Task marked as completed.' : 'Task reopened as active.', 'info');
  };

  const handleRequestDeleteTask = (task) => {
    setConfirmState({
      type: 'delete-one',
      task,
      title: 'Delete Task?',
      message: `Are you sure you want to permanently delete "${task.title}"? This action cannot be undone.`,
      confirmLabel: 'Delete Task',
    });
  };

  const handleRequestClearCompleted = () => {
    setConfirmState({
      type: 'clear-completed',
      title: 'Clear Completed Tasks?',
      message: `Remove all ${stats.completed} completed ${
        stats.completed === 1 ? 'task' : 'tasks'
      } permanently?`,
      confirmLabel: 'Clear Completed',
    });
  };

  const handleConfirmAction = () => {
    if (!confirmState) return;
    if (confirmState.type === 'delete-one' && confirmState.task) {
      deleteTask(confirmState.task.id);
      showToast('Task deleted permanently.', 'info');
    } else if (confirmState.type === 'clear-completed') {
      const removed = clearCompleted();
      showToast(`Cleared ${removed} completed ${removed === 1 ? 'task' : 'tasks'}.`, 'info');
    }
    setConfirmState(null);
  };

  const handleLoadSamples = () => {
    loadSamples();
    showToast('Sample tasks loaded.');
  };

  return (
    <div className="app-shell">
      <Sidebar
        statusFilter={statusFilter}
        categoryFilter={categoryFilter}
        stats={stats}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onSelectStatus={setStatusFilter}
        onSelectCategory={setCategoryFilter}
      />

      <div className="main-panel">
        <TopBar
          title={currentViewTitle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenNewTask={handleOpenNewTask}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        <main className="dashboard-content">
          {storageWarning && (
            <div className="warning-banner" role="alert">
              <div className="warning-left">
                <AlertCircle size={17} />
                <span>
                  Invalid or corrupted localStorage data was detected and safely reset to preserve app stability.
                </span>
              </div>
              <button
                type="button"
                className="icon-btn-sm"
                onClick={dismissStorageWarning}
                aria-label="Dismiss storage warning"
              >
                <X size={15} />
              </button>
            </div>
          )}

          <StatsGrid stats={stats} />

          <section className="tasks-panel" aria-label="Tasks list">
            <FilterControls
              categoryFilter={categoryFilter}
              priorityFilter={priorityFilter}
              sortBy={sortBy}
              completedCount={stats.completed}
              hasActiveFilters={hasActiveFilters}
              onCategoryChange={setCategoryFilter}
              onPriorityChange={setPriorityFilter}
              onSortChange={setSortBy}
              onResetFilters={handleResetFilters}
              onRequestClearCompleted={handleRequestClearCompleted}
            />

            {visibleTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <CheckSquare size={28} />
                </div>
                {tasks.length === 0 ? (
                  <>
                    <h2>Your workspace is clear</h2>
                    <p>
                      Create your first task to start organizing work, study, and personal goals—or load sample tasks to explore filters.
                    </p>
                    <div className="empty-actions">
                      <button type="button" className="btn btn-primary" onClick={handleOpenNewTask}>
                        <Plus size={16} />
                        Create First Task
                      </button>
                      <button type="button" className="btn btn-secondary" onClick={handleLoadSamples}>
                        <Sparkles size={16} />
                        Load Sample Tasks
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2>No matching tasks found</h2>
                    <p>
                      No tasks match your active search or filter criteria. Try adjusting filters or resetting the view.
                    </p>
                    <div className="empty-actions">
                      <button type="button" className="btn btn-secondary" onClick={handleResetFilters}>
                        Reset All Filters
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="task-list">
                {visibleTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggleTask}
                    onEdit={handleOpenEditTask}
                    onDelete={handleRequestDeleteTask}
                  />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>

      <TaskFormModal
        isOpen={formModalOpen}
        editingTask={editingTask}
        onClose={() => {
          setFormModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
      />

      <ConfirmModal
        isOpen={Boolean(confirmState)}
        title={confirmState?.title || ''}
        message={confirmState?.message || ''}
        confirmLabel={confirmState?.confirmLabel || 'Confirm'}
        onConfirm={handleConfirmAction}
        onCancel={() => setConfirmState(null)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
