import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import { skillGroups } from '../../data/skills';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-5">
<Reveal>
        {skillGroups.map((g) => (
          <div key={g.title} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
            <dt className="font-medium">{g.title}</dt>
            <dd className="leading-relaxed text-muted">
              {g.items.map((i) => (i.note ? `${i.name} (${i.note})` : i.name)).join(', ')}
            </dd>
          </div>
        ))}
      </Reveal>
</dl>
    </Section>
  );
}
