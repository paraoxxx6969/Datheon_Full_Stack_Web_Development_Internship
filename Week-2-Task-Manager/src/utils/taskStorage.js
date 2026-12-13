import { CATEGORIES, PRIORITIES } from '../assets/taskConstants.js';

export const STORAGE_KEY = 'datheon_taskflow_tasks_v1';

function sanitizeTask(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  if (!title) return null;

  const id = typeof raw.id === 'string' && raw.id.trim()
    ? raw.id
    : `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const description = typeof raw.description === 'string' ? raw.description : '';
  const category = CATEGORIES.includes(raw.category) ? raw.category : 'Work';
  const priority = PRIORITIES.includes(raw.priority) ? raw.priority : 'Medium';
  const dueDate = typeof raw.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.dueDate)
    ? raw.dueDate
    : '';
  const completed = Boolean(raw.completed);
  const createdAt = typeof raw.createdAt === 'string' && !Number.isNaN(Date.parse(raw.createdAt))
    ? raw.createdAt
    : new Date().toISOString();

  return {
    id,
    title,
    description,
    category,
    priority,
    dueDate,
    completed,
    createdAt,
  };
}

/**
 * Loads tasks safely from localStorage, returning { tasks, hadCorruptedData }.
 */
export function loadTasksFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return { tasks: [], hadCorruptedData: false };
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { tasks: [], hadCorruptedData: true };
    }

    const sanitized = parsed.map(sanitizeTask).filter(Boolean);
    return {
      tasks: sanitized,
      hadCorruptedData: sanitized.length !== parsed.length,
    };
  } catch {
    return { tasks: [], hadCorruptedData: true };
  }
}

export function saveTasksToStorage(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}
