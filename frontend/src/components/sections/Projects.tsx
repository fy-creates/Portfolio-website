import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import Tag from '../ui/Tag';
import { featured, more } from '../../data/projects';

const link = 'text-sm underline decoration-accent underline-offset-4 hover:text-accent';

function Links({ name, links }: { name: string; links: { github?: string; live?: string } }) {
  return (
    <div className="mt-3 flex gap-5">
      {links.live && <a href={links.live} target="_blank" rel="noopener noreferrer" aria-label={`${name} live demo`} className={link}>Live demo</a>}
      {links.github && <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label={`${name} source code`} className={link}>Source</a>}
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-12">
        {featured.map((p) => (
          <li key={p.slug}>
<Reveal>
            <h3 className="font-display tracking-tight text-xl font-semibold">{p.name}</h3>
            <p className="text-sm text-accent">{p.status}</p>
            <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}
            </ul>
            <details className="mt-4 text-sm text-muted">
              <summary className="cursor-pointer text-fg">My role and engineering notes</summary>
              <p className="mt-3 leading-relaxed">{p.role}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                {p.notes.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </details>
            <Links name={p.name} links={p.links} /></Reveal>

          </li>
        ))}
      </ul>

      <h3 className="mb-4 mt-14 font-display text-lg font-semibold tracking-tight">More work</h3>
      <Reveal>
        <table className="table">
          <caption className="sr-only">More projects</caption>
          <thead>
            <tr><th scope="col">Project</th><th scope="col">About</th></tr>
          </thead>
          <tbody>
            {more.map((m) => (
              <tr key={m.name}>
                <th scope="row">
                  {m.name}
                  <span className="block text-sm font-normal text-muted">{m.status}</span>
                </th>
                <td>
                  {m.description}
                  <Links name={m.name} links={m.links} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
