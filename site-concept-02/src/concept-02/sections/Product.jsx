export default function Product() {
  return (
    <section aria-labelledby="cepp-title" className="c02-product">
      <div className="c02-editorial-band c02-product-summary">
        <div>
          <p className="c02-section-label">First solution</p>
          <h2 id="cepp-title" className="type-section">Contractor Early Payment Programme</h2>
        </div>
        <div>
          <p className="type-lead">Suppliers are paid early on approved invoices by a licensed financing partner. The contractor keeps the same payment terms.</p>
          <div className="c02-product-actions">
            <a className="btn bg-ink text-paper" href="/contact?type=contractor">
              <span>Request demo</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                <path d="M2.5 8h10.5M9 4l4 4-4 4" />
              </svg>
            </a>
            <a href="#how-title">How it works</a>
          </div>
        </div>
      </div>
    </section>
  );
}
