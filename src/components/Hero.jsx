import Icon from './Icon';
import { heroFacts, profile } from '../data/content';
import { useLocalTime } from '../hooks/useLocalTime';
import './Hero.css';

export default function Hero() {
  const time = useLocalTime(profile.timeZone);

  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="wrap">
        <div className="hero__dateline meta">
          <span>{profile.role}</span>
          <span className="hero__dateline-mid">
            {profile.location}
            <span aria-hidden="true"> — </span>
            <time className="hero__clock tabular" dateTime={time?.date.toISOString()}>
              {time ? `${time.label} IST` : 'IST'}
            </time>
          </span>
          <span className="hero__dateline-end" suppressHydrationWarning>
            Portfolio · {new Date().getFullYear()}
          </span>
        </div>

        <h1 id="hero-name" className="hero__name">
          <span className="hero__line">
            <span>{profile.firstName}</span>
          </span>{' '}
          <span className="hero__line">
            <span>{profile.lastName}</span>
          </span>
        </h1>

        <div className="hero__grid">
          <div className="hero__intro">
            <p className="hero__lede">
              I build the systems behind the numbers — <em>databases, APIs and data pipelines</em> that turn raw
              records into reports people can act on.
            </p>
            <p className="hero__body">
              Full stack engineer at Systemstar, previously building MIS and reporting systems at South Point &amp;
              Company. I write backend services, design relational schemas and ship full-stack applications that are
              fast, maintainable, and actually work.
            </p>
            <div className="hero__actions">
              <a href="#projects" className="btn btn--solid">
                See selected work
                <Icon name="arrow-down" size={15} />
              </a>
              <a href={profile.resume} className="btn btn--line" target="_blank" rel="noopener">
                Résumé (PDF)
                <Icon name="arrow-up-right" size={15} />
              </a>
            </div>
          </div>

          <figure className="hero__portrait">
            <div className="hero__frame">
              <img
                src="/images/profile.webp"
                alt="Portrait of Abhishek Tiwari"
                width="819"
                height="1024"
                fetchpriority="high"
                decoding="async"
              />
            </div>
            <figcaption>
              <span className="meta">Fig. 1</span>
              <span>Abhishek Tiwari</span>
            </figcaption>
          </figure>
        </div>

        <dl className="hero__facts">
          {heroFacts.map((fact) => (
            <div key={fact.term} className="hero__fact">
              <dt className="meta">{fact.term}</dt>
              <dd>
                {fact.detail}
                {fact.note && <span className="hero__fact-note">{fact.note}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
