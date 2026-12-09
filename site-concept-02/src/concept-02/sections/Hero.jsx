import DashboardReveal from './DashboardReveal';

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative -mt-[76px] bg-white pb-16 pt-[116px] sm:pt-[132px] lg:-mt-[88px] lg:pb-24 lg:pt-[152px]">
      <div className="container-site text-center">
        <h1 id="hero-title" className="type-hero mx-auto max-w-[900px]">
          <span className="line-mask">
            <span className="line-rise" style={{"--i":"0"}}>{"We build software"}</span>
          </span>
          {" "}
          <span className="line-mask">
            <span className="line-rise text-teal" style={{"--i":"1"}}>{"for construction."}</span>
          </span>
        </h1>
        <div className="load-in mt-9 flex flex-col items-stretch justify-center gap-3 xs:flex-row xs:items-center" style={{"--d":"460"}}>
          <a className="btn button-03 group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-[52px] px-7 text-[16px] bg-ink text-paper hover:bg-[#2a2a27]" data-btn-03 href="/contact?type=contractor">
            <span className="c02-scramble-label"><span className="c02-scramble-text">Set up your programme</span></span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
              <path d="M2.5 8h10.5M9 4l4 4-4 4" />
            </svg>
          </a>
          <a className="btn group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-[52px] px-7 text-[16px] bg-white text-ink border border-line hover:border-ink" href="/suppliers">
            {"I’m a supplier or subcontractor"}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
              <path d="M2.5 8h10.5M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
        {"\n"}
        <a className="c02-preview" href="#cepp-dashboard">
          {"\n  "}
          <span className="c02-preview__label">{"CEPP"}</span>
          {"\n  "}
          <span className="c02-preview__title">{"Early payment on approved invoices"}</span>
          {"\n  "}
          <span className="c02-preview__status">
            {"\n    "}
            <span>{"Invoice approved"}</span>
            {"\n    "}
            <span>{"Early payment offer"}</span>
            {"\n  "}
          </span>
          {"\n  "}
          <img className="c02-preview__arrow" src="/concept-02/assets/concept-02-preview-arrow.svg" alt="" />
          {"\n"}
        </a>
        {"\n"}
      </div>
      {"\n"}
      <DashboardReveal />
      <div className="c02-hero-intro">
        <p>{"Siola is building the shared record for Saudi construction — bringing contractors, suppliers and financing partners onto one platform. The first product lets them follow an invoice from approval to early payment on that record."}</p>
      </div>
      {"\n"}
      <div className="hero-audience" role="group" aria-label="Built for">
        {"\n  "}
        <a className="hero-audience__card" href="/contractors">
          {"\n    "}
          <img src="/concept-02/assets/contractors-crane.webp" alt="" loading="lazy" />
          {"\n    "}
          <span className="hero-audience__label">{"Main contractors"}</span>
          {"\n    "}
          <span className="hero-audience__desc">{"Keep your payment terms. Suppliers get paid early."}</span>
          {"\n    "}
          <span className="arrow" aria-hidden="true">{"→"}</span>
          {"\n  "}
        </a>
        {"\n  "}
        <a className="hero-audience__card" href="/suppliers">
          {"\n    "}
          <img src="/concept-02/assets/suppliers-truck.webp" alt="" loading="lazy" />
          {"\n    "}
          <span className="hero-audience__label">{"Suppliers & subcontractors"}</span>
          {"\n    "}
          <span className="hero-audience__desc">{"Turn an approved invoice into cash in days."}</span>
          {"\n    "}
          <span className="arrow" aria-hidden="true">{"→"}</span>
          {"\n  "}
        </a>
        {"\n  "}
        <a className="hero-audience__card" href="/partners">
          {"\n    "}
          <img src="/concept-02/assets/kafd-riyadh.webp" alt="" loading="lazy" />
          {"\n    "}
          <span className="hero-audience__label">{"Financing partners"}</span>
          {"\n    "}
          <span className="hero-audience__desc">{"Bridging finance backed by approved invoices."}</span>
          {"\n    "}
          <span className="arrow" aria-hidden="true">{"→"}</span>
          {"\n  "}
        </a>
        {"\n"}
      </div>
      {"\n"}
    </section>
  );
}
