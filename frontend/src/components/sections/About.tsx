import { ArrowUpRight } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { site, ventures } from '../../data/site';

export default function About() {
  return (
    <Section id="about" index="01" title="About" intro="A computer science student who learns by building.">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I’m a 400-level Computer Science student at {site.school}, working toward a career in software
            engineering. My strongest ground is the frontend: React, Tailwind and component-driven interfaces.
            I’m extending that into backend services with Python and FastAPI, and into AI-powered applications.
          </p>
          <p>
            Each project here started with a real problem, from tracking chapel attendance to structuring an
            inventory product to making a research agent cite its evidence, and each one taught me something a
            tutorial couldn’t.
          </p>
          <p>
            Before software I started a design studio. It still shapes how I think about hierarchy, spacing and
            usability, but engineering is where I’m investing my time. The long-term goal is to build useful
            technology products and, eventually, technology businesses.
          </p>
        </Reveal>

        <Reveal>
          <p className="font-mono text-xs tracking-widest text-muted">ALSO</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {ventures.map((v) => (
              <li key={v.name} className="py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-lg text-fg">{v.name}</p>
                    <p className="font-mono text-xs text-accent">{v.role}</p>
                    <p className="mt-2 text-sm text-muted">{v.note}</p>
                  </div>
                  {v.href && (
                    <a
                      href={v.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${v.name}`}
                      className="mt-1 text-muted transition-colors hover:text-accent"
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
