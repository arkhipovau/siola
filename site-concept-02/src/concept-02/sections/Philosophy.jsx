const roles = ['Main contractors', 'Suppliers & subcontractors', 'Financing partners'];

export default function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title">
      <div className="container-site">
        <div className="c02-philosophy" data-reveal="true">
          <div>
            <p className="c02-section-label">Our philosophy</p>
            <h2 id="philosophy-title" className="type-section">One shared record for Saudi construction.</h2>
            <p className="type-lead">Siola is building the shared record for Saudi construction — bringing contractors, suppliers and financing partners onto one platform. The first product lets them follow an invoice from approval to early payment on that record.</p>
          </div>
          <div className="c02-philosophy__diagram" aria-hidden="true">
            <p className="c02-philosophy__record"><bdi>INV-0431</bdi></p>
            <ul>
              {roles.map(role => <li key={role}>{role}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
