import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRIORITY_WEIGHT, getSampleTasks } from '../assets/taskConstants';
import { isDueToday, isOverdue } from '../utils/dateUtils';
import { loadTasksFromStorage, saveTasksToStorage } from '../utils/taskStorage';

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useTasks() {
  const [initialLoad] = useState(() => loadTasksFromStorage());
  const [tasks, setTasks] = useState(initialLoad.tasks);
  const [storageWarning, setStorageWarning] = useState(initialLoad.hadCorruptedData);

  useEffect(() => {
    const ok = saveTasksToStorage(tasks);
    if (!ok) {
      setStorageWarning(true);
    }
  }, [tasks]);

  const addTask = useCallback((taskInput) => {
    const newTask = {
      id: generateId(),
      title: taskInput.title.trim(),
      description: taskInput.description.trim(),
      category: taskInput.category,
      priority: taskInput.priority,
      dueDate: taskInput.dueDate || '',
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback((taskId, updates) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              title: updates.title.trim(),
              description: updates.description.trim(),
              category: updates.category,
              priority: updates.priority,
              dueDate: updates.dueDate || '',
            }
          : task
      )
    );
  }, []);

  const toggleTask = useCallback((taskId) => {
    let nextCompleted = false;
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        nextCompleted = !task.completed;
        return { ...task, completed: nextCompleted };
      })
    );
    return nextCompleted;
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }, []);

  const clearCompleted = useCallback(() => {
    let removedCount = 0;
    setTasks((prev) => {
      const remaining = prev.filter((task) => !task.completed);
      removedCount = prev.length - remaining.length;
      return remaining;
    });
    return removedCount;
  }, []);

  const loadSamples = useCallback(() => {
    setTasks((prev) => (prev.length === 0 ? getSampleTasks() : prev));
  }, []);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const active = total - completed;
    const overdue = tasks.filter((t) => isOverdue(t.dueDate, t.completed)).length;
    const dueToday = tasks.filter((t) => !t.completed && isDueToday(t.dueDate)).length;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

    const byCategory = {
      Work: tasks.filter((t) => t.category === 'Work').length,
      Personal: tasks.filter((t) => t.category === 'Personal').length,
      Study: tasks.filter((t) => t.category === 'Study').length,
    };

    return { total, active, completed, overdue, dueToday, completionRate, byCategory };
  }, [tasks]);

  const filterAndSortTasks = useCallback(
    ({ statusFilter, categoryFilter, priorityFilter, searchQuery, sortBy }) => {
      const query = searchQuery.trim().toLowerCase();

      const filtered = tasks.filter((task) => {
        if (statusFilter === 'active' && task.completed) return false;
        if (statusFilter === 'completed' && !task.completed) return false;
        if (statusFilter === 'today' && (task.completed || !isDueToday(task.dueDate))) return false;
        if (statusFilter === 'overdue' && !isOverdue(task.dueDate, task.completed)) return false;

        if (categoryFilter !== 'All' && task.category !== categoryFilter) return false;
        if (priorityFilter !== 'All' && task.priority !== priorityFilter) return false;

        if (query) {
          const matchesTitle = task.title.toLowerCase().includes(query);
          const matchesDesc = task.description.toLowerCase().includes(query);
          if (!matchesTitle && !matchesDesc) return false;
        }

        return true;
      });

      return [...filtered].sort((a, b) => {
        if (sortBy === 'due-asc') {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return a.dueDate.localeCompare(b.dueDate);
        }
        if (sortBy === 'due-desc') {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return b.dueDate.localeCompare(a.dueDate);
        }
        if (sortBy === 'priority-desc') {
          return (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
    },
    [tasks]
  );

  return {
    tasks,
    stats,
    storageWarning,
    dismissStorageWarning: () => setStorageWarning(false),
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    loadSamples,
    filterAndSortTasks,
  };
}
