import ActionLink from '../components/ActionLink';
import InvoicePreview from '../components/InvoicePreview';

export default function Product() {
  return (
    <section id="cepp" aria-labelledby="cepp-title" className="bg-white">
      <div className="container-site">
        <div className="c01-product-frame">
          <InvoicePreview />
          <div className="c01-product-summary">
            <div>
              <p className="c01-eyebrow">First solution</p>
              <h2 id="cepp-title" className="type-card">Contractor Early Payment Programme</h2>
              <p className="type-body text-graphite">Suppliers are paid early on approved invoices by a licensed financing partner. The contractor keeps the same payment terms.</p>
            </div>
            <div className="action-group">
              <ActionLink href="/contact?type=contractor">Request demo</ActionLink>
              <ActionLink href="#how-title" variant="text">How it works</ActionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
