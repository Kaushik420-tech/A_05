import TechnologyCard from './TechnologyCard.jsx';
import StackPanel from './StackPanel.jsx';
import { RefreshIcon } from './Icons.jsx';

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
        <RefreshIcon />
        Try Again
      </button>
    </div>
  );
}

export default function TechnologySection({
  technologies,
  loading,
  error,
  onRetry,
  addedIds,
  onAdd,
  stack,
  onRemove,
  onRemoveAll,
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
          <div className="tech-grid" id="projects">
            {loading && <LoadingState />}

            {!loading && error && <ErrorState onRetry={onRetry} />}

            {!loading &&
              !error &&
              technologies.map((technology) => (
                <TechnologyCard
                  key={technology.id}
                  technology={technology}
                  isAdded={addedIds.has(technology.id)}
                  onAdd={onAdd}
                />
              ))}
          </div>

          <StackPanel stack={stack} onRemove={onRemove} onRemoveAll={onRemoveAll} />
        </div>
      </div>
    </section>
  );
}
