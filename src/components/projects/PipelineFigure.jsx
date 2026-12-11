/**
 * A project's architecture drawn as an ordered list of stages on "engineering
 * paper". It is real markup (an <ol>), so it reads correctly to screen readers
 * and reflows naturally on small screens.
 */
export default function PipelineFigure({ steps, caption, figureNumber }) {
  return (
    <figure className="pipeline">
      <ol className="pipeline__steps">
        {steps.map((step, i) => (
          <li key={step.title} className="pipeline__step">
            <span className="pipeline__node" aria-hidden="true" />
            <span className="pipeline__stage meta">
              <span className="tabular">{String(i + 1).padStart(2, '0')}</span> {step.stage}
            </span>
            <span className="pipeline__title">{step.title}</span>
            <span className="pipeline__detail">{step.detail}</span>
          </li>
        ))}
      </ol>
      <figcaption className="pipeline__caption">
        <span className="meta">Fig. {figureNumber}</span> {caption}
      </figcaption>
    </figure>
  );
}
