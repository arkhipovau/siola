import { RecordCard } from '../InvoiceStory';
export default function PaidInDaysCard() {
  return (
    <article className="c02-benefits__panel on-dark relative min-h-[440px] overflow-clip rounded-[20px] p-6 text-paper sm:p-8">
      <div className="relative">
        <h3 className="type-t3">{"Paid in days"}</h3>
        <p className="mt-3 max-w-[400px] text-[15px] leading-6 text-white/80">{"Funds reach the supplier within days of approval, not months. The contractor’s payment date stays the same."}</p>
        <RecordCard view="payment" />
      </div>
    </article>
  );
}
