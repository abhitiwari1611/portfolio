import Icon from './Icon';
import Section from './Section';
import ProjectCase from './projects/ProjectCase';
import { featuredProjects, moreProjects, profile } from '../data/content';
import './Projects.css';

export default function Projects() {
  return (
    <Section
      id="projects"
      number="02"
      title="Selected projects"
      deck="Each one end to end: data in, a working model or service out. Figures show how they are put together."
    >
      <div className="cases">
        {featuredProjects.map((project, i) => (
          <ProjectCase key={project.id} project={project} index={i} />
        ))}
      </div>

      <div className="more reveal">
        <div className="more__head">
          <h3 className="more__title">Data &amp; analytics work</h3>
          <a className="link link--quiet" href={profile.links.github} target="_blank" rel="noopener noreferrer">
            All repositories on GitHub
            <Icon name="arrow-up-right" size={14} />
          </a>
        </div>
        <ol className="more__list">
          {moreProjects.map((project, i) => (
            <li key={project.title} className="more__row">
              <span className="more__num meta tabular">02.{featuredProjects.length + i + 1}</span>
              <h4 className="more__name">{project.title}</h4>
              <p className="more__summary">{project.summary}</p>
              <ul className="stack-line more__stack" aria-label="Technologies">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
