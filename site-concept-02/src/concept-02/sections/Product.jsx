import DashboardReveal from './DashboardReveal';

export default function Product() {
  return (
    <section aria-labelledby="cepp-title" className="c02-product">
      <DashboardReveal />
      <div className="c02-editorial-band c02-product-summary">
        <div>
          <p className="c02-section-label">First solution</p>
          <h2 id="cepp-title" className="type-section">Contractor Early Payment Programme</h2>
        </div>
        <div>
          <p className="type-lead">Suppliers are paid early on approved invoices by a licensed financing partner. The contractor keeps the same payment terms.</p>
          <div className="c02-product-actions">
            <a className="btn button-03 bg-ink text-paper" href="/contact?type=contractor" data-btn-03>
              <span className="c02-scramble-label"><span className="c02-scramble-text">Request demo</span></span>
            </a>
            <a href="#how-title">How it works</a>
          </div>
        </div>
      </div>
    </section>
  );
}
