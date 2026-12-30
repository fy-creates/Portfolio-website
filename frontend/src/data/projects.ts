export type Project = {
  slug: string;
  name: string;
  status: string;
  summary: string;
  problem: string;
  role: string;
  notes: string[];
  stack: string[];
  visual?: { kind: 'pipeline' | 'roles' | 'users'; title: string; items: string[] };
  links: { github?: string; live?: string };
};

export const featured: Project[] = [
  {
    slug: 'vu-chapel',
    name: 'VU Chapel',
    status: 'Frontend built · backend handled separately',
    summary:
      'A chapel attendance management web app for Vision University, with separate experiences for students, protocol officers and administrators.',
    problem:
      'Chapel attendance involves three groups with different jobs: students checking their record, protocol officers taking attendance, and administrators managing services, people and reports. Each workflow needs to stay distinct and quick.',
    role:
      'Frontend architecture, UI/UX design and React development. Backend integration is being handled separately by another engineer, so this project is presented as a frontend.',
    notes: [
      'Three role-based areas (student, protocol, admin), each with its own layout and navigation, built on nested React Router routes.',
      'Route guards for the protocol and admin areas are driven by an auth context rather than hard-coded in pages.',
      'A demo mode, off by default and enabled with an environment flag, lets reviewers walk through every portal without credentials.',
      'Shared UI primitives (Card, Button, Input, Badge, StatCard) and design tokens keep the three areas consistent.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Recharts', 'React Hook Form', 'Lucide React'],
    visual: {
      kind: 'roles',
      title: 'Three role-based areas',
      items: [
        'Student: dashboard, attendance history, services, profile',
        'Protocol: login, dashboard, take attendance, history',
        'Admin: dashboard, services, students, workers, records, reports, settings',
      ],
    },
    links: { github: 'https://github.com/fy-creates/vu-chapel', live: 'https://vu-chapel.vercel.app' },
  },
  {
    slug: 'fy-intelligence',
    name: 'FY Intelligence',
    status: 'V1 built · still evolving',
    summary:
      'A modular AI research agent that turns a research question into a source-backed report through planning, search, evidence evaluation, LLM synthesis and citation validation.',
    problem:
      'Research means repeatedly splitting a question into searches, judging sources and writing up findings. The hard part is keeping the final answer traceable to evidence instead of the model’s memory.',
    role: 'Design and implementation of the agent runtime and its FastAPI service.',
    notes: [
      'Evidence-first generation: the synthesis step works from supplied evidence, and citations are validated against it.',
      'LLM providers are configured behind an abstraction, so the research workflow does not depend on one vendor.',
      'A mock provider keeps the automated tests repeatable and offline; Pytest and Ruff are part of the workflow.',
      'API-first design: planning, evidence handling, synthesis and execution are separate modules behind a POST /v1/tasks endpoint.',
    ],
    stack: ['Python', 'FastAPI', 'Pydantic', 'Uvicorn', 'Pytest', 'Ruff', 'Docker'],
    visual: {
      kind: 'pipeline',
      title: 'Research pipeline',
      items: ['Plan', 'Search', 'Evidence', 'Dedupe + rank', 'Synthesise', 'Validate citations'],
    },
    links: { github: 'https://github.com/fy-creates/fy-intelligence' },
  },
  {
    slug: 'zenvicbiz',
    name: 'ZenvicBiz',
    status: 'Early stage · not launched',
    summary:
      'A general-purpose inventory management product under Zenvic, intended to serve businesses across different industries. Web-first, with a Windows desktop app possible later.',
    problem:
      'Stock is handled by people with very different responsibilities. The product has to give each of them an interface that fits their job without fragmenting the underlying inventory data.',
    role: 'Product discovery, product architecture, UX planning and interface design.',
    notes: [
      'Designing around six user roles rather than a single generic “user”.',
      'Web-first scope, with a possible desktop client treated as a later decision.',
      'Currently at the planning and design stage. There is no public repository or live product yet.',
    ],
    stack: ['Product design', 'UX planning', 'Architecture'],
    visual: {
      kind: 'users',
      title: 'Target users',
      items: [
        'Business owners',
        'Store managers',
        'Inventory officers',
        'Sales representatives',
        'Warehouse staff',
        'System administrators',
      ],
    },
    links: {},
  },
];

export type MoreProject = {
  name: string;
  status: string;
  description: string;
  stack: string[];
  links: { github?: string; live?: string };
};

export const more: MoreProject[] = [
  {
    name: 'UniApply NG',
    status: 'In development',
    description:
      'A university admission assistant that matches JAMB and WAEC results to eligible courses, with JWT authentication, application tracking and background document processing with OCR fallback.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis'],
    links: {},
  },
  {
    name: 'IKSYLvester & Co Furniture',
    status: 'Built',
    description:
      'E-commerce site for a Lagos furniture business, with Paystack payments and WhatsApp order confirmation.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Paystack'],
    links: { github: 'https://github.com/fy-creates/IK-sylvester' },
  },
  {
    name: 'FY Creative Studios website',
    status: 'Built',
    description: 'A dark-themed studio site with a custom cursor, image lightbox and contact form.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: { live: 'https://fy-creates.github.io/FYCREATIVESTUDIO/' },
  },
  {
    name: 'This portfolio',
    status: 'Live',
    description:
      'A React frontend with an Express and PostgreSQL backend that stores contact messages and powers a private admin dashboard for visits and messages.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Neon'],
    links: { github: 'https://github.com/fy-creates/Portfolio-website' },
  },
];
