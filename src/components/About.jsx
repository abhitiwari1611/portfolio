import Section from './Section';
import { about } from '../data/content';
import './About.css';

function Entries({ items }) {
  return (
    <ul className="entries">
      {items.map((item) => (
        <li key={item.name}>
          <span className="entries__name">{item.name}</span>
          <span className="entries__detail">{item.issuer || item.detail}</span>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  const { education } = about;

  return (
    <Section id="about" number="04" title="About">
      <div className="about">
        <div className="about__prose reveal">
          {about.paragraphs.map((text, i) => (
            <p key={i} className={i === 0 ? 'about__first' : undefined}>
              {text}
            </p>
          ))}
        </div>

        <aside className="about__side" aria-label="Education and more">
          <section className="about__block reveal" aria-labelledby="edu-title">
            <h3 id="edu-title" className="about__label meta">
              Education
            </h3>
            <p className="about__degree">{education.degree}</p>
            <p className="about__inst">{education.institution}</p>
            <p className="about__meta mono tabular">
              {education.location} · {education.period} · {education.grade}
            </p>
          </section>

          <section className="about__block reveal" aria-labelledby="cert-title">
            <h3 id="cert-title" className="about__label meta">
              Certifications
            </h3>
            <Entries items={about.certifications} />
          </section>

          <section className="about__block reveal" aria-labelledby="outside-title">
            <h3 id="outside-title" className="about__label meta">
              Outside of work
            </h3>
            <Entries items={about.outside} />
          </section>
        </aside>
      </div>
    </Section>
  );
}
