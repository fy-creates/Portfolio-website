import { ArrowUpRight } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Tag from '../ui/Tag';
import { GithubIcon } from '../ui/Icons';
import { featured, more, type Project } from '../../data/projects';

function Visual({ visual }: { visual: NonNullable<Project['visual']> }) {
  return (
    <figure className="border border-line bg-surface/60 p-5" aria-label={visual.title}>
      <figcaption className="font-mono text-xs tracking-widest text-muted">{visual.title.toUpperCase()}</figcaption>
      {visual.kind === 'pipeline' ? (
        <ol className="mt-4 space-y-2">
          {visual.items.map((s, i) => (
            <li key={s} className="flex items-center gap-3 text-sm text-fg">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 border-b border-line pb-2">{s}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="mt-4 space-y-3">
          {visual.items.map((s) => (
            <li key={s} className="flex gap-3 text-sm leading-snug text-fg">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
              {s}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

function Links({ links }: { links: { github?: string; live?: string } }) {
  if (!links.github && !links.live) return null;
  const cls =
    'inline-flex items-center gap-2 border border-line px-4 py-2 text-sm text-fg transition-colors hover:border-accent hover:text-accent';
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.live && (
        <a href={links.live} target="_blank" rel="noopener noreferrer" className={cls}>
          Live demo <ArrowUpRight size={15} />
        </a>
      )}
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer" className={cls}>
          <GithubIcon width={15} height={15} /> Source
        </a>
      )}
    </div>
  );
}

function Detail({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <dt className="font-mono text-xs tracking-widest text-accent">{label}</dt>
      <dd className="mt-1.5 text-sm leading-relaxed text-muted">{children}</dd>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" index="02" title="Projects" intro="Real work, with the engineering behind it.">
      <div className="space-y-20">
        {featured.map((p, i) => (
          <Reveal key={p.slug}>
            <article className="grid gap-10 border-t border-line pt-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="font-mono text-xs text-muted">
                  {String(i + 1).padStart(2, '0')} · <span className="text-accent">{p.status}</span>
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold text-fg sm:text-4xl">{p.name}</h3>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg/90">{p.summary}</p>

                <dl className="mt-8 space-y-5">
                  <Detail label="PROBLEM">{p.problem}</Detail>
                  <Detail label="MY ROLE">{p.role}</Detail>
                </dl>

                <h4 className="mt-8 font-mono text-xs tracking-widest text-accent">ENGINEERING NOTES</h4>
                <ul className="mt-3 space-y-2.5">
                  {p.notes.map((n) => (
                    <li key={n} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden />
                      {n}
                    </li>
                  ))}
                </ul>

                <ul className="mt-8 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s}>
                      <Tag>{s}</Tag>
                    </li>
                  ))}
                </ul>
                <Links links={p.links} />
              </div>
              {p.visual && (
                <div className="lg:pt-10">
                  <Visual visual={p.visual} />
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-24">
        <h3 className="font-mono text-xs tracking-widest text-muted">MORE WORK</h3>
        <ul className="mt-4 grid gap-px border border-line bg-line md:grid-cols-3">
          {more.map((m) => (
            <li key={m.name} className="flex flex-col bg-bg p-6">
              <p className="font-mono text-xs text-accent">{m.status}</p>
              <h4 className="mt-2 font-display text-xl text-fg">{m.name}</h4>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{m.description}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {m.stack.map((s) => (
                  <li key={s} className="font-mono text-xs text-muted">
                    {s}
                    <span className="text-line"> /</span>
                  </li>
                ))}
              </ul>
              <Links links={m.links} />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          More on{' '}
          <a
            href="https://github.com/fy-creates?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg underline decoration-accent underline-offset-4 hover:text-accent"
          >
            GitHub
          </a>
          .
        </p>
      </Reveal>
    </Section>
  );
}
