export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="container-site">
        <div className="c02-about" data-reveal="true">
          <div className="c02-about__photo" aria-hidden="true" />
          <div className="c02-about__copy">
            <p className="c02-section-label">Who we are</p>
            <h2 id="about-title" className="type-section">Construction software, built in Riyadh.</h2>
            <p className="type-lead">Siola builds the platform that connects contractors, suppliers and financing partners. Licensed partners decide which requests to fund and pay suppliers directly.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
