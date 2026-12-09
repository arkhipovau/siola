const audiences = [
  {
    href: '/contractors',
    image: 'contractors-crane.webp',
    title: 'Main contractors',
    description: 'Keep your payment terms. Suppliers get paid early.',
  },
  {
    href: '/suppliers',
    image: 'suppliers-truck.webp',
    title: 'Suppliers & subcontractors',
    description: 'Turn an approved invoice into cash in days.',
  },
  {
    href: '/partners',
    image: 'kafd-riyadh.webp',
    title: 'Financing partners',
    description: 'Bridging finance backed by approved invoices.',
  },
];

export default function Audience() {
  return (
    <section aria-labelledby="audience-title" className="c02-audience">
      <div className="container-site">
        <div className="c02-section-intro">
          <h2 id="audience-title" className="type-section">Built for every side of the transaction.</h2>
        </div>
        <div className="hero-audience">
          {audiences.map(({ href, image, title, description }) => (
            <a className="hero-audience__card" href={href} key={href}>
              <span className="hero-audience__media">
                <span className="hero-audience__art">
                  <img src={`/concept-02/assets/${image}`} alt="" />
                </span>
              </span>
              <div className="hero-audience__copy">
                <span className="hero-audience__label">{title}</span>
                <span className="hero-audience__desc">{description}</span>
              </div>
              <span className="arrow" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
