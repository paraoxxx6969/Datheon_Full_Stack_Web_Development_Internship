/**
 * Portfolio data modeled after Aryan Virendra Rawat's portfolio
 * (https://aryanrawatportfolio.vercel.app/).
 * Clearly marked [PLACEHOLDER] fields can be updated if needed.
 */

export const PROFILE = {
  initials: 'AR',
  name: 'Aryan Virendra Rawat',
  shortName: 'Aryan Rawat',
  role: 'Software, Web & AI Developer',
  tagline:
    'IT undergraduate at DMCE building responsive web applications, scalable architectures, and intelligent systems.',
  availability: 'Open to Full-Stack & Software Engineering Internships',
  location: 'Mumbai, India',
  email: 'rawataryan5953@gmail.com',
  githubUrl: 'https://github.com/paraoxxx6969',
  linkedinUrl: 'https://linkedin.com/in/your-profile', // [PLACEHOLDER: Add your LinkedIn profile URL]
  portfolioUrl: 'https://aryanrawatportfolio.vercel.app/',
  internshipBadge: 'Datheon Full-Stack Intern',
  metrics: [
    { value: '5+', label: 'Deployed Apps' },
    { value: '15+', label: 'Core Technologies' },
    { value: '100%', label: 'Responsive UI' },
  ],
};

export const ABOUT = {
  paragraphs: [
    'I am Aryan Virendra Rawat, an Information Technology undergraduate at Datta Meghe College of Engineering (DMCE), Navi Mumbai, and a Software, Web, and AI Developer.',
    'My work spans fintech simulations, civic-tech platforms, peer-to-peer learning apps, and interactive utilities. I focus on clean React & TypeScript architecture, dependable client/server data flows, and interfaces that remain fast and intuitive across desktop and mobile.',
  ],
  principles: [
    {
      title: 'Performance & Clean Architecture',
      description: 'Modular React components, typed interfaces, and clear separation between UI and application state.',
    },
    {
      title: 'Practical Problem Solving',
      description: 'From localStorage-backed financial simulators to Maps-powered civic reporting, every build solves a real workflow.',
    },
    {
      title: 'Continuous Technical Growth',
      description: 'Active builder across hackathons, DSA practice on LeetCode, and full-stack web engineering.',
    },
  ],
  timeline: [
    {
      period: '2026 — Present',
      role: 'Full Stack Web Development Intern',
      org: 'Datheon Internship Program',
      summary:
        'Architecting four independent React + Vite production applications covering personal branding, task management, live weather APIs, and e-commerce.',
    },
    {
      period: '2026',
      role: 'Hackathon Competitor & Builder',
      org: "Horizon 2026 · Nexus Tech (SVKM's SBMP)",
      summary:
        'Designed and shipped production-ready interfaces and interactive workflows under strict hackathon deadlines.',
    },
    {
      period: '2025',
      role: 'Technical Workshops & Bootcamps',
      org: 'CSI-CATT, GITS & E-Cell · DMCE',
      summary:
        'Collaborated in hands-on software engineering workshops, rapid prototyping sprints, and developer community sessions.',
    },
    {
      period: '2023 — Present',
      role: 'B.E. in Information Technology',
      org: 'Datta Meghe College of Engineering (DMCE), Navi Mumbai',
      summary:
        'Focused on Data Structures & Algorithms, Software Engineering, Web Systems, and AI/ML Foundations.',
    },
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Web & Frontend Development',
    subtitle: 'Modern interfaces & component systems',
    items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Vite', 'TailwindCSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend, APIs & Persistence',
    subtitle: 'Server workflows, REST APIs & client storage',
    items: ['Node.js', 'REST APIs', 'Fetch API (async/await)', 'Context API', 'LocalStorage DB', 'State Management'],
  },
  {
    id: 'ai-core',
    title: 'AI & Core Computer Science',
    subtitle: 'Problem solving & intelligent systems',
    items: ['Python', 'AI & ML Foundations', 'C++', 'Data Structures & Algorithms', 'LeetCode'],
  },
  {
    id: 'tooling',
    title: 'Developer Tools & Platforms',
    subtitle: 'Version control, design & deployment',
    items: ['Git & GitHub', 'Vercel', 'Figma', 'VS Code', 'npm / Build Pipelines'],
  },
];

