/**
 * Centralized portfolio data for ISHAN.DEV
 * Contact email, GitHub, and resume path are from user-supplied files.
 * Project stacks, features, and links are verified directly against the
 * cloned repositories under github.com/Ishan-75.
 */

export const PROFILE = {
  brand: 'ISHAN.DEV',
  name: 'Ishan',
  fullName: 'Ishan R',
  roleLabel: 'FULL-STACK DEVELOPER & SOFTWARE ENGINEER',
  heroSummary:
    "I'm Ishan, a developer passionate about building practical web applications, backend systems and technology-driven solutions.",
  email: 'ishanrajavelu.official.75@gmail.com',
  linkedinUrl: '', // Add your exact LinkedIn profile URL here when ready
  githubUrl: 'https://github.com/Ishan-75',
  resumeUrl: '/resume/Ishan_R_Resume.docx',
  resumeFilename: 'Ishan_R_Resume.docx',
  location: 'Puducherry, India',
  university: 'Puducherry Technological University',
  degree: 'B.Tech Mechatronics Engineering',
  graduationYear: '2029',
};

export const FEATURED_PROJECTS = [
  {
    id: 'attendance-management-system',
    number: '01',
    title: 'ATTENDANCE MANAGEMENT SYSTEM',
    subtitle: 'Full-stack · Offline-first workforce system',
    category: 'FULL-STACK / OFFLINE-FIRST',
    year: '2026',
    span: 'full',
    previewType: 'shifthorizon-ui',
    previewLabel: 'Interactive System Preview · Derived from ShiftHorizon repo modules',
    shortDescription:
      'A secure offline-first employee attendance management system featuring multi-device synchronization, JWT authentication and role-based access control.',
    detailedDescription:
      'ShiftHorizon AMS is a production-oriented workforce and employee attendance platform built with a React 18 SPA frontend and a Python FastAPI backend backed by SQLAlchemy 2.0. It supports offline-first attendance queueing via IndexedDB with conflict resolution, automated working-hours/overtime calculations, audited corrections, leave-to-attendance sync, and dual-engine SQLite/PostgreSQL backups.',
    technologies: ['React', 'FastAPI', 'SQLAlchemy', 'SQLite', 'MySQL'],
    extraTags: ['PostgreSQL', 'Tailwind CSS', 'IndexedDB Sync', 'PyJWT', 'Argon2id', 'Alembic', 'Docker'],
    githubUrl: 'https://github.com/Ishan-75/Attendance-management-system',
    liveUrl: 'https://attendance-management-system-psi-nine.vercel.app',
    features: [
      'Offline-first IndexedDB sync queue (`offlineDb.js`) with multi-device conflict resolution',
      'Argon2id password hashing, PyJWT auth, account lockout after 5 failed attempts & RBAC (Admin/Manager)',
      'Daily and bulk attendance marking with UNIQUE(employee_id, attendance_date) integrity',
      'Automatic calculation of working hours, overtime, and late-arrival minutes',
      'Leave application & approval workflow that syncs LEAVE records directly to attendance sheets',
      'Executive dashboard with 7-day trends, department presence bars & RFC 4180 CSV exports',
      'Append-only audit trail with IP addresses and JSON before/after diffs',
      'Dual-engine database backups (SQLite online vacuum snapshot & PostgreSQL pg_dump)',
    ],
    architecture:
      'React 18 + Vite → REST/JWT + Nginx → FastAPI v1 → Domain Services → SQLAlchemy 2.0 → SQLite / MySQL / PostgreSQL',
    testing:
      '20 automated pytest unit, integration, and security tests (SQLi resilience, lockout, RBAC, sync & backup).',
  },
  {
    id: 'farmapp',
    number: '02',
    title: 'FARMAPP',
    subtitle: 'Agritech · Farm-to-market platform',
    category: 'FULL-STACK / AGRITECH',
    year: '2026',
    span: 'half',
    previewType: 'farmapp-ui',
    previewLabel: 'Module Preview · Derived from PriceTransparencyModal.jsx',
    shortDescription:
      'A digital farm-to-market platform connecting farmers and buyers, improving produce discovery, price transparency and agricultural supply-chain efficiency.',
    detailedDescription:
      'Verified from the repository, FarmApp pairs a React 19 + Vite + Tailwind CSS client with a FastAPI + SQLAlchemy backend configured for JWT authentication, rate limiting, audit logging, and multi-device sync conflict resolution. Its customer-facing commerce modules focus on direct farmer realization, price-transparency breakdowns against traditional mandis, and persistent cart savings calculations.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'SQLite'],
    extraTags: ['React Router 7', 'Axios', 'JWT Auth', 'Lucide Icons', 'Docker'],
    githubUrl: 'https://github.com/Ishan-75/FarmApp',
    liveUrl: null,
    features: [
      'Price Transparency Breakdown modal comparing direct farmer payout vs. traditional mandi prices',
      'Value-chain cost visibility: farmer/FPO payout, cold-chain logistics, and fixed platform margin',
      'Persistent guest shopping cart (`CartContext.jsx`) tracking subtotals, farmer totals & consumer savings',
      'Multi-device synchronization with registered devices & conflict resolution views',
      'Role-protected administration routes (Users, Registered Devices, Audit Logs, Settings)',
      'FastAPI backend with rate limiting, account lockout, security headers & SMTP email verification',
    ],
    architecture:
      'React 19 + Vite + Tailwind → Axios/JWT → FastAPI v1 (auth, users, sync, audit, settings) → SQLAlchemy ORM',
    testing:
      'Active development; backend currently exposes auth, users, sync, audit, settings, and health API routers.',
  },
  {
    id: 'salary-tracker',
    number: '03',
    title: 'SALARY TRACKER',
    subtitle: 'Web app · WorkTrack concept & UI',
    category: 'WEB APP / FINTECH',
    year: '2026',
    span: 'half',
    previewType: 'image',
    image: '/images/salary-tracker-card.webp',
    fullImage: '/images/salary-tracker-design.webp',
    previewLabel: 'Actual UI Mockup · From repo public/design.png',
    shortDescription:
      'A salary tracking application built to manage salary information through an interactive web interface.',
    detailedDescription:
      'Designed around the WorkTrack time-and-earnings concept, Salary Tracker focuses on tracking hourly wages, work duration, daily sessions, and monthly salary summaries. The current repository contains the React 19 + Vite + Tailwind CSS v4 frontend shell (routing, Login & Signup screens, bundled Inter/Poppins fonts) alongside the full UI design mockup (`public/design.png`).',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    extraTags: ['Vite', 'React Router 7', 'UI Design System'],
    githubUrl: 'https://github.com/Ishan-75/Salary_Tracker',
    liveUrl: null,
    features: [
      'Responsive Login and Signup views styled with Tailwind CSS v4 custom theme tokens',
      'Client-side routing built with React Router 7 and locally bundled Inter & Poppins WOFF2 fonts',
      'Complete WorkTrack mobile UI mockup detailing live earnings, punch in/out, history & monthly reports',
      'Planned full-stack architecture using Node.js, Express.js, and PostgreSQL for persisted salary logs',
    ],
    repoNote:
      'Current repository commit ships the React + Tailwind CSS frontend authentication screens and full UI mockup (`design.png`). Node.js, Express.js, and PostgreSQL represent the target backend stack.',
    architecture:
      'React 19 + Vite + Tailwind CSS v4 → Target REST API (Node.js + Express.js) → PostgreSQL',
    testing: 'Frontend built with ESLint and Vite 8 bundler.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    label: 'PROGRAMMING',
    skills: ['Python', 'JavaScript', 'HTML', 'CSS', 'C++'],
  },
  {
    id: 'frontend',
    label: 'FRONTEND',
    skills: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    skills: ['FastAPI', 'Node.js', 'Express.js'],
  },
  {
    id: 'database',
    label: 'DATABASE',
    skills: ['SQLAlchemy', 'SQLite', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'tools',
    label: 'TOOLS',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel'],
  },
];

export const OTHER_PROJECTS = [
  {
    id: 'bank-management-system',
    index: '01',
    title: 'Bank Management System',
    tech: ['Python', 'SQLite', 'FastAPI'],
    description:
      'Account management and banking workflow system featuring customer & admin roles, deposits, withdrawals, transfers, PIN lockout protection, and transaction history backed by SQLite.',
    githubUrl: 'https://github.com/Ishan-75/Bank_Management_system',
  },
  {
    id: 'file-organiser',
    index: '02',
    title: 'File Organiser',
    tech: ['Python', 'OS', 'Shutil'],
    description:
      'Lightweight Python automation utility that scans a target directory and sorts files into categorized folders (Images, Documents, PDFs, Videos, Audio) based on file extension.',
    githubUrl: 'https://github.com/Ishan-75/File-organiser',
  },
  {
    id: 'mood-player',
    index: '03',
    title: 'Mood Player',
    tech: ['JavaScript', 'React', 'Tailwind CSS'],
    description:
      'Interactive mood-based music experience pairing six selectable moods with curated Spotify embeds, cover artwork, and smooth Framer Motion transitions.',
    githubUrl: 'https://github.com/Ishan-75/Mood-Player',
  },
];

export const EDUCATION = [
  {
    period: '2025 — 2029',
    status: 'EXPECTED GRADUATION · 2029',
    degree: 'B.Tech Mechatronics Engineering',
    institution: 'Puducherry Technological University',
    location: 'Puducherry, India',
    description:
      'Building a foundation spanning mechanical engineering, electronics, and modern software development — applying structured systems thinking to full-stack web applications and backend APIs.',
    focus: ['Software Engineering', 'Full-Stack Web Systems', 'Database Design', 'Mechatronics'],
  },
  {
    period: '2024 — 2025',
    status: 'COMPLETED · 92.2%',
    degree: 'Higher Secondary Education (12th Grade)',
    institution: 'Alpha Matric. Hr. Sec. School',
    location: 'Puducherry, India',
    description:
      'Strong academic grounding in mathematics, physics, and computer science fundamentals prior to beginning undergraduate engineering.',
    focus: ['Mathematics', 'Physics', 'Computer Science'],
  },
];

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];
