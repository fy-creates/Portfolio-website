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
      <Reveal>
        <table className="table">
          <caption className="sr-only">Research interests</caption>
          <thead>
            <tr><th scope="col">Area</th><th scope="col">Focus</th></tr>
          </thead>
          <tbody>
            {interests.map(([title, text]) => (
              <tr key={title}>
                <th scope="row">{title}</th>
                <td>{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
