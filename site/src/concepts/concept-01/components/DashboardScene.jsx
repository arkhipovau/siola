import { InvoiceCard } from './InvoiceStage';
import { invoicePreviews } from '../demoInvoice';

const screens = {
  buyer: ['cepp-buyer-home.svg', 'Illustrative buyer dashboard showing invoices to approve, payments due and programme limits'],
  supplier: ['cepp-supplier-home.svg', 'Illustrative supplier dashboard showing the available early payment, remaining balance, eligible invoices and expected receipts'],
};

export default function DashboardScene({ view = 'buyer' }) {
  const [file, alt] = screens[view];
  return (
    <div className="home-dashboard-scene">
      <div className="home-dashboard-scene__focus home-dashboard-scene__compact">
        <InvoiceCard {...(view === 'buyer' ? invoicePreviews.buyerPayments : invoicePreviews.supplierAudience)} />
      </div>
      {view === 'supplier' && (
        <div className="home-dashboard-scene__focus cepp-hero__invoice">
          <InvoiceCard {...invoicePreviews.eligible} title={invoicePreviews.eligible.id} />
        </div>
      )}
      <img src={`/concept-01/assets/${file}`} width="1620" height="912" fetchPriority="high" alt={alt} />
    </div>
  );
}
