import { CloseIcon } from './Icons.jsx';

export default function StackPanel({ stack, onRemove, onRemoveAll }) {
  const count = stack.length;

  return (
    <aside className="stack-panel" aria-labelledby="stack-heading">
      <div className="stack-panel__header">
        <h3 id="stack-heading">Your Stack</h3>
        <p aria-live="polite">
          {count === 0 ? 'No technologies selected yet.' : `${count} Technology Selected`}
        </p>
      </div>

      {count === 0 ? (
        <div className="stack-panel__empty">
          <span>Your stack is empty.</span>
        </div>
      ) : (
        <ul className="stack-list">
          {stack.map((technology) => (
            <li className="stack-item" key={technology.id}>
              <span className="stack-item__icon">
                <img src={technology.icon} alt="" width="30" height="30" />
              </span>
              <span className="stack-item__copy">
                <span className="stack-item__name">{technology.name}</span>
                <span className="stack-item__category">{technology.category}</span>
              </span>
              <button
                type="button"
                className="stack-item__remove"
                onClick={() => onRemove(technology)}
                aria-label={`Remove ${technology.name} from your stack`}
              >
                <CloseIcon size={17} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {count > 0 && (
        <button type="button" className="stack-panel__remove-all" onClick={onRemoveAll}>
          Remove All
        </button>
      )}
    </aside>
  );
}