export const PROJECTS = [
  {
    id: 'bank-simulator',
    title: 'Bank Simulator',
    category: 'Fintech',
    year: 'Featured',
    summary:
      'A fintech web application enabling simulated account management, deposits, withdrawals, transfers, and persistent transaction ledgers powered by React and a lightweight LocalStorage DB.',
    stack: ['React', 'JSX', 'JavaScript', 'TailwindCSS', 'LocalStorage DB'],
    liveUrl: 'https://aryanrawatportfolio.vercel.app/',
    repoUrl: 'https://github.com/paraoxxx6969',
    visualTheme: 'navy',
    highlights: [
      'Persists user balances, accounts, and transaction history directly in browser LocalStorage without requiring an external database.',
      'Validates deposits, withdrawals, and balance checks with clear state feedback.',
      'Responsive dashboard layout built with reusable React components and TailwindCSS.',
    ],
  },
  {
    id: 'urban-eye',
    title: 'Urban Eye',
    category: 'Civic & EdTech',
    year: 'Featured',
    summary:
      'An AI-assisted civic tech and community engagement platform allowing citizens to report, track, and upvote local urban infrastructure issues using interactive maps.',
    stack: ['React', 'TypeScript', 'Maps API', 'TailwindCSS'],
    liveUrl: 'https://aryanrawatportfolio.vercel.app/',
    repoUrl: 'https://github.com/paraoxxx6969',
    visualTheme: 'sky',
    highlights: [
      'Typed React + TypeScript architecture for reliable issue reporting and map marker state.',
      'Location-aware civic issue submission, status tracking, and community upvoting workflows.',
      'Clean mobile-friendly UI designed for rapid field reporting.',
    ],
  },
  {
    id: 'skill-swap',
    title: 'Skill Swap',
    category: 'Civic & EdTech',
    year: 'Featured',
    summary:
      'A peer-to-peer EdTech community platform where learners discover peers, list teachable skills, and coordinate collaborative skill exchanges.',
    stack: ['React', 'TypeScript', 'Vite', 'Context API', 'CSS'],
    liveUrl: 'https://aryanrawatportfolio.vercel.app/',
    repoUrl: 'https://github.com/paraoxxx6969',
    visualTheme: 'amber',
    highlights: [
      'Global Context API state management for user skill profiles, discovery filters, and swap requests.',
      'Fast Vite development and production bundle with modular TypeScript components.',
      'Clean matching cards and responsive peer directory.',
    ],
  },
  {
    id: 'atm-simulator',
    title: 'ATM Simulator',
    category: 'Fintech',
    year: 'Simulation',
    summary:
      'An interactive banking terminal simulation handling PIN verification, balance inquiry, cash withdrawal limits, and instant mini-statement updates.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'State Management'],
    liveUrl: 'https://aryanrawatportfolio.vercel.app/',
    repoUrl: 'https://github.com/paraoxxx6969',
    visualTheme: 'slate',
    highlights: [
      'Deterministic state machine modeling realistic ATM screen transitions and error states.',
      'Input validation for PIN attempts, withdrawal denominations, and insufficient balance guards.',
      'Responsive keypad and screen layout across desktop and mobile.',
    ],
  },
  {
    id: 'gui-calculator',
    title: 'GUI Calculator',
    category: 'Interactive',
    year: 'Utility',
    summary:
      'A precision desktop-inspired web calculator featuring full keyboard shortcut bindings, expression parsing, and responsive tactile button controls.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Keyboard Events'],
    liveUrl: 'https://aryanrawatportfolio.vercel.app/',
    repoUrl: 'https://github.com/paraoxxx6969',
    visualTheme: 'navy',
    highlights: [
      'Full physical keyboard event support alongside mouse and touch interactions.',
      'Handles chained operations, decimal precision guards, backspace, and clear states cleanly.',
      'Accessible button contrast and clean grid alignment.',
    ],
  },
];
