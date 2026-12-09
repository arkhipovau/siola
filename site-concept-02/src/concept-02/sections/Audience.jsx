const audiences = [
  {
    href: '/contractors',
    title: 'Main contractors',
    description: 'Keep your payment terms. Suppliers get paid early.',
  },
  {
    href: '/suppliers',
    title: 'Suppliers & subcontractors',
    description: 'Turn an approved invoice into cash in days.',
  },
  {
    href: '/partners',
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
          {audiences.map(({ href, title, description }) => (
            <a className="hero-audience__card" href={href} key={href}>
              <span className="hero-audience__media" aria-hidden="true">
                <span className="hero-audience__art" />
              </span>
              <div className="hero-audience__copy">
                <span className="hero-audience__label">{title}</span>
                <svg className="hero-audience__arrow" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                </svg>
                <span className="hero-audience__desc">{description}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
