import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__image">
        <img src="/images/HIGHER-KEYS-758.jpg" alt="The Higher Keys performing together" />
      </div>
      <div className="hero__scrim" />

      <div className="wrap hero__content">
        <span className="eyebrow eyebrow--light">Brown University's Oldest All-Gender A Cappella Group</span>
        <h1 className="hero__title">
          The Higher
          <br />
          Keys
        </h1>
        <div className="hero__actions">
          <a href="#listen" className="btn btn-primary">
            Listen Now
          </a>
          <a href="#contact" className="btn btn-outline">
            Book the Keys
          </a>
        </div>
      </div>

      <div className="hero__foot">
        <div className="wrap hero__foot-row">
          <span>Jazz &nbsp;&middot;&nbsp; Vocal Harmony &nbsp;&middot;&nbsp; Providence, RI</span>
          <span className="hero__scroll">Scroll</span>
        </div>
      </div>
    </section>
  );
}
