export default function PaymentComparison({ revised }) {
  return (
    <section aria-labelledby="compare-title" className="py-20 sm:py-24 lg:py-[120px] bg-white">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p className="c01-eyebrow">{"Payment timeline"}</p>
          <h2 id="compare-title" className="type-section lg:col-span-8">
            <span className="line-mask" data-reveal="line">
              <span className="block">{"Without CEPP"}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{"vs. with CEPP."}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{revised ? "Same invoice, same contractor, same terms. The supplier can choose early payment." : "Same invoice, same contractor, same terms. The only difference is when the supplier or subcontractor gets paid."}</p>
        </div>
        <div data-reveal="true" className="mt-14 rounded-[20px] p-5 sm:p-10 lg:mt-16 lg:p-12 bg-paper">
          <figure>
            <div className="grid grid-cols-[1fr] gap-y-6 sm:grid-cols-[170px_1fr] sm:gap-x-6">
              <div className="hidden sm:block" />
              <div className="relative h-5 text-[12px] text-fog type-body" aria-hidden="true">
                <span className="absolute left-0">{"Approved"}</span>
                <span className="absolute left-1/3 -translate-x-1/2">{"Day 30"}</span>
                <span className="absolute left-2/3 -translate-x-1/2">{"Day 60"}</span>
                <span className="absolute right-0">{"Due date"}</span>
              </div>
              <p className="text-graphite sm:self-center type-body">{"Waiting to be paid"}</p>
              <div className="relative h-14 sm:-mt-0">
                <div className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 overflow-hidden rounded-full bg-mist">
                  <div className="wait-line absolute inset-0 rounded-full bg-[#c9c9c3]" />
                </div>
                <span className="absolute left-0 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-ink bg-white" />
                <span className="absolute right-0 top-1/2 size-3 -translate-y-1/2 translate-x-1/2 rounded-full bg-ink" />
                <span className="absolute right-0 top-[calc(50%+12px)] text-[12px] font-medium type-body">{"Supplier paid on the due date"}</span>
              </div>
              <p className="font-medium sm:self-center type-body">{"With CEPP"}</p>
              <div className="relative h-16">
                <span className="absolute left-[4%] top-[-6px] text-[12px] font-medium type-body">{"Paid early"}</span>
                <span className="absolute left-0 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-ink bg-white" />
                <span className="absolute left-[1%] top-1/2 h-[2px] w-[2.5%] -translate-y-1/2 bg-deep-blue" />
                <span className="early-dot absolute left-[3.5%] top-1/2 size-3.5 -translate-y-1/2 rounded-full bg-siola-blue" />
                <div className="absolute left-[6%] right-[1.5%] top-1/2 h-9 -translate-y-1/2">
                  <div className="cepp-bar grid h-full place-items-center rounded-full bg-sky px-3 text-center text-[12px] font-medium text-deep-blue type-body">{"Cash in hand for the rest of the term"}</div>
                </div>
                <span className="absolute right-0 top-1/2 size-3 -translate-y-1/2 translate-x-1/2 rounded-full bg-ink" />
                <span className="absolute right-0 top-[calc(50%+22px)] text-[12px] text-graphite type-body">{"Contractor pays on the due date, as usual"}</span>
              </div>
            </div>
            <figcaption className="mt-12 text-fog type-caption">{"Illustrative example on 90-day payment terms. Actual timing and terms are set by the licensed partner."}</figcaption>
          </figure>
          <table className="mt-8 w-full text-left type-body">
            <caption className="sr-only">{"Waiting to be paid compared with CEPP"}</caption>
            <thead className="sr-only sm:not-sr-only">
              <tr className="text-fog type-caption">
                <th scope="col" className="py-4 font-normal">{" "}</th>
                <th scope="col" className="py-4 font-normal">{"Waiting to be paid"}</th>
                <th scope="col" className="py-4 font-normal">{"With CEPP"}</th>
              </tr>
            </thead>
            <tbody>
              <tr data-reveal="true" style={{"--i":"0"}} className="grid grid-cols-2 gap-x-4 rounded-[12px] px-3 py-4 sm:table-row sm:py-0 odd:bg-white">
                <th scope="row" className="col-span-2 pb-2 font-normal text-ink sm:w-[36%] sm:rounded-l-[12px] sm:px-4 sm:py-5 sm:pb-5">{revised ? "Supplier is paid" : "Supplier or subcontractor is paid"}</th>
                <td className="text-fog sm:w-[32%] sm:py-5">
                  <span className="block text-[12px] sm:hidden">{"Waiting"}</span>
                  {"On the due date"}
                </td>
                <td className="font-medium text-ink sm:rounded-r-[12px] sm:py-5">
                  <span className="block text-[12px] font-normal text-fog sm:hidden">{"With CEPP"}</span>
                  {revised ? "On the agreed early payment date" : "Within days of approval"}
                </td>
              </tr>
              <tr data-reveal="true" style={{"--i":"1"}} className="grid grid-cols-2 gap-x-4 rounded-[12px] px-3 py-4 sm:table-row sm:py-0 odd:bg-white">
                <th scope="row" className="col-span-2 pb-2 font-normal text-ink sm:w-[36%] sm:rounded-l-[12px] sm:px-4 sm:py-5 sm:pb-5">{"Contractor’s payment terms"}</th>
                <td className="text-fog sm:w-[32%] sm:py-5">
                  <span className="block text-[12px] sm:hidden">{"Waiting"}</span>
                  {"Unchanged"}
                </td>
                <td className="font-medium text-ink sm:rounded-r-[12px] sm:py-5">
                  <span className="block text-[12px] font-normal text-fog sm:hidden">{"With CEPP"}</span>
                  {"Unchanged"}
                </td>
              </tr>
              <tr data-reveal="true" style={{"--i":"2"}} className="grid grid-cols-2 gap-x-4 rounded-[12px] px-3 py-4 sm:table-row sm:py-0 odd:bg-white">
                <th scope="row" className="col-span-2 pb-2 font-normal text-ink sm:w-[36%] sm:rounded-l-[12px] sm:px-4 sm:py-5 sm:pb-5">{"Terms for the supplier"}</th>
                <td className="text-fog sm:w-[32%] sm:py-5">
                  <span className="block text-[12px] sm:hidden">{"Waiting"}</span>
                  {"No early option"}
                </td>
                <td className="font-medium text-ink sm:rounded-r-[12px] sm:py-5">
                  <span className="block text-[12px] font-normal text-fog sm:hidden">{"With CEPP"}</span>
                  {"Shown in full before accepting"}
                </td>
              </tr>
              <tr data-reveal="true" style={{"--i":"3"}} className="grid grid-cols-2 gap-x-4 rounded-[12px] px-3 py-4 sm:table-row sm:py-0 odd:bg-white">
                <th scope="row" className="col-span-2 pb-2 font-normal text-ink sm:w-[36%] sm:rounded-l-[12px] sm:px-4 sm:py-5 sm:pb-5">{"Record of every step"}</th>
                <td className="text-fog sm:w-[32%] sm:py-5">
                  <span className="block text-[12px] sm:hidden">{"Waiting"}</span>
                  {"Emails and paper"}
                </td>
                <td className="font-medium text-ink sm:rounded-r-[12px] sm:py-5">
                  <span className="block text-[12px] font-normal text-fog sm:hidden">{"With CEPP"}</span>
                  {"One shared record"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
