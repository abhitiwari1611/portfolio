/**
 * Numbered broadsheet section: a sticky label column (number + title) on wide
 * screens, stacked above the content on narrow ones.
 */
export default function Section({ id, number, title, deck, children, className = '' }) {
  const headingId = `${id}-title`;
  return (
    <section id={id} className={`section ${className}`.trim()} aria-labelledby={headingId}>
      <div className="wrap section__grid">
        <header className="section__head reveal">
          <span className="section__num" aria-hidden="true">
            {number}
          </span>
          <h2 id={headingId} className="section__title">
            {title}
          </h2>
          {deck && <p className="section__deck">{deck}</p>}
        </header>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}
