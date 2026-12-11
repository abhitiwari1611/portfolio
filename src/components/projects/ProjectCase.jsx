import Icon from '../Icon';
import PipelineFigure from './PipelineFigure';

export default function ProjectCase({ project, index }) {
  const number = `02.${index + 1}`;
  const titleId = `project-${project.id}`;

  return (
    <article className="case reveal" aria-labelledby={titleId}>
      <header className="case__head">
        <span className="case__num meta tabular">{number}</span>
        <h3 id={titleId} className="case__title">
          {project.title}
        </h3>
        <p className="case__kind meta">{project.kind}</p>
      </header>

      <div className="case__grid">
        <div className="case__text">
          <p className="case__summary">{project.summary}</p>

          <dl className="results">
            {project.results.map((result) => (
              <div key={result.label} className="results__row">
                <dt className="results__label">
                  {result.label}
                  <span className="results__context">{result.context}</span>
                </dt>
                <dd className="results__value tabular">{result.value}</dd>
              </div>
            ))}
          </dl>

          <div className="case__foot">
            <ul className="stack-line" aria-label="Technologies">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <a className="link link--quiet case__repo" href={project.repo} target="_blank" rel="noopener noreferrer">
              Source on GitHub
              <span className="visually-hidden"> for {project.title}</span>
              <Icon name="arrow-up-right" size={14} />
            </a>
          </div>
        </div>

        <PipelineFigure steps={project.pipeline} caption={project.figureCaption} figureNumber={`${index + 2}`} />
      </div>
    </article>
  );
}
