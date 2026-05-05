export const SITE = {
  name: "Arsenal",
  title: "Harpalsinh Sindhav",
  role: "Backend-Focused Full-Stack Engineer",
  summary:
    "Backend-focused full-stack engineer with 8 months of internship experience building REST APIs, RBAC systems, and production-grade backends in TypeScript and PostgreSQL.",
  email: "sindhavharpalsinh62@gmail.com",
  phone: "+91 81604 29812",
  socials: {
    github: "https://github.com/harpalll",
    linkedin: "https://www.linkedin.com/in/harpalsinh-sindhav/",
    twitter: "https://x.com/harpalll_dev",
    pow: "https://www.notion.so/Proof-Of-Work-Harpalsinh-Sindhav-2e37e81d6c77807c8e6cec2107139030",
  },
} as const;

export const SKILLS = {
  languages: ["TypeScript", "JavaScript", "Rust", "C#", "PHP"],
  backend: ["Node.js", "Bun", "Express", "Prisma", "Zod", "REST APIs"],
  databases: ["PostgreSQL", "MongoDB", "MySQL", "SQL Server"],
  frontend: ["React", "Next.js", "Redux", "Zustand", "Tailwind"],
  tools: ["Git", "Docker", "Postman", "Bruno", "JWT"],
} as const;

export type Project = {
  title: string;
  tagline: string;
  tech: string[];
  bullets: string[];
  github: string;
  live?: string;
  room: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Payout Engine",
    tagline:
      "Minimal payout engine with ledger, concurrency control, and idempotent APIs.",
    tech: ["Django", "DRF", "React", "Tailwind", "PostgreSQL", "Celery", "Redis"],
    bullets: [
      "Built ledger-based payout engine where merchant balance is derived from immutable ledger entries via database-level SUM aggregation — never stored or cached.",
      "Implemented concurrency control using PostgreSQL SELECT FOR UPDATE row-level locking to prevent overdrafts on simultaneous payout requests.",
      "Designed idempotency layer with merchant-scoped keys and database-level locking to handle duplicate and in-flight request races.",
      "Built payout state machine (pending → processing → completed/failed) with atomic fund reversal on failure and exponential backoff retry via Celery Beat.",
    ],
    github: "https://github.com/harpalll/payout-engine",
    live: "https://payout-engine-dashboard.onrender.com/",
    room: "Reactor",
  },
  {
    title: "Vulnix",
    tagline: "AI CLI agent for dependency security scanning and fixes.",
    tech: ["Node.js", "TypeScript"],
    bullets: [
      "Building a CLI AI agent that scans npm projects, detects vulnerable dependencies, and suggests AI-powered fixes.",
      "Adding npm publish pipeline and GitHub Actions CI.",
    ],
    github: "https://github.com/harpalll/vulnix",
    room: "Electrical",
  },
  {
    title: "Releasemate",
    tagline: "Full-stack release management with step-based workflows.",
    tech: ["React", "TypeScript", "Bun", "Express", "Prisma", "PostgreSQL", "Docker"],
    bullets: [
      "Built full-stack release management tool with step-based workflows and computed release status derived from completed steps.",
      "Implemented 4-layer backend architecture (controller, service, repository, routes) with TanStack Query on frontend.",
      "Containerized with Docker and docker-compose for one-command local setup.",
    ],
    github: "https://github.com/harpalll/releasemate",
    live: "https://releasemate.onrender.com/",
    room: "Navigation",
  },
  {
    title: "finledger",
    tagline: "Finance dashboard backend with RBAC and audit logging.",
    tech: ["Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL"],
    bullets: [
      "Built role-based access control system with Viewer, Analyst, and Admin roles enforced via permission middleware.",
      "Designed dashboard aggregation APIs for income/expense summaries, category breakdowns, and monthly/weekly trends.",
      "Implemented audit logging, soft deletes, pagination, and CSV/Excel export with Swagger documentation.",
    ],
    github: "https://github.com/harpalll/finledger-api",
    live: "https://finledger-api-1j2f.onrender.com/docs",
    room: "Admin",
  },
];

export type Experience = {
  role: string;
  company: string;
  url: string;
  period: string;
  description: string;
  color: string;
};

export const EXPERIENCE: Experience[] = [
  {
    role: "SDE Product Intern",
    company: "Memolane",
    url: "https://memolane.in/",
    period: "Mar 2026 — Current",
    description:
      "Working as a full-stack product engineer, shipping features across UI, APIs, and integrations in a fast-moving startup environment.",
    color: "#E84545",
  },
  {
    role: "React Engineer Intern",
    company: "Gnwebsoft",
    url: "https://www.gnwebsoft.com/",
    period: "Dec 2025 — Jan 2026",
    description:
      "Shipped React features in production, coordinating with backend team on API contracts.",
    color: "#6EE7E7",
  },
  {
    role: "Software Development Intern",
    company: "MNS Technoweb Pvt. Ltd.",
    url: "https://mnstechnologies.com/",
    period: "Dec 2023 — Mar 2024",
    description:
      "Developed backend modules using Laravel and integrated REST APIs with frontend systems.",
    color: "#F0D264",
  },
];

export type Education = {
  institution: string;
  degree: string;
  period: string;
  grade: string;
};

export const EDUCATION: Education[] = [
  {
    institution: "Darshan University",
    degree: "B.Tech CSE",
    period: "2024 — 2027",
    grade: "CGPA: 9.09",
  },
  {
    institution: "RK University",
    degree: "Diploma CE",
    period: "2021 — 2024",
    grade: "CGPA: 9.6",
  },
];

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
