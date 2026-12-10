import { RecordCard } from '../InvoiceStory';
export default function ContractorApprovalCard() {
  return (
    <article className="c02-benefits__panel c02-approval-panel on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-sea p-6 text-paper sm:p-8">
      <RecordCard view="approval" />
      <div>
        <h3 className="type-t3">{"One approval from the contractor"}</h3>
        <p className="mt-3 max-w-[440px] text-[15px] leading-6 text-white/80">{"Wadi Build signs the invoice list once. The supplier can then request early payment."}</p>
      </div>
    </article>
  );
}
