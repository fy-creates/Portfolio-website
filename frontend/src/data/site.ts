export const site = {
  brand: 'FY',
  fullName: 'Okorie Ifeanyi John',
  role: 'Software Engineer',
  location: 'Lagos, Nigeria',
  school: 'Vision University',
  // Taken from the resumes.
  email: 'okorieifeanyi071@gmail.com',
  resumes: [
    { label: 'Frontend CV', href: '/resume-frontend.pdf', filename: 'Ifeanyi-Okorie-Frontend-CV.pdf' },
    { label: 'Software CV', href: '/resume-software.pdf', filename: 'Ifeanyi-Okorie-Software-Engineering-CV.pdf' },
  ],
} as const;

export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/fy-creates' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ifeanyi-okorie-59a040313' },
  { id: 'x', label: 'X', href: 'https://x.com/FY_lowkey' },
] as const;

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ventures = [
  {
    name: 'FY Creative Studios',
    role: 'Founder',
    note: 'Design studio: branding, flyers and web design.',
    href: 'https://fy-creates.github.io/FYCREATIVESTUDIO/',
  },
  { name: 'Zenvic', role: 'Co-founder', note: 'Home of the ZenvicBiz inventory product.', href: null },
] as const;
