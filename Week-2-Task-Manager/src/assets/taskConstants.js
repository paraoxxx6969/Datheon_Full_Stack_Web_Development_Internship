export const CATEGORIES = ['Work', 'Personal', 'Study'];

export const PRIORITIES = ['Low', 'Medium', 'High'];

export const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export const STATUS_FILTERS = [
  { id: 'all', label: 'All Tasks' },
  { id: 'active', label: 'Active Tasks' },
  { id: 'completed', label: 'Completed Tasks' },
  { id: 'today', label: 'Due Today' },
  { id: 'overdue', label: 'Overdue' },
];

export const SORT_OPTIONS = [
  { id: 'due-asc', label: 'Due Date (Earliest)' },
  { id: 'due-desc', label: 'Due Date (Latest)' },
  { id: 'priority-desc', label: 'Priority (High to Low)' },
  { id: 'created-desc', label: 'Newest Created' },
];

export function getSampleTasks() {
  const today = new Date();
  const formatOffset = (days) => {
    const d = new Date(today);
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  };

  return [
    {
      id: 'sample-1',
      title: 'Finalize API integration specs for dashboard',
      description: 'Document endpoint schemas, error status codes, and retry behavior before sprint review.',
      category: 'Work',
      priority: 'High',
      dueDate: formatOffset(0),
      completed: false,
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 'sample-2',
      title: 'Review React custom hooks & state patterns',
      description: 'Practice separating localStorage persistence logic from presentation components.',
      category: 'Study',
      priority: 'Medium',
      dueDate: formatOffset(2),
      completed: false,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: 'sample-3',
      title: 'Schedule dentist checkup and grocery restock',
      description: 'Book morning slot for next week and pick up essentials.',
      category: 'Personal',
      priority: 'Low',
      dueDate: formatOffset(-1),
      completed: false,
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
    {
      id: 'sample-4',
      title: 'Push Week 1 portfolio updates to GitHub',
      description: 'Verify responsive breakpoints and README documentation before submission.',
      category: 'Work',
      priority: 'Medium',
      dueDate: formatOffset(-2),
      completed: true,
      createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    },
  ];
}
