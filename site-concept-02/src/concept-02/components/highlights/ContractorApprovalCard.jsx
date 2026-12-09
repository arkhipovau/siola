export default function ContractorApprovalCard() {
  return (
    <article className="c02-benefits__panel on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-sea p-6 text-paper sm:p-8">
      <div aria-hidden="true" className="absolute right-4 top-6 h-[56%] text-white/80 [--illo-fill:#072f36] sm:right-8">
        <svg viewBox="0 0 300.667 244.292" className="h-full w-auto" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
            <path d="M9.396 234.896H291.271" />
            <path d="M37.583 103.354H140.937V234.896H37.583Z" fill="var(--illo-fill, #F2F2EF)" />
            <path d="M37.583 122.146H140.937M37.583 140.938H140.937M37.583 159.729H140.937M37.583 178.521H140.937M37.583 197.312H140.937M37.583 216.104H140.937" />
            <path d="M72.066 103.354V234.896M106.455 103.354V234.896" />
            <path d="M37.583 103.354V86.442M72.066 103.354V86.442M106.455 103.354V86.442M140.938 103.354V86.442" />
            <path d="M206.708 234.896V37.583M225.5 234.896V37.583" />
            <path d="M206.708 234.896L225.5 219.862L206.708 204.829L225.5 189.796L206.708 174.762L225.5 159.729L206.708 144.696L225.5 129.662L206.708 114.629L225.5 99.596L206.708 84.563L225.5 69.529L206.708 54.496L225.5 39.463L206.708 24.429" />
            <path d="M140.938 37.583H293.15M140.938 48.858H293.15" />
            <path d="M140.938 48.858L154.092 37.583L167.246 48.858L180.4 37.583L193.554 48.858L206.708 37.583L219.862 48.858L233.017 37.583L246.171 48.858L259.325 37.583L272.479 48.858L285.633 37.583L298.787 48.858" />
            <path d="M174.762 48.858H142.817V62.013H174.762Z" fill="currentColor" />
            <path d="M202.95 48.858H229.258V65.771H202.95Z" />
            <path d="M216.104 37.583V13.154M150.333 37.583L216.104 13.154L287.512 37.583" />
            <path d="M159.729 216.104H197.312V234.896H159.729Z" fill="var(--illo-fill, #F2F2EF)" />
            <path d="M164.427 216.104V206.708H192.615V216.104" />
          </g>
          <g className="hook-swing">
            <path d="M272.479 48.858V140.937" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <path d="M279.056 140.938H265.902V154.092H279.056Z" fill="#19C9E0" />
          </g>
        </svg>
      </div>
      <div className="relative mt-24 inline-flex items-center gap-4 rounded-[14px] border border-white/15 bg-white/[0.08] p-4 pr-8 backdrop-blur-md sm:mt-36">
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-[10px] bg-white text-ink">
          <svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="8" cy="8" r="6.3" />
            <path d="M5.3 8.2 7.1 10 10.8 6.2" />
          </svg>
        </span>
        <span>
          <span className="block text-[13px] text-white/75">{"Approval confirmed"}</span>
          <span className="block font-title text-[24px] tracking-[-0.02em]">{"Completed"}</span>
        </span>
      </div>
      <div className="relative mt-10 sm:absolute sm:inset-x-8 sm:bottom-8 sm:mt-0">
        <h3 className="type-t3">{"One approval from the contractor"}</h3>
        <p className="mt-3 max-w-[440px] text-[15px] leading-6 text-white/80">{"One digital approval per invoice. No duplicate paperwork, no manual hand-offs between parties."}</p>
      </div>
    </article>
  );
}
