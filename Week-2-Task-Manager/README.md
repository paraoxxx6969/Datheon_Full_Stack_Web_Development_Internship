# Week 2 — Productivity Task Manager (TaskFlow)

A clean, SaaS-inspired productivity task management application built with React and Vite for **Week 2** of the **Datheon Full Stack Web Development Internship**.

---

## Features

- **Full Task CRUD:** Create, view, edit, delete, complete, and reopen tasks.
- **Rich Task Metadata:** Unique ID, title, description, category (`Work`, `Personal`, `Study`), priority (`Low`, `Medium`, `High`), due date, completion status, and creation timestamp.
- **Multi-Criteria Filtering & Sorting:**
  - Sidebar views: `All Tasks`, `Active Tasks`, `Completed Tasks`, `Due Today`, and `Overdue`
  - Category & Priority dropdown filters
  - Live search across title and description
  - Sorting by due date (earliest/latest), priority, and newest created
- **Resilient `localStorage` Persistence:** Tasks automatically persist across reloads and sanitize/recover gracefully from missing or corrupted storage entries.
- **Dashboard Analytics & UX Polish:** Statistics summary cards, completion progress bar, empty states (with optional one-click sample tasks), confirmation modals before destructive actions, and toast notifications.

---

## Technologies Used

- React 19
- Vite 6
- JavaScript (ES6+)
- Custom Hooks (`useTasks`) & `localStorage`
- CSS3 (Warm-white, navy, charcoal, and beige design system)
- Lucide React Icons

---

## Getting Started

```bash
cd Week-2-Task-Manager
npm install
npm run dev
```

The development server runs at `http://localhost:5174`.

### Production Build

```bash
npm run build
npm run preview
```

---

## Deployment on Vercel

1. Import the `Datheon_Full_Stack_Web_Development_Internship` repository in Vercel.
2. Set **Root Directory** to `Week-2-Task-Manager`.
3. Configure build settings:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.
