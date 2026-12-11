import Section from './Section';
import { skills } from '../data/content';
import './Skills.css';

export default function Skills() {
  return (
    <Section
      id="stack"
      number="03"
      title="Stack"
      deck="Languages, frameworks and tools from my work and projects. No proficiency bars — the projects are the evidence."
    >
      <div className="stack">
        {skills.map((group, i) => (
          <div key={group.group} className="stack__group reveal" style={{ '--reveal-i': i % 3 }}>
            <h3 className="stack__label meta">{group.group}</h3>
            <ul className="stack__items">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
