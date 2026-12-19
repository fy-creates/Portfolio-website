# FY — Software Engineering Portfolio

Portfolio of FY (Okorie Ifeanyi John), a Computer Science student and frontend-first software engineer.

## Structure

```
frontend/   React 19 + TypeScript + Vite + Tailwind CSS v4 (public site and private admin pages)
backend/    Express + PostgreSQL (Prisma migrations): contact messages, page-view analytics, admin API
```

### Frontend layout (`frontend/src`)

| Folder | Purpose |
|---|---|
| `data/` | All site content (profile, projects, skills, approach). Edit copy here, not in components. |
| `components/layout/` | Header (with mobile menu) and Footer |
| `components/sections/` | Page sections: Hero, About, Projects, Skills, Approach, Contact |
| `components/ui/` | Shared primitives: Section, Reveal, Tag, brand icons |
| `pages/` | Route pages: Home, NotFound, AdminLogin, AdminDashboard (lazy-loaded) |
| `services/` | API client for contact and analytics |
| `index.css` | Design tokens (`@theme`) and global styles |

## Run locally

```bash
cd frontend
npm install
npm run dev        # development
npm run lint       # ESLint
npm run build      # type-check + production build
```

Set `VITE_API_URL` to the backend origin so the contact form and analytics work. Backend setup needs `DATABASE_URL`,
`ADMIN_PASSWORD`, `JWT_SECRET` and `FRONTEND_URL` (see `backend/src`). Never commit `.env` files.

## Content rules

Content in `frontend/src/data` only states things that can be verified from the linked repositories or from the
owner. Project status labels (for example "backend handled separately") are deliberate; keep them accurate.
