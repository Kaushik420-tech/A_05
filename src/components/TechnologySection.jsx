import StackPanel from './StackPanel.jsx';
import TechnologyCard from './TechnologyCard.jsx';

function LoadingState() {
  return (
    <div className="tech-status tech-status--loading" role="status" aria-live="polite">
      <span className="tech-spinner" aria-hidden="true" />
      <p>Loading the technology catalogue…</p>
      <span>Fresh tools are on their way.</span>
    </div>
  );
}

function ErrorState({ onRetry }) {
  return (
    <div className="tech-status tech-status--error" role="alert">
      <span className="tech-status__icon" aria-hidden="true">
        !
      </span>
      <h3>We couldn’t load the technologies.</h3>
      <p>Check your connection and try again — your next stack is waiting.</p>
      <button type="button" className="button button--outline" onClick={onRetry}>
        Try Again
      </button>
    </div>
  );
}

export default function TechnologySection({
  technologies,
  status,
  stack,
  onAdd,
  onRemove,
  onClear,
  onRetry,
}) {
  return (
    <section className="technologies" id="technologies" aria-labelledby="technologies-heading">
      <div className="container">
        <header className="section-heading">
          <h2 id="technologies-heading">
            Explore the <span className="text-gradient">Technologies</span>
          </h2>
          <p>Pick one technology per category to build your ideal stack.</p>
        </header>

        <div className="tech-layout">
          <div
            className="tech-grid"
            id="projects"
            aria-busy={status === 'loading'}
          >
            {status === 'loading' && <LoadingState />}
            {status === 'error' && <ErrorState onRetry={onRetry} />}
            {status === 'ready' &&
              technologies.map((technology) => (
                <TechnologyCard
                  key={technology.id}
                  technology={technology}
                  isAdded={stack.some((item) => item.id === technology.id)}
                  onAdd={onAdd}
                />
              ))}
          </div>

          <StackPanel stack={stack} onRemove={onRemove} onClear={onClear} />
        </div>
      </div>
    </section>
  );
}
