export default function Highlights() {
  return (
    <section aria-labelledby="bento-title" className="py-20 sm:py-24 lg:py-[120px] bg-white">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p className="c01-eyebrow">{"Early Payment"}</p>
          <h2 id="bento-title" className="type-section c01-benefit-title lg:col-span-8" data-reveal="true">
            <span>Suppliers get paid</span>{' '}
            <span className="sr-only">sooner.</span>
            <span className="c01-benefit-pill" aria-hidden="true">
              <span>sooner.</span>
              <span>in days.</span>
              <span>ahead of time.</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{"Every invoice: approved, verified, recorded. Licensed partners provide the financing."}</p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          <PaidInDaysCard />
          <VerificationCard />
          <ContractorTermsCard />
          <OfferTermsCard />
        </div>
      </div>
    </section>
  );
}

function PaidInDaysCard() {
  return (
    <article data-reveal="true" className="on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-[linear-gradient(135deg,#072f36_0%,#0a5864_55%,#0e7c8a_100%)] p-6 text-paper sm:p-8">
      <div aria-hidden="true" className="absolute -bottom-24 -right-24 size-[360px] rounded-full bg-siola-blue opacity-30 blur-[90px]" />
      <div className="relative">
        <h3 className="type-t3">{"Paid in days"}</h3>
        <p className="mt-3 max-w-[400px] leading-6 text-white/80 type-body">{"Funds reach the supplier within days of approval, not months. The contractor’s payment date stays the same."}</p>
        <ul className="mt-8 grid max-w-[420px] gap-3">
          <li data-reveal="true" style={{"--i":"2"}} className="flex items-center gap-3 rounded-[12px] px-4 py-3 bg-white text-ink">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-sky text-deep-blue">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 14V2.5h7V14M10 6.5h3V14M1.5 14h13M5 5h1M7.5 5h.5M5 7.5h1M7.5 7.5h.5M5 10h1M7.5 10h.5" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium type-body">{"Qimma Steel Trading"}</span>
              <span className="block text-fog type-caption">{"Paid early"}</span>
            </span>
            <span className="font-medium type-body">
              <span className="figures inline-flex items-baseline whitespace-nowrap">
                <span className="sr-only">{"1,284,000 Saudi riyals"}</span>
                <span aria-hidden="true" className="inline-flex items-baseline">
                  <span className="riyal" />
                  {"1,284,000.00"}
                </span>
              </span>
            </span>
          </li>
          <li data-reveal="true" style={{"--i":"3"}} className="flex items-center gap-3 rounded-[12px] px-4 py-3 border border-white/20 bg-white/[0.08] text-paper backdrop-blur">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 14V2.5h7V14M10 6.5h3V14M1.5 14h13M5 5h1M7.5 5h.5M5 7.5h1M7.5 7.5h.5M5 10h1M7.5 10h.5" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium type-body">{"Bayt Interior Finishes"}</span>
              <span className="block text-white/75 type-caption">{"Paid early"}</span>
            </span>
            <span className="font-medium type-body">
              <span className="figures inline-flex items-baseline whitespace-nowrap">
                <span className="sr-only">{"412,250 Saudi riyals"}</span>
                <span aria-hidden="true" className="inline-flex items-baseline">
                  <span className="riyal" />
                  {"412,250.00"}
                </span>
              </span>
            </span>
          </li>
          <li data-reveal="true" style={{"--i":"4"}} className="flex items-center gap-3 rounded-[12px] px-4 py-3 border border-white/20 bg-white/[0.08] text-paper backdrop-blur">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 14V2.5h7V14M10 6.5h3V14M1.5 14h13M5 5h1M7.5 5h.5M5 7.5h1M7.5 7.5h.5M5 10h1M7.5 10h.5" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium type-body">{"Qamar Electrical Works"}</span>
              <span className="block text-white/75 type-caption">{"Requested"}</span>
            </span>
            <span className="font-medium type-body">
              <span className="figures inline-flex items-baseline whitespace-nowrap">
                <span className="sr-only">{"236,500 Saudi riyals"}</span>
                <span aria-hidden="true" className="inline-flex items-baseline">
                  <span className="riyal" />
                  {"236,500.00"}
                </span>
              </span>
            </span>
          </li>
        </ul>
      </div>
    </article>
  );
}

