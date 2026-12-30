export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'] },
  { title: 'Frontend', items: ['React', 'Tailwind CSS', 'Vite', 'React Router', 'Responsive design'] },
  { title: 'Backend', items: ['FastAPI', 'Express', 'PostgreSQL', 'SQLAlchemy', 'Celery', 'Redis'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Render'] },
  { title: 'AI and automation', items: ['LLM applications', 'AI agents', 'Groq', 'Gemini'] },
  { title: 'Design', items: ['UI/UX design', 'Photoshop', 'Canva'] },
];
