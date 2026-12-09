export default function VerificationCard() {
  return (
    <article className="c02-benefits__panel on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-night p-6 text-paper sm:p-8">
      <h3 className="type-t3">{"Verified before anyone signs"}</h3>
      <p className="mt-3 max-w-[380px] text-[15px] leading-6 text-white/75">{"Every company is checked and every signatory confirmed before an invoice reaches a partner."}</p>
      <div className="relative mx-auto mt-8 w-[210px] text-white/85 sm:mt-6 sm:w-[250px]">
        <svg viewBox="0 0 244 244" className="w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
            <rect x="8.83" y="8.83" width="226.33" height="226.33" rx="19.5" />
            <rect x="28.35" y="28.35" width="187.29" height="187.29" rx="13" />
            <rect x="3.14" y="57.63" width="9.99" height="24.63" rx="3.25" />
            <rect x="3.14" y="163.37" width="9.99" height="24.63" rx="3.25" />
            <circle cx="45.54" cy="45.54" r="2.55" />
            <circle cx="198.45" cy="45.54" r="2.55" />
            <circle cx="45.54" cy="198.45" r="2.55" />
            <circle cx="198.45" cy="198.45" r="2.55" />
          </g>
          <g className="dial-turn" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
            <circle cx="122" cy="122" r="60.3" />
            <circle cx="122" cy="122" r="38.34" />
            <path d="M161.04 122H183M61 122H82.96M122 161.04V183M122 61V82.96" />
            <path d="M149.61 149.61L165.14 165.14M94.4 149.61L78.87 165.14M94.4 94.4L78.87 78.87M149.61 94.4L165.14 78.87" />
          </g>
          <circle cx="122" cy="122" r="11.39" fill="#19C9E0" />
        </svg>
        <span className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 text-[13px] font-medium text-paper backdrop-blur sm:text-[14px] -right-6 top-2 sm:-right-24 sm:top-6">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Company verified"}
        </span>
        <span className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 text-[13px] font-medium text-paper backdrop-blur sm:text-[14px] -left-6 top-[92px] sm:-left-28 sm:top-[110px]">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Signatory confirmed"}
        </span>
        <span className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 text-[13px] font-medium text-paper backdrop-blur sm:text-[14px] -right-6 bottom-1 sm:-right-20 sm:bottom-3">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Invoice approved"}
        </span>
      </div>
    </article>
  );
}
