export default function Product({ showFacts = false }) {
  return (
    <section id="cepp" aria-labelledby="cepp-title" className="c02-product">
      <div className="c02-editorial-band c02-product-summary">
        <div>
          <p className="c02-section-label">First solution</p>
          <h2 id="cepp-title" className="type-section">Contractor Early Payment Programme</h2>
        </div>
        <div>
          <p className="type-lead">{showFacts ? "A licensed financing partner funds early payment on approved construction invoices." : "Suppliers are paid early on approved invoices by a licensed financing partner. The contractor keeps the same payment terms."}</p>
          {showFacts && (
            <dl className="c02-solution-facts">
              <div><dt>Supplier payment</dt><dd>Within days of approval</dd></div>
              <div><dt>Contractor payment</dt><dd>On the agreed due date</dd></div>
            </dl>
          )}
          <div className="c02-product-actions">
            <a className="btn bg-ink text-paper" href="mailto:hello@siola.co?subject=CEPP%20demo%20request">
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
