export default function VerificationCard() {
  return (
    <article className="c02-benefits__panel on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-night p-6 text-paper sm:p-8">
      <h3 className="type-t3">{"Verified before anyone signs"}</h3>
      <p className="mt-3 max-w-[380px] text-[15px] leading-6 text-white/75">{"Every company is checked and every signatory confirmed before an invoice reaches a partner."}</p>
      <ol className="c02-check-sequence">
        {["Company verified", "Signatory confirmed", "Invoice approved"].map(label => (
          <li key={label}>
            <svg aria-hidden="true" viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M2 14 20 3l18 11-18 11Z" />
              <path d="m15 14 3 3 7-6" />
            </svg>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
