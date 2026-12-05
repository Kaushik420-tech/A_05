export default function Brand({ className = '', markClassName = '' }) {
  return (
    <span className={`brand ${className}`.trim()}>
      <span className={`brand__mark ${markClassName}`.trim()} aria-hidden="true">
        DS
      </span>
      <span className="brand__name">
        Dev <span className="brand__accent">Stack</span>
      </span>
    </span>
  );
}
