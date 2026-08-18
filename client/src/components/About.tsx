import './About.css';

export default function About() {
  return (
    <section id="about" className="about section-pad">
      <div className="wrap about__grid">
        <div className="about__intro">
          <span className="index-mark">01</span>
          <span className="eyebrow">Brown's Jazziest A Cappella Group</span>
          <h2 className="about__title">
            About the Keys
          </h2>
        </div>

        <div className="about__body">
          <p>
            Founded in 1983 by Audrey Silver and Norman Ryan, The Higher Keys are Brown University's oldest all-gender a cappella group. We love singing jazz, pop, R&B, and more! 
          </p>
          <p>
            We perform under arches, at campus venues, and on international and domestic tours! Follow us on social media to see where we are performing next! 
          </p>

          <div className="about__figure">
            <img src="/images/performance-2.jpg" alt="The Higher Keys performing live" />
          </div>

          <ul className="about__tags">
            <li>All-Gender</li>
            <li>A Cappella</li>
            <li>Jazz</li>
            <li>Brown University</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
