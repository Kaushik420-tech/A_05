import { CloseIcon } from './Icons.jsx';

export default function StackPanel({ stack, onRemove, onClear }) {
  const isEmpty = stack.length === 0;

  return (
    <aside className="stack-panel" aria-labelledby="stack-heading">
      <div className="stack-panel__header">
        <h3 id="stack-heading">Your Stack</h3>
        <p aria-live="polite">
          {isEmpty ? 'No technologies selected yet.' : `${stack.length} Technology Selected`}
        </p>
      </div>

      {isEmpty ? (
        <p className="stack-panel__empty">Your stack is empty.</p>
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

      {!isEmpty && (
        <button type="button" className="stack-panel__remove-all" onClick={onClear}>
          Remove All
        </button>
      )}
    </aside>
  );
}
