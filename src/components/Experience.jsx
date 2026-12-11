import Section from './Section';
import { experience } from '../data/content';
import './Experience.css';

export default function Experience() {
  return (
    <Section id="experience" number="01" title="Experience">
      <ol className="roles">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="role reveal">
            <div className="role__when">
              <p className="meta tabular">
                <time>{job.start}</time> — {job.current ? <span className="role__now">{job.end}</span> : <time>{job.end}</time>}
              </p>
            </div>

            <div className="role__main">
              <h3 className="role__title">{job.role}</h3>
              <p className="role__company">{job.company}</p>
              <p className="role__summary">{job.summary}</p>

              <ul className="role__highlights">
                {job.highlights.map((item) => (
                  <li key={item.title}>
                    <span className="role__hl-title">{item.title}</span>
                    <span className="role__hl-text">
                      {item.text}
                      {item.metric && (
                        <>
                          {' '}
                          <strong className="role__metric tabular">{item.metric}</strong>
                        </>
                      )}
                      {item.after ? ` ${item.after}` : item.metric ? '.' : ''}
                    </span>
                  </li>
                ))}
              </ul>

              <ul className="stack-line role__stack" aria-label="Technologies">
                {job.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
