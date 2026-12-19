export type SkillGroup = { title: string; items: { name: string; note?: string }[] };

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    items: [
      { name: 'JavaScript' },
      { name: 'Python' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'TypeScript', note: 'learning' },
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
    ],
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
