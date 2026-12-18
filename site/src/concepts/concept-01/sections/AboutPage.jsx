import ActionLink from '../components/ActionLink';
import AboutHero from './AboutHero';

const principles = [
  { title: 'Simple', copy: 'Make the decisions behind every project easier to understand.' },
  { title: 'Human', copy: 'Build around the people who do the work and depend on it.' },
  { title: 'Solid', copy: 'Create clear records that everyone involved can work from.' },
];

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <section aria-labelledby="platform-heading" className="bg-paper">
        <div className="container-site c01-page-intro about-platform">
          <h2 id="platform-heading" className="type-section">One platform for construction.</h2>
          <div>
            <p className="type-lead text-graphite">We build software for the work that happens between companies on a project. Siola is designed to sit alongside the systems contractors already use.</p>
            <p className="type-lead mt-6 text-graphite">We’re starting with CEPP, which helps contractors run early payment programmes for their suppliers.</p>
            <div className="action-group about-platform__action"><ActionLink href="/cepp">Explore our first solution</ActionLink></div>
          </div>
        </div>
      </section>
      <section aria-label="Our principles" data-review-anchor="about-principles" className="bg-paper about-values">
        <div className="container-site">
          <ul className="about-values__list">
            {principles.map(({ title, copy }) => (
              <li key={title}><h3 className="type-card">{title}</h3><p className="type-lead text-graphite">{copy}</p></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
