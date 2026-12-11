import Section from './Section';
import { experience } from '../data/content';
import './Experience.css';

function Highlight({ item }) {
  return (
    <li>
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
  );
}

export default function Experience() {
  return (
    <Section id="experience" number="01" title="Experience">
      <ol className="roles">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="role reveal">
            <div className="role__when">
              <p className="meta tabular">
                <time>{job.start}</time> —{' '}
                {job.current ? <span className="role__now">{job.end}</span> : <time>{job.end}</time>}
              </p>
            </div>

            <div className="role__main">
              <h3 className="role__title">{job.role}</h3>
              <p className="role__company">{job.company}</p>
              {job.summary && <p className="role__summary">{job.summary}</p>}

              {/* Highlights and stack are optional: a new role may not have any yet. */}
              {job.highlights?.length > 0 && (
                <ul className="role__highlights">
                  {job.highlights.map((item) => (
                    <Highlight key={item.title} item={item} />
                  ))}
                </ul>
              )}

              {job.stack?.length > 0 && (
                <ul className="stack-line role__stack" aria-label="Technologies">
                  {job.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
