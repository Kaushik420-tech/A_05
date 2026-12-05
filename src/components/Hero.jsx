import bannerStack from '../assets/banner-stack.png';

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__container">
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-heading">
            <span className="hero__title-line">Build Your Ideal</span>
            <span className="hero__title-line text-gradient">Development Stack</span>
          </h1>

          <p className="hero__description">
            Explore frontend, backend, database, and tooling options, compare them side by side,
            and put together the stack that fits your next project.
          </p>

          <div className="hero__actions">
            <a className="button button--primary" href="#technologies">
              Explore Technologies
            </a>
            <a className="button button--outline" href="#about">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__halo" aria-hidden="true" />
          <img
            className="hero__image"
            src={bannerStack}
            width="526"
            height="526"
            alt="A layered neon illustration of a development technology stack"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
