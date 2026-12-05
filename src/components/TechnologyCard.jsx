import { StarIcon } from './Icons.jsx';

const badgeTones = {
  Popular: 'blue',
  Versatile: 'green',
  Fast: 'orange',
  'Full-Stack': 'indigo',
  Standard: 'green',
  'Top SQL': 'blue',
  Cache: 'pink',
  Ubiquitous: 'amber',
  Essential: 'blue',
  Robust: 'sky',
  Modern: 'cyan',
  Containers: 'blue',
};

export default function TechnologyCard({ technology, isAdded, onAdd }) {
  const { id, name, category, description, icon, rating, difficulty, badge } = technology;
  const badgeTone = badgeTones[badge] ?? 'neutral';
  const categoryClass = category.toLowerCase().replaceAll(' ', '-');

  return (
    <article className="tech-card" aria-labelledby={`technology-${id}`}>
      <div className="tech-card__top">
        <span className="tech-card__icon">
          <img src={icon} alt="" width="36" height="36" loading="lazy" />
        </span>
        <span className={`tech-badge tech-badge--${badgeTone}`}>{badge}</span>
      </div>

      <h3 className="tech-card__name" id={`technology-${id}`}>
        {name}
      </h3>
      <p className="tech-card__description">{description}</p>

      <div className="tech-card__meta">
        <span className={`tech-category tech-category--${categoryClass}`}>{category}</span>
        <span className="tech-card__difficulty">{difficulty}</span>
        <span className="tech-card__rating" aria-label={`Rated ${rating} out of 5`}>
          <StarIcon size={12} />
          <span aria-hidden="true">{rating}</span>
        </span>
      </div>

      <button
        type="button"
        className={`button tech-card__button ${isAdded ? 'button--soft-success' : 'button--dark'}`}
        onClick={() => onAdd(technology)}
        disabled={isAdded}
      >
        {isAdded ? '✓ Added to Stack' : 'Add to Stack'}
      </button>
    </article>
  );
}
