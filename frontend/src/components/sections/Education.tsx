import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <Reveal>
        <table className="table">
          <caption className="sr-only">Education</caption>
          <thead>
            <tr><th scope="col">Programme</th><th scope="col">Details</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">B.Sc. Computer Science</th>
              <td>Vision University, Ogun State, Nigeria</td>
            </tr>
            <tr>
              <th scope="row">Level and period</th>
              <td>400 level, 2024 to present, expected graduation 2027</td>
            </tr>
            <tr>
              <th scope="row">Final year project</th>
              <td>TEMi, where I am the main engineer</td>
            </tr>
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
