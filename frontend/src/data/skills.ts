export type SkillGroup = { title: string; items: { name: string; note?: string }[] };

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    items: [
      { name: 'JavaScript' },
      { name: 'Python' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'TypeScript' },
      { name: 'SQL' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React' },
      { name: 'Vite' },
      { name: 'Tailwind CSS' },
      { name: 'React Router' },
      { name: 'Lucide React' },
      { name: 'Framer Motion' },
      { name: 'Responsive web development' },
      { name: 'Component-based architecture' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Python' },
      { name: 'FastAPI' },
      { name: 'Pydantic' },
      { name: 'Uvicorn' },
      { name: 'REST API development and integration' },
      { name: 'Node.js and Express' },
      { name: 'PostgreSQL' },
      { name: 'SQLAlchemy' },
      { name: 'Celery' },
      { name: 'Redis' },
      { name: 'Authentication' },
      { name: 'Database design' },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Linux terminal' },
      { name: 'Docker' },
      { name: 'Pytest' },
      { name: 'Ruff' },
      { name: 'NPM' },
      { name: 'Render' },
      { name: 'Vercel' },
    ],
  },
  {
    title: 'Design',
    items: [{ name: 'UI/UX design' }, { name: 'Photoshop' }, { name: 'Canva' }],
  },
  {
    title: 'AI and automation',
    items: [
      { name: 'OpenAI-compatible APIs' },
      { name: 'Groq' },
      { name: 'Gemini' },
      { name: 'LLM-powered applications' },
      { name: 'AI agents and automation' },
    ],
  },
];
