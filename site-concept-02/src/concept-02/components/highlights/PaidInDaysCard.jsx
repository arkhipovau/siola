export default function PaidInDaysCard() {
  return (
    <article className="c02-benefits__panel on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-[linear-gradient(135deg,#072f36_0%,#0a5864_55%,#0e7c8a_100%)] p-6 text-paper sm:p-8">
      <div aria-hidden="true" className="absolute -bottom-24 -right-24 size-[360px] rounded-full bg-siola-blue opacity-30 blur-[90px]" />
      <div className="relative">
        <h3 className="type-t3">{"Paid in days"}</h3>
        <p className="mt-3 max-w-[400px] text-[15px] leading-6 text-white/80">{"Funds reach the supplier within days of approval, not months. The contractor’s payment date stays the same."}</p>
        <ul className="mt-8 grid max-w-[420px] gap-3">
          <li className="flex items-center gap-3 rounded-[12px] px-4 py-3 bg-white text-ink">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-sky text-deep-blue">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 14V2.5h7V14M10 6.5h3V14M1.5 14h13M5 5h1M7.5 5h.5M5 7.5h1M7.5 7.5h.5M5 10h1M7.5 10h.5" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-medium">{"Qimma Steel Trading"}</span>
              <span className="block text-[13px] text-fog">{"Paid early"}</span>
            </span>
            <span className="text-[15px] font-medium">
              <span className="figures inline-flex items-baseline whitespace-nowrap">
                <span className="sr-only">{"1,284,000 Saudi riyals"}</span>
                <span aria-hidden="true" className="inline-flex items-baseline">
                  <span className="riyal" />
                  {"1,284,000.00"}
                </span>
              </span>
            </span>
          </li>
          <li className="flex items-center gap-3 rounded-[12px] px-4 py-3 border border-white/20 bg-white/[0.08] text-paper backdrop-blur">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 14V2.5h7V14M10 6.5h3V14M1.5 14h13M5 5h1M7.5 5h.5M5 7.5h1M7.5 7.5h.5M5 10h1M7.5 10h.5" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-medium">{"Bayt Interior Finishes"}</span>
              <span className="block text-[13px] text-white/75">{"Paid early"}</span>
            </span>
            <span className="text-[15px] font-medium">
              <span className="figures inline-flex items-baseline whitespace-nowrap">
                <span className="sr-only">{"412,250 Saudi riyals"}</span>
                <span aria-hidden="true" className="inline-flex items-baseline">
                  <span className="riyal" />
                  {"412,250.00"}
                </span>
              </span>
            </span>
          </li>
          <li className="flex items-center gap-3 rounded-[12px] px-4 py-3 border border-white/20 bg-white/[0.08] text-paper backdrop-blur">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 14V2.5h7V14M10 6.5h3V14M1.5 14h13M5 5h1M7.5 5h.5M5 7.5h1M7.5 7.5h.5M5 10h1M7.5 10h.5" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-medium">{"Qamar Electrical Works"}</span>
              <span className="block text-[13px] text-white/75">{"Requested"}</span>
            </span>
            <span className="text-[15px] font-medium">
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
