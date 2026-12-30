import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import { skillGroups } from '../../data/skills';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <Reveal>
        <table className="table">
          <caption className="sr-only">Skills by category</caption>
          <thead>
            <tr><th scope="col">Category</th><th scope="col">Skills</th></tr>
          </thead>
          <tbody>
            {skillGroups.map((g) => (
              <tr key={g.title}>
                <th scope="row">{g.title}</th>
                <td>{g.items.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
