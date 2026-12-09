import ActionLink from '../components/ActionLink';
import InvoicePreview from '../components/InvoicePreview';

export default function Product() {
  return (
    <section id="cepp" aria-labelledby="cepp-title" className="bg-white">
      <div className="container-site">
        <div className="c01-product-frame">
          <InvoicePreview />
          <details className="c01-product-disclosure">
            <summary>
              <span>Our first product</span>
              <span className="c01-product-disclosure__more">See more</span>
              <span className="c01-product-disclosure__less">See less</span>
              <svg className="c01-product-disclosure__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m4 6 4 4 4-4" />
              </svg>
            </summary>
            <div className="c01-product-summary">
              <div>
                <h2 id="cepp-title" className="type-card">Contractor Early Payment Programme</h2>
                <p className="type-body text-graphite">Suppliers are paid early on approved invoices by a licensed financing partner. The contractor keeps the same payment terms.</p>
              </div>
              <div className="action-group">
                <ActionLink href="/contact?type=contractor">Request demo</ActionLink>
                <ActionLink href="#how-title" variant="text">How it works</ActionLink>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
