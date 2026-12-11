import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { nav, profile } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import './Navbar.css';

const SECTION_IDS = nav.map((item) => item.id);

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const label = theme ? `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme` : 'Toggle colour theme';
  // Both icons are rendered and CSS shows the right one from html[data-theme],
  // so the prerendered markup is correct before hydration.
  return (
    <button type="button" className="icon-btn theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <Icon name="sun" size={17} className="theme-toggle__sun" />
      <Icon name="moon" size={17} className="theme-toggle__moon" />
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const toggleRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Mobile sheet: lock scroll, focus the first link, close on Escape, trap Tab.
  useEffect(() => {
    if (!open) return undefined;
    const sheet = sheetRef.current;
    const focusables = () => Array.from(sheet.querySelectorAll('a, button'));
    document.body.style.overflow = 'hidden';
    focusables()[0]?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = [toggleRef.current, ...focusables()];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 860) close(false);
    };

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, close]);

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap site-nav__bar">
        <a href="#top" className="site-nav__brand" onClick={() => open && close(false)}>
          <span className="site-nav__mark" aria-hidden="true">
            AT
          </span>
          <span className="site-nav__name">{profile.name}</span>
        </a>

        <nav className="site-nav__links" aria-label="Sections">
          <ol>
            {nav.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? 'is-active' : undefined}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  <span className="site-nav__idx" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="site-nav__actions">
          <ThemeToggle />
          <a className="btn btn--line site-nav__resume" href={profile.resume} target="_blank" rel="noopener">
            Résumé
            <Icon name="arrow-up-right" size={14} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn site-nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={sheetRef}
        className="site-nav__sheet"
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <nav aria-label="Sections (mobile)">
          <ol>
            {nav.map((item, i) => (
              <li key={item.id} style={{ '--i': i }}>
                <a href={`#${item.id}`} onClick={() => close(false)}>
                  <span className="site-nav__idx" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="site-nav__sheet-foot">
          <a className="link" href={profile.resume} target="_blank" rel="noopener">
            Résumé (PDF) <Icon name="arrow-up-right" size={14} />
          </a>
          <a className="link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </div>
    </header>
  );
}
