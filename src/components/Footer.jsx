import Icon from './Icon';
import { nav, profile } from '../data/content';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div className="site-footer__sign">
            <p className="site-footer__name">{profile.name}</p>
            <p className="site-footer__role">
              {profile.role} · {profile.location}
            </p>
          </div>

          <nav className="site-footer__col" aria-label="Footer">
            <h2 className="meta">Sections</h2>
            <ul>
              {nav.map((item) => (
                <li key={item.id}>
                  <a className="link" href={`#${item.id}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="meta">Elsewhere</h2>
            <ul>
              <li>
                <a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="link" href={`mailto:${profile.email}`}>
                  Email
                </a>
              </li>
              <li>
                <a className="link" href={profile.resume} target="_blank" rel="noopener">
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col site-footer__colophon">
            <h2 className="meta">Colophon</h2>
            <p>
              Set in Newsreader and IBM Plex. Built with React and Vite, self-hosted fonts, no trackers.
            </p>
          </div>
        </div>

        <div className="site-footer__base">
          <p className="mono" suppressHydrationWarning>
            © {year} {profile.name}
          </p>
          <a className="link site-footer__top" href="#top">
            Back to top <Icon name="arrow-up" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
