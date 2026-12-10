import { RecordCard } from '../InvoiceStory';
export default function ClearTermsCard() {
  return (
    <article className="c02-benefits__panel relative min-h-[440px] overflow-clip rounded-[20px] bg-sky p-6 sm:p-8">
      <h3 className="type-t3">{"Payment breakdown"}</h3>
      <p className="mt-3 max-w-[380px] text-[15px] leading-6 text-graphite">{"The contractor sees how much is due, who to pay and when."}</p>
      <RecordCard view="terms" />
    </article>
  );
}
