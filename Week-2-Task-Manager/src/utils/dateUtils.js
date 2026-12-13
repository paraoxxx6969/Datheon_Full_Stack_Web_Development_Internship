/**
 * Date helpers operating on YYYY-MM-DD local calendar strings.
 */

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isOverdue(dueDate, completed) {
  if (!dueDate || completed) return false;
  return dueDate < getTodayDateString();
}

export function isDueToday(dueDate) {
  if (!dueDate) return false;
  return dueDate === getTodayDateString();
}

export function formatDueDateLabel(dueDate, completed) {
  if (!dueDate) return 'No due date';

  const todayStr = getTodayDateString();
  if (dueDate === todayStr) return 'Due Today';

  const [y, m, d] = dueDate.split('-').map(Number);
  if (!y || !m || !d) return dueDate;

  const target = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.round((target.getTime() - today.getTime()) / 86400000);

  if (!completed && diffDays === -1) return 'Yesterday (Overdue)';
  if (!completed && diffDays < -1) return `${Math.abs(diffDays)}d overdue`;
  if (diffDays === 1) return 'Tomorrow';

  return target.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: target.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  });
}

export function formatCreatedAt(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
