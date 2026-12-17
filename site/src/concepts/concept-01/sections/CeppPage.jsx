import ActionLink from '../components/ActionLink';
import DashboardScene from '../components/DashboardScene';
import Faq from './Faq';
import InvoiceJourney from './InvoiceJourney';
import PaymentComparison from './PaymentComparison';
import ProgrammeAudience from './ProgrammeAudience';
import ProgrammeSafeguards from './ProgrammeSafeguards';

export default function CeppPage() {
  return (
    <>
      <section aria-labelledby="cepp-heading" className="c01-inner-hero bg-white">
        <div className="container-site cepp-hero">
          <p className="c01-eyebrow">Contractor Early Payment Programme</p>
          <h1 id="cepp-heading" className="type-hero">Approved invoices, paid early.</h1>
          <p className="type-lead text-graphite">Suppliers can request early payment on eligible invoices while contractors pay on the agreed due date.</p>
          <div className="action-group">
            <ActionLink href="/contact?topic=demo">Request a demo</ActionLink>
            <ActionLink href="#how-title" variant="text">See how it works</ActionLink>
          </div>
          <div className="cepp-hero__visual">
            <DashboardScene view="supplier" />
          </div>
        </div>
      </section>

      <InvoiceJourney single detailed />

      <ProgrammeAudience />
      <PaymentComparison revised multiPage />
      <ProgrammeSafeguards product="cepp" />
      <Faq revised multiPage programme />
    </>
  );
}
