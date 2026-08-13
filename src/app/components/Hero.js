import ProfileMedia from "./ProfileMedia";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-media">
        <ProfileMedia />
      </div>

      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="availability-dot" aria-hidden="true" />
          Available for select projects
        </div>
        <h1 id="hero-title">
          I build digital systems that make work <em>flow.</em>
        </h1>
        <p className="hero-intro">
          I&apos;m Paul, an automation engineer and full-stack developer turning
          disconnected tools and repetitive tasks into reliable products and workflows.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore selected work <span aria-hidden="true">↓</span>
          </a>
          <a className="text-link" href="mailto:paul.bongaos.work@gmail.com">
            paul.bongaos.work@gmail.com <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <p className="hero-location">Bohol, Philippines · Working worldwide</p>
    </section>
  );
}
