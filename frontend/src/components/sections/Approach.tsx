import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { approach } from '../../data/approach';

export default function Approach() {
  return (
    <Section id="approach" index="04" title="Approach" intro="Where I focus my engineering.">
      <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {approach.map((a, i) => (
          <li key={a.title} className="bg-bg">
            <Reveal className="h-full p-7">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 font-display text-xl text-fg">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
