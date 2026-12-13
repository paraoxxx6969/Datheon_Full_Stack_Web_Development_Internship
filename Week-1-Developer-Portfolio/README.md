# Week 1 — Developer Portfolio

A clean, minimal, and responsive developer portfolio built with React and Vite for **Week 1** of the **Datheon Full Stack Web Development Internship**.

---

## Features

- **Editorial Hero & Developer Profile Card:** Clear professional positioning, availability indicator, primary calls to action, and quick-glance developer specs.
- **About & Engineering Timeline:** Personal introduction, core engineering principles, and education/internship timeline.
- **Categorized Skills Matrix:** Structured overview of frontend, backend/API, state management, and deployment tooling skills.
- **Filterable Project Showcase:** Interactive category filters (`All`, `Frontend`, `API & Data`, `Full-Stack`), custom SVG UI previews, live/source links, and an accessible architecture details modal.
- **Validated Contact Section:** Direct email copy-to-clipboard action and a client-side validated contact form (name, email regex, subject, message length, blur/submit feedback).
- **Light & Dark Theme Toggle:** Persists preference in `localStorage` and respects system color scheme on first visit.
- **Responsive Navigation:** Sticky header with active section tracking via `IntersectionObserver` and a mobile navigation drawer.

---

## Technologies Used

- React 19
- Vite 6
- JavaScript (ES6+)
- CSS3 (Custom Properties, Grid, Flexbox)
- Lucide React Icons

---

## Customizing Personal Details

The portfolio is pre-configured with Aryan Virendra Rawat's profile, skills, education, and project showcase (`src/assets/portfolioData.js`). Any `[PLACEHOLDER` entries (such as LinkedIn profile URL or future deployed Week 2–4 links) can be updated in [`src/assets/portfolioData.js`](./src/assets/portfolioData.js).

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
cd Week-1-Developer-Portfolio
npm install
npm run dev
```

The development server starts at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

---

## Deployment on Vercel

1. Import the parent `Datheon_Full_Stack_Web_Development_Internship` GitHub repository in Vercel.
2. Set **Root Directory** to `Week-1-Developer-Portfolio`.
3. Configure build settings:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.
