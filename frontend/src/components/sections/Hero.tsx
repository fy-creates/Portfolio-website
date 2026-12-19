import { ArrowDown, Download } from 'lucide-react';
import { site } from '../../data/site';

const now = [
  ['Building', 'FY Intelligence, a source-backed AI research agent'],
  ['Shipping', 'VU Chapel, a role-based attendance frontend'],
  ['Learning', 'TypeScript, deeper backend work, AI agents'],
] as const;

export default function Hero() {
  return (
    <section id="top" className="hero-glow relative flex min-h-[100svh] items-center pt-24 pb-16">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-xs tracking-widest text-accent">
            {site.fullName.toUpperCase()} / COMPUTER SCIENCE, {site.school.toUpperCase()}
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.04] tracking-tight text-fg sm:text-6xl lg:text-7xl">
            Software engineer,
            <br />
            <span className="glow-text text-accent">frontend first.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            I’m FY. I build React interfaces, Python services and AI-powered tools, and I like problems where
            the interface, the API and the data all have to agree.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-accent px-6 py-3 font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              Explore projects <ArrowDown size={16} />
            </a>
            <a href="#contact" className="border border-line px-6 py-3 font-medium text-fg transition-colors hover:border-accent hover:text-accent">
              Get in touch
            </a>
            <a
              href={site.resume.href}
              download={site.resume.filename}
              className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-fg"
            >
              <Download size={15} /> Resume (PDF)
            </a>
          </div>
        </div>

        <aside aria-label="What I'm working on" className="border border-line bg-surface/60 p-6">
          <p className="font-mono text-xs tracking-widest text-muted">NOW</p>
          <dl className="mt-5 space-y-5">
            {now.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-xs text-accent">{k}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
