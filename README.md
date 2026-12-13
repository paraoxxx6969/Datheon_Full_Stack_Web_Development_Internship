# Datheon Full Stack Web Development Internship

A curated monorepo containing four independent, production-ready frontend and full-stack web applications completed for the **Datheon Full Stack Web Development Internship**. Each weekly project lives in its own isolated directory with independent dependencies, build tooling, documentation, and Vercel deployment configuration.

---

## Repository Overview

```text
Datheon_Full_Stack_Web_Development_Internship/
├── README.md
├── .gitignore
├── Week-1-Developer-Portfolio/     # Personal developer portfolio & contact site
├── Week-2-Task-Manager/            # Productivity task manager with localStorage persistence
├── Week-3-Weather-Dashboard/       # Live weather & 5-day forecast dashboard + serverless proxy
└── Week-4-Ecommerce-Store/         # Modern e-commerce storefront powered by FakeStoreAPI
```

---

## Technologies Used

- **Core:** React 19, Vite, JavaScript (ES6+), HTML5, CSS3
- **State & Architecture:** React Hooks (`useState`, `useEffect`, `useMemo`, `useRef`), Context API, Custom Hooks
- **Data & APIs:** Fetch API (`async/await`), REST APIs (OpenWeatherMap / Open-Meteo, FakeStoreAPI), Browser `localStorage`
- **Icons & Tooling:** Lucide React, ESLint, Git & GitHub
- **Deployment:** Vercel (four independent projects via Root Directory configuration)

---

## Projects

### 1. Week 1 — Developer Portfolio-https://datheon-full-stack-web-development-nine.vercel.app/
**Folder:** [`Week-1-Developer-Portfolio/`](./Week-1-Developer-Portfolio)

A minimal, editorial developer portfolio for **Aryan Virendra Rawat** (modeled after `aryanrawatportfolio.vercel.app`) built with clean typography, responsive navigation, smooth scrolling, light/dark theme persistence, filterable project showcase cards, and a validated contact form.

- **Key Features:** Hero introduction & developer spec card, About & DMCE/Datheon/Hackathon timeline, categorized Skills matrix (Web, Backend/APIs, AI & Core CS, Tools), Project showcase (Bank Simulator, Urban Eye, Skill Swap, ATM Simulator, GUI Calculator) with architecture modal, interactive Contact form with validation, Light/Dark theme toggle.
- **Documentation:** [`Week-1-Developer-Portfolio/README.md`](./Week-1-Developer-Portfolio/README.md)

### 2. Week 2 — Productivity Task Manager-https://task-manager-datheon-internship.vercel.app/
**Folder:** [`Week-2-Task-Manager/`](./Week-2-Task-Manager)

A SaaS-grade productivity task management dashboard with a warm-white, navy, charcoal, and subtle beige palette, sidebar navigation, analytics cards, and resilient `localStorage` persistence.

- **Key Features:** Full CRUD (create, view, edit, delete), completion toggles, Work/Personal/Study categories, Low/Medium/High priorities, due-date tracking & sorting, status/category/priority/overdue/today filters, live search, completion progress bar, toast notifications, delete confirmation modal, and corrupted-storage recovery.
- **Documentation:** [`Week-2-Task-Manager/README.md`](./Week-2-Task-Manager/README.md)

### 3. Week 3 — Weather Dashboard-https://weather-dahsboard-datheon-internshi.vercel.app/
**Folder:** [`Week-3-Weather-Dashboard/`](./Week-3-Weather-Dashboard)

A real-time weather dashboard displaying current conditions, atmospheric metrics, and a 5-day forecast with weather-adaptive backgrounds and clean separation between API services and UI components.

- **Key Features:** City search, recent/quick-city chips, current temperature & feels-like, condition icon, humidity, wind speed, atmospheric pressure, 5-day forecast cards, dynamic weather backgrounds, loading skeletons, graceful error states, and a Vercel serverless proxy (`/api/weather`) so API keys remain server-side.
- **Documentation:** [`Week-3-Weather-Dashboard/README.md`](./Week-3-Weather-Dashboard/README.md)

