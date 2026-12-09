import ActionLink from '../components/ActionLink';
import InvoicePreview from '../components/InvoicePreview';

export default function Product() {
  return (
    <section id="cepp" aria-labelledby="cepp-title" className="bg-white">
      <div className="container-site">
        <div>
          <p className="c01-eyebrow">First solution</p>
          <h2 id="cepp-title" className="type-section">Contractor Early Payment Programme</h2>
          <p className="type-lead text-graphite">Suppliers are paid early on approved invoices by a licensed financing partner. The contractor keeps the same payment terms.</p>
          <div className="action-group">
            <ActionLink href="/contact?type=contractor">Request demo</ActionLink>
            <ActionLink href="#how-title" variant="text" arrow>How it works</ActionLink>
          </div>
        </div>
      </div>
      <div className="container-site">
        <InvoicePreview />
      </div>
    </section>
  );
}