function VerificationCard() {
  return (
    <article data-reveal="true" style={{"--i":"1"}} className="on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-night p-6 text-paper sm:p-8">
      <h3 className="type-t3">{"Verified before anyone signs"}</h3>
      <p className="mt-3 max-w-[380px] leading-6 text-white/75 type-body">{"Every company is checked and every signatory confirmed before an invoice reaches a partner."}</p>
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
        <span data-reveal="scale" style={{"--i":"4"}} className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 font-medium text-paper backdrop-blur -right-6 top-2 sm:-right-24 sm:top-6 type-caption">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Company verified"}
        </span>
        <span data-reveal="scale" style={{"--i":"5"}} className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 font-medium text-paper backdrop-blur -left-6 top-[92px] sm:-left-28 sm:top-[110px] type-caption">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Signatory confirmed"}
        </span>
        <span data-reveal="scale" style={{"--i":"6"}} className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 font-medium text-paper backdrop-blur -right-6 bottom-1 sm:-right-20 sm:bottom-3 type-caption">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Invoice approved"}
        </span>
      </div>
    </article>
  );
}

function ContractorTermsCard() {
  return (
    <article data-reveal="true" className="on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-sea p-6 text-paper sm:p-8">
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
      <div data-reveal="true" style={{"--i":"2"}} className="relative mt-24 inline-flex items-center gap-4 rounded-[14px] border border-white/15 bg-white/[0.08] p-4 pr-8 backdrop-blur-md sm:mt-36">
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-[10px] bg-white text-ink">
          <svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="8" cy="8" r="6.3" />
            <path d="M5.3 8.2 7.1 10 10.8 6.2" />
          </svg>
        </span>
        <span>
          <span className="block text-white/75 type-caption">{"Approval confirmed"}</span>
          <span className="block font-title tracking-[-0.02em] type-ui-title">{"Completed"}</span>
        </span>
      </div>
      <div className="relative mt-10 sm:absolute sm:inset-x-8 sm:bottom-8 sm:mt-0">
        <h3 className="type-t3">{"One approval from the contractor"}</h3>
        <p className="mt-3 max-w-[440px] leading-6 text-white/80 type-body">{"One digital approval per invoice. No duplicate paperwork, no manual hand-offs between parties."}</p>
      </div>
    </article>
  );
}

function OfferTermsCard() {
  return (
    <article data-reveal="true" style={{"--i":"1"}} className="relative min-h-[440px] overflow-clip rounded-[20px] bg-sky p-6 sm:p-8">
      <h3 className="type-t3">{"Clear terms before you accept"}</h3>
      <p className="mt-3 max-w-[380px] leading-6 text-graphite type-body">{"Suppliers see the partner’s offer in full. Nothing moves until they accept."}</p>
      <div data-reveal="scale" style={{"--i":"3"}} className="mx-auto mt-10 max-w-[420px] rounded-[16px] bg-white p-6 shadow-[0_30px_60px_-30px_rgb(10_107_120/0.45)]">
        <p className="text-fog type-body">{"Invoice approved"}</p>
        <p className="mt-2 font-title text-[clamp(36px,4vw,48px)] font-medium leading-none tracking-[-0.03em]">
          <span className="figures inline-flex items-baseline whitespace-nowrap">
            <span className="sr-only">{"1,284,000 Saudi riyals"}</span>
            <span aria-hidden="true" className="inline-flex items-baseline">
              <span className="riyal" />
              {"1,284,000"}
            </span>
          </span>
        </p>
        <dl className="mt-6 grid gap-3 type-body">
          <div className="flex justify-between">
            <dt className="text-graphite">{"Approved by Wadi Build"}</dt>
            <dd className="font-medium">{"Today"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-graphite">{"Offer from licensed partner"}</dt>
            <dd className="font-medium text-green">{"Ready"}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