### 4. Week 4 — E-commerce Storefront-https://ecommerce-datheon-internship.vercel.app/
**Folder:** [`Week-4-Ecommerce-Store/`](./Week-4-Ecommerce-Store)

A modern e-commerce storefront powered by [FakeStoreAPI](https://fakestoreapi.com/) featuring responsive product browsing, slide-out cart drawer, live pricing calculations, and a validated simulated checkout flow.

- **Key Features:** Live catalog fetching, category filtering (Electronics, Jewelry, Men's Clothing, Women's Clothing), product search & sorting, product quick-view modal, persistent cart drawer (add/increment/decrement/remove, subtotal, estimated tax, shipping, final total), and validated checkout with order confirmation.
- **Documentation:** [`Week-4-Ecommerce-Store/README.md`](./Week-4-Ecommerce-Store/README.md)

---

## Setup Instructions

Each project is completely independent. Navigate into any project folder, install its dependencies, and run its dev or build script:

```bash
# Example: Running Week 1 locally
cd Week-1-Developer-Portfolio
npm install
npm run dev
```

Repeat the same steps inside `Week-2-Task-Manager`, `Week-3-Weather-Dashboard`, or `Week-4-Ecommerce-Store`.

For **Week 3 (Weather Dashboard)**, copy `.env.example` to `.env` if you want to configure an OpenWeatherMap API key for the `/api/weather` proxy:

```bash
cd Week-3-Weather-Dashboard
cp .env.example .env
```

---

## Live Deployment Links (Vercel)

All four applications are structured to deploy as **four separate Vercel projects** connected to this single GitHub repository by setting each project's **Root Directory**:

| Week | Project | Vercel Root Directory | Framework Preset | Live URL |
|---|---|---|---|---|
| Week 1 | Developer Portfolio | `Week-1-Developer-Portfolio` | Vite | `[PLACEHOLDER: Add Week 1 Vercel URL]` |
| Week 2 | Task Manager | `Week-2-Task-Manager` | Vite | `[PLACEHOLDER: Add Week 2 Vercel URL]` |
| Week 3 | Weather Dashboard | `Week-3-Weather-Dashboard` | Vite | `[PLACEHOLDER: Add Week 3 Vercel URL]` |
| Week 4 | E-commerce Store | `Week-4-Ecommerce-Store` | Vite | `[PLACEHOLDER: Add Week 4 Vercel URL]` |

> **Vercel Build Settings (for each project):**
> - **Install Command:** `npm install`
> - **Build Command:** `npm run build`
> - **Output Directory:** `dist`
> - **Week 3 Environment Variable:** Set `OPENWEATHER_API_KEY` in the Week 3 Vercel project settings (never commit `.env` files).

---

## Screenshots

> Add screenshots of each deployed application below once deployed.

| Week 1 — Portfolio | Week 2 — Task Manager |
|---|---|
| `<!-- Add Week 1 screenshot -->` | `<!-- Add Week 2 screenshot -->` |

| Week 3 — Weather Dashboard | Week 4 — E-commerce Store |
|---|---|
| `<!-- Add Week 3 screenshot -->` | `<!-- Add Week 4 screenshot -->` |

---

## Author

- **Name:** Aryan Virendra Rawat
- **Role:** Software, Web & AI Developer · Full Stack Web Development Intern — Datheon
- **Education:** B.E. Information Technology, Datta Meghe College of Engineering (DMCE), Navi Mumbai
- **GitHub:** [github.com/paraoxxx6969](https://github.com/paraoxxx6969)
- **Portfolio:** [aryanrawatportfolio.vercel.app](https://aryanrawatportfolio.vercel.app/)
- **LinkedIn:** `[https://linkedin.com/in/YOUR_PROFILE]`
- **Email:** `rawataryan5953@gmail.com`
