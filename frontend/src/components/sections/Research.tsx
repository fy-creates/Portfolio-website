import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

const interests = [
  ['AI research agents', 'Planning, retrieval and checking that answers trace back to their sources.'],
  ['Intelligent systems and automation', 'LLM-powered tools that take on repetitive, multi-step work.'],
  ['Software architecture', 'Keeping systems modular and testable as they grow.'],
] as const;

export default function Research() {
  return (
    <Section id="research" title="Research interests">
      <ul className="space-y-5">
        {interests.map(([title, text]) => (
          <li key={title}>
<Reveal>
            <h3 className="font-medium">{title}</h3>
            <p className="mt-1 leading-relaxed text-muted">{text}</p>
          </Reveal>
</li>
        ))}
      </ul>
    </Section>
  );
}
