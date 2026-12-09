import ActionLink from './ActionLink';

export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div aria-hidden="true" className="header-surface pointer-events-none absolute inset-0 backdrop-blur-xl backdrop-saturate-150 bg-paper/85" />
      <div className="container-site relative z-10 flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        <a className="-m-1 rounded-lg p-1" aria-label="Siola home" href="/">
          <img src="/concept-01/Siolalogo.svg" alt="Siola" style={{"height":"22px","width":"auto","display":"block"}} />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <a aria-current="page" className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-ink type-body" href="/">
            {"Home"}
            <span aria-hidden="true" className="absolute bottom-0 left-1/2 size-1 -translate-x-1/2 rounded-full bg-siola-blue" />
          </a>
          <div className="relative">
            <button type="button" aria-expanded="false" aria-controls="menu-services" className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-graphite hover:text-ink inline-flex items-center gap-1 type-body">
              {"Services"}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300">
                <path d="M4 6.5 8 10.5 12 6.5" />
              </svg>
            </button>
            <div id="menu-services" data-open="false" className="dropdown absolute left-1/2 top-[calc(100%+12px)] rounded-[22px] border border-line bg-white p-2 text-ink shadow-[0_30px_80px_-30px_rgb(13_13_12/0.35)] w-[640px]">
              <div className="grid grid-cols-[1.35fr_1fr] gap-2">
                <div className="on-dark relative flex flex-col overflow-clip rounded-[16px] bg-sea p-6 text-paper">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(25,201,224,0.35),transparent_65%)]" />
                  <span className="mono-label relative text-siola-blue">
                    {"Live · "}
                    {"CEPP"}
                  </span>
                  <a className="group relative mt-6 block" href="#hero-title">
                    <span className="block font-title font-medium leading-[1.1] tracking-[-0.02em] type-ui-title">{"Contractor Early Payment Programme"}</span>
                    <span className="mt-2 block leading-5 text-white/70 type-body">{"Approved invoices, paid in days by licensed financing partners."}</span>
                    <span className="mt-5 inline-flex items-center gap-2 font-medium text-siola-blue type-body">
                      {"Explore CEPP "}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </a>
                  <a className="group relative mt-5 flex items-center justify-between rounded-[12px] border border-white/15 bg-white/[0.06] px-4 py-3 font-medium transition-colors hover:bg-white/[0.12] type-body" href="#how-title">
                    <span>
                      {"How it works"}
                      <span className="block text-[12px] font-normal text-white/60">{"Follow one invoice, step by step"}</span>
                    </span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-siola-blue">
                      <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex-1 rounded-[16px] border border-dashed border-line p-5">
                    <span className="rounded-full bg-mist px-2.5 py-1 text-[12px] font-medium text-graphite">{"Coming soon"}</span>
                    <p className="mt-4 font-medium type-body">{"Digital Surety"}</p>
                    <p className="mt-1 leading-5 text-fog type-caption">{"Construction guarantees from licensed issuers, managed online."}</p>
                  </div>
                  <a className="group flex items-center justify-between rounded-[16px] bg-mist px-5 py-4 font-medium transition-colors hover:bg-sky type-body" href="/services">
                    {"All services"}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                      <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <button type="button" aria-expanded="false" aria-controls="menu-audience" className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-graphite hover:text-ink inline-flex items-center gap-1 type-body">
              {"Built for"}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300">
                <path d="M4 6.5 8 10.5 12 6.5" />
              </svg>
            </button>
            <div id="menu-audience" data-open="false" className="dropdown absolute left-1/2 top-[calc(100%+12px)] rounded-[22px] border border-line bg-white p-2 text-ink shadow-[0_30px_80px_-30px_rgb(13_13_12/0.35)] w-[460px]">
              <div>
                <ul className="grid gap-0.5">
                  <li>
                    <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href="/contractors">
                      <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                        {"0"}
                        {"1"}
                      </span>
                      <span>
                        <span className="block font-medium type-body">{"Main contractors"}</span>
                        <span className="block text-fog type-caption">{"Your terms. Keep the site moving."}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href="/suppliers">
                      <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                        {"0"}
                        {"2"}
                      </span>
                      <span>
                        <span className="block font-medium type-body">{"Suppliers & subcontractors"}</span>
                        <span className="block text-fog type-caption">{"Get paid in days, not months."}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href="/partners">
                      <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                        {"0"}
                        {"3"}
                      </span>
                      <span>
                        <span className="block font-medium type-body">{"Financing partners"}</span>
                        <span className="block text-fog type-caption">{"A new asset class in construction credit."}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </li>
                </ul>
                <a className="group mt-1 flex items-center justify-between rounded-[14px] px-4 py-3 text-fog transition-colors duration-200 hover:text-ink type-body" href="#philosophy">
                  <span>
                    {"Not sure it fits? "}
                    <span className="font-medium text-deep-blue">{"See why Siola"}</span>
                  </span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-deep-blue">
                    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <a className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-graphite hover:text-ink type-body" href="#philosophy">{"Why Siola"}</a>
          <a className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-graphite hover:text-ink type-body" href="/about">{"About"}</a>
          <a className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-graphite hover:text-ink type-body" href="/contact">{"Contact"}</a>
        </nav>
        <div className="header-actions hidden items-center lg:flex">
          <a href="https://portal.siola.co" className="rounded-full px-4 py-2 font-medium transition-colors text-ink hover:text-deep-blue type-body">{"Sign in"}</a>
          <ActionLink href="/contact?type=contractor" arrow={false}>{"Get started"}</ActionLink>
        </div>
        <button type="button" className="burger relative -mr-2 grid size-11 place-items-center rounded-full lg:hidden" aria-expanded="false" aria-controls="concept-menu" aria-label="Open menu">
          <span className="grid gap-[6px]">
            <span className="block h-[1.6px] w-6 rounded bg-ink" />
            <span className="block h-[1.6px] w-6 rounded bg-ink" />
          </span>
        </button>
      </div>
    </header>
  );
}
