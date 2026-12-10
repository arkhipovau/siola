export default function About({ revised }) {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white">
      <div className="container-site">
        <div className="c01-about-summary">
          <div>
            <p className="c01-eyebrow">Who we are</p>
            <h2 id="about-title" className="type-card">Construction software, built in Riyadh.</h2>
          </div>
          <p className="type-lead text-graphite">{revised ? "Siola’s platform is built to connect to contractors’ ERP and project management systems. CEPP runs on Siola. A licensed partner decides which requests to finance and pays suppliers directly." : "Siola builds the platform that connects contractors, suppliers and financing partners. Licensed partners decide which requests to fund and pay suppliers directly."}</p>
        </div>
      </div>
    </section>
  );
}
