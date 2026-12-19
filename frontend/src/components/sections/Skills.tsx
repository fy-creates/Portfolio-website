import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Tag from '../ui/Tag';
import { skillGroups } from '../../data/skills';

export default function Skills() {
  return (
    <Section id="skills" index="03" title="Skills" intro="What I work with today.">
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {skillGroups.map((g) => (
          <Reveal key={g.title}>
            <h3 className="font-mono text-xs tracking-widest text-muted">{g.title.toUpperCase()}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((i) => (
                <li key={i.name}>
                  <Tag note={i.note}>{i.name}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
