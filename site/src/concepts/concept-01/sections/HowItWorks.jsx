export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="c01-pattern py-20 sm:py-24 lg:py-[120px] bg-paper">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p className="c01-eyebrow">{"How it works"}</p>
          <h2 id="how-title" className="type-section lg:col-span-8">
            <span className="line-mask" data-reveal="line">
              <span className="block">{"Who does what"}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{"at each step."}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{"Three steps on one shared record. The contractor approves, the supplier requests, and a licensed partner pays early."}</p>
        </div>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6 lg:mt-16">
          <li data-reveal="true" style={{"--i":"0"}}>
            <p className="type-body">
              <span className="text-fog">{"01"}</span>
              <span className="ml-3 font-medium">{"Contractor"}</span>
            </p>
            <div className="mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
              <div className="w-full max-w-[320px] rounded-[14px] border border-line bg-white p-5 shadow-[0_16px_40px_-24px_rgb(13_13_12/0.3)] sm:p-6">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-line bg-mist font-medium type-caption">{"QS"}</span>
                  <span>
                    <span className="block font-medium type-body">{"Qimma Steel Trading"}</span>
                    <span className="block text-fog type-caption">{"INV-0431 · Narjis Towers"}</span>
                  </span>
                </div>
                <p className="mt-4 font-title font-medium tracking-[-0.02em] type-ui-title">
                  <span className="figures inline-flex items-baseline whitespace-nowrap">
                    <span className="sr-only">{"1,284,000 Saudi riyals"}</span>
                    <span aria-hidden="true" className="inline-flex items-baseline">
                      <span className="riyal" />
                      {"1,284,000.00"}
                    </span>
                  </span>
                </p>
                <div className="mt-4 grid gap-2.5 rounded-[10px] bg-mist px-3.5 py-3">
                  <div className="flex justify-between gap-3 type-body">
                    <span className="text-graphite">{"Due date"}</span>
                    <span className="text-right font-medium text-ink">{"13 Feb 2027"}</span>
                  </div>
                  <div className="flex justify-between gap-3 type-body">
                    <span className="text-graphite">{"Delivery"}</span>
                    <span className="text-right font-medium text-ink">{"Confirmed on site"}</span>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-[auto_1fr] gap-2" aria-hidden="true">
                  <span className="grid h-10 place-items-center rounded-full border border-line px-5 type-body">{"Query"}</span>
                  <span className="grid h-10 place-items-center rounded-full bg-ink font-medium text-paper type-body">{"Approve"}</span>
                </div>
              </div>
            </div>
            <h3 className="type-t3 mt-8">{"The contractor approves"}</h3>
            <p className="mt-3 leading-6 text-graphite type-body">{"Approved invoices from enrolled suppliers land on one record. One approval, confirmed with Nafath."}</p>
          </li>
          <li data-reveal="true" style={{"--i":"1"}}>
            <p className="type-body">
              <span className="text-fog">{"02"}</span>
              <span className="ml-3 font-medium">{"Supplier or subcontractor"}</span>
            </p>
            <div className="mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
              <div className="w-full max-w-[320px] rounded-[14px] border border-line bg-white p-5 shadow-[0_16px_40px_-24px_rgb(13_13_12/0.3)] sm:p-6">
                <p className="font-medium type-body">{"Early payment offer"}</p>
                <p className="mt-1 text-fog type-caption">{"From a licensed financing partner"}</p>
                <div className="mt-4 grid gap-2.5 rounded-[10px] bg-mist px-3.5 py-3">
                  <div className="flex justify-between gap-3 type-body">
                    <span className="text-graphite">{"Invoice"}</span>
                    <span className="text-right text-ink">{"INV-0431"}</span>
                  </div>
                  <div className="flex justify-between gap-3 type-body">
                    <span className="text-graphite">{"Approved by"}</span>
                    <span className="text-right text-ink">{"Wadi Build"}</span>
                  </div>
                  <div className="flex justify-between gap-3 type-body">
                    <span className="text-graphite">{"Paid within"}</span>
                    <span className="text-right text-ink">{"2 working days"}</span>
                  </div>
                  <div className="flex justify-between gap-3 type-body">
                    <span className="text-graphite">{"Full terms"}</span>
                    <span className="text-right text-ink">
                      <span className="font-medium text-deep-blue">{"View"}</span>
                    </span>
                  </div>
                </div>
                <span aria-hidden="true" className="mt-5 flex h-10 items-center justify-center gap-2 rounded-full bg-ink font-medium text-paper type-body">
                  {"Accept offer "}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                  </svg>
                </span>
              </div>
            </div>
            <h3 className="type-t3 mt-8">{"The supplier requests early payment"}</h3>
            <p className="mt-3 leading-6 text-graphite type-body">{"The supplier sees the partner’s terms in full and accepts only if it suits them."}</p>
          </li>
          <li data-reveal="true" style={{"--i":"2"}}>
            <p className="type-body">
              <span className="text-fog">{"03"}</span>
              <span className="ml-3 font-medium">{"Licensed partner"}</span>
            </p>
            <div className="mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
              <div className="w-full max-w-[320px] rounded-[14px] border border-line bg-white p-5 shadow-[0_16px_40px_-24px_rgb(13_13_12/0.3)] sm:p-6">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-siola-blue text-ink">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="check-draw">
                    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                  </svg>
                </span>
                <p className="mt-4 font-title font-medium tracking-[-0.02em] type-ui-title">{"Paid early"}</p>
                <p className="mt-1 text-fog type-caption">{"To the supplier’s own account"}</p>
                <div className="mt-4 grid gap-2.5 rounded-[10px] bg-mist px-3.5 py-3">
                  <div className="flex justify-between gap-3 type-body">
                    <span className="text-graphite">{"Paid"}</span>
                    <span className="text-right font-medium text-ink">{"Mon · 09:16"}</span>
                  </div>
                  <div className="flex justify-between gap-3 type-body">
                    <span className="text-graphite">{"By"}</span>
                    <span className="text-right font-medium text-ink">{"Licensed partner"}</span>
                  </div>
                </div>
                <p className="mt-4 text-green type-caption">{"Contractor pays 13 Feb 2027, as agreed"}</p>
              </div>
            </div>
            <h3 className="type-t3 mt-8">{"A licensed partner pays early"}</h3>
            <p className="mt-3 leading-6 text-graphite type-body">{"The partner pays the supplier in days. The contractor still pays on its usual terms."}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
