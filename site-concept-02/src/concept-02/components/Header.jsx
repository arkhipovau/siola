export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div aria-hidden="true" className="header-surface pointer-events-none absolute inset-0 backdrop-blur-xl backdrop-saturate-150 bg-paper/85" />
      <div className="container-site relative z-10 flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        <a className="-m-1 rounded-lg p-1" aria-label="Siola home" href="/">
          <span className="inline-flex items-center gap-1.5">
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 40 40">
              <g fill="#19C9E0">
                <rect x="13.4" y="7" width="6" height="6" />
                <rect x="20.6" y="7" width="6" height="6" />
                <rect x="20.6" y="27" width="6" height="6" />
                <rect x="13.4" y="27" width="6" height="6" />
                <rect x="17.5" y="17.5" width="5" height="5" transform="rotate(-45 20 20)" />
              </g>
              <g fill="#1E8897" opacity="0.62">
                <rect x="27" y="13.4" width="6" height="6" />
                <rect x="27" y="20.6" width="6" height="6" />
                <rect x="7" y="20.6" width="6" height="6" />
                <rect x="7" y="13.4" width="6" height="6" />
              </g>
            </svg>
            <span aria-hidden="true" className="font-title text-[26px] font-medium leading-none tracking-[-0.04em] text-ink">{"siola"}</span>
            <span className="sr-only">{"Siola"}</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <a aria-current="page" className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-ink" href="/">
            {"Home"}
            <span aria-hidden="true" className="absolute bottom-0 left-1/2 size-1 -translate-x-1/2 rounded-full bg-siola-blue" />
          </a>
          <div className="relative">
            <button type="button" aria-expanded="false" aria-controls="menu-services" className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink inline-flex items-center gap-1">
              {"Services"}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300">
                <path d="M4 6.5 8 10.5 12 6.5" />
              </svg>
            </button>
            <div id="menu-services" data-open="false" inert className="dropdown absolute left-1/2 top-[calc(100%+12px)] rounded-[22px] border border-line bg-white p-2 text-ink shadow-[0_30px_80px_-30px_rgb(13_13_12/0.35)] w-[640px]">
              <div className="grid grid-cols-[1.35fr_1fr] gap-2">
                <div className="on-dark relative flex flex-col overflow-clip rounded-[16px] bg-sea p-6 text-paper">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(25,201,224,0.35),transparent_65%)]" />
                  <span className="mono-label relative text-siola-blue">
                    {"Live · "}
                    {"CEPP"}
                  </span>
                  <a className="group relative mt-6 block" href="#cepp-dashboard">
                    <span className="block font-title text-[24px] font-medium leading-[1.1] tracking-[-0.02em]">{"Contractor Early Payment Programme"}</span>
                    <span className="mt-2 block text-[14px] leading-5 text-white/70">{"Approved invoices, paid in days by licensed financing partners."}</span>
                    <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-siola-blue">
                      {"Explore CEPP "}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </a>
                  <a className="group relative mt-5 flex items-center justify-between rounded-[12px] border border-white/15 bg-white/[0.06] px-4 py-3 text-[14px] font-medium transition-colors hover:bg-white/[0.12]" href="#how-title">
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
                    <p className="mt-4 text-[17px] font-medium">{"Digital Surety"}</p>
                    <p className="mt-1 text-[13px] leading-5 text-fog">{"Construction guarantees from licensed issuers, managed online."}</p>
                  </div>
                  <a className="group flex items-center justify-between rounded-[16px] bg-mist px-5 py-4 text-[15px] font-medium transition-colors hover:bg-sky" href="/services">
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
            <button type="button" aria-expanded="false" aria-controls="menu-audience" className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink inline-flex items-center gap-1">
              {"Built for"}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300">
                <path d="M4 6.5 8 10.5 12 6.5" />
              </svg>
            </button>
            <div id="menu-audience" data-open="false" inert className="dropdown absolute left-1/2 top-[calc(100%+12px)] rounded-[22px] border border-line bg-white p-2 text-ink shadow-[0_30px_80px_-30px_rgb(13_13_12/0.35)] w-[460px]">
              <div className="c02-nav-audience" data-nav-preview="0">
                <div>
                  <ul className="grid gap-0.5">
                    <li>
                      <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href="/contractors" data-preview-index="0">
                        <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                          {"0"}
                          {"1"}
                        </span>
                        <span>
                          <span className="block text-[16px] font-medium">{"Main contractors"}</span>
                          <span className="block text-[13px] text-fog">{"Keep your terms. Keep the site moving."}</span>
                        </span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                        </svg>
                      </a>
                    </li>
                    <li>
                      <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href="/suppliers" data-preview-index="1">
                        <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                          {"0"}
                          {"2"}
                        </span>
                        <span>
                          <span className="block text-[16px] font-medium">{"Suppliers & subcontractors"}</span>
                          <span className="block text-[13px] text-fog">{"Get paid in days, not months."}</span>
                        </span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                        </svg>
                      </a>
                    </li>
                    <li>
                      <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href="/partners" data-preview-index="2">
                        <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                          {"0"}
                          {"3"}
                        </span>
                        <span>
                          <span className="block text-[16px] font-medium">{"Financing partners"}</span>
                          <span className="block text-[13px] text-fog">{"A new asset class in construction credit."}</span>
                        </span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                        </svg>
                      </a>
                    </li>
                  </ul>
                  <a className="group mt-1 flex items-center justify-between rounded-[14px] px-4 py-3 text-[14px] text-fog transition-colors duration-200 hover:text-ink" href="#philosophy">
                    <span>
                      {"Not sure it fits? "}
                      <span className="font-medium text-deep-blue">{"See why Siola"}</span>
                    </span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-deep-blue">
                      <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
                <div className="c02-nav-preview" aria-hidden="true">
                  <img src="/concept-02/assets/contractors-crane.webp" alt="" loading="lazy" />
                  <img src="/concept-02/assets/suppliers-truck.webp" alt="" loading="lazy" />
                  <img src="/concept-02/assets/kafd-riyadh.webp" alt="" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <a className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink" href="#philosophy">{"Why Siola"}</a>
          <a className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink" href="#about">{"About"}</a>
          <a className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink" href="/contact">{"Contact"}</a>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="https://portal.siola.co" className="rounded-full px-4 py-2 text-[16px] font-medium transition-colors text-ink hover:text-deep-blue">{"Sign in"}</a>
          <a className="btn button-03 group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-10 px-5 text-[15px] bg-ink text-paper hover:bg-[#2a2a27]" data-btn-03 href="/contact?type=contractor"><span className="c02-scramble-label"><span className="c02-scramble-text">Set up your programme</span></span></a>
        </div>
        <button type="button" className="burger relative -mr-2 grid size-11 place-items-center rounded-full lg:hidden" aria-expanded="false" aria-controls="menu-mobile" aria-label="Open menu">
          <span className="grid gap-[6px]">
            <span className="block h-[1.6px] w-6 rounded bg-ink" />
            <span className="block h-[1.6px] w-6 rounded bg-ink" />
          </span>
        </button>
      </div>
      <div id="menu-mobile" data-open="false" inert className="mobile-panel fixed inset-x-0 top-0 z-0 h-dvh overflow-y-auto bg-paper pt-[76px] lg:hidden" data-lenis-prevent="true">
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pb-8 pt-2">
          <ul>
            <li data-item="true" style={{"--i":"0"}}>
              <a className="flex items-center justify-between py-3 font-title text-[26px] tracking-[-0.02em]" href="/">
                {"Home "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog">
                  <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                </svg>
              </a>
            </li>
            <MenuAccordion label="Services" index={1}>
              <li data-item="true" style={{"--i":"2"}}>
                <div className="py-3">
                  <a className="flex items-center justify-between font-title text-[26px] tracking-[-0.02em]" href="#cepp-dashboard">
                    {"Early Payment (CEPP) "}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog">
                      <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                    </svg>
                  </a>
                  <a className="mt-2 inline-flex items-center gap-2 text-[15px] font-medium text-deep-blue" href="#how-title">
                    {"How it works "}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                      <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </li>
              <li data-item="true" style={{"--i":"3"}}>
                <div className="flex items-center justify-between py-3">
                  <span className="font-title text-[26px] tracking-[-0.02em] text-fog">{"Digital Surety"}</span>
                  <span className="rounded-full bg-mist px-2.5 py-1 text-[12px] font-medium text-graphite">{"Soon"}</span>
                </div>
              </li>
            </MenuAccordion>
            <MenuAccordion label="Built for" index={4}>
              <li data-item="true" style={{"--i":"5"}}>
                <a className="flex items-center justify-between py-3 font-title text-[26px] tracking-[-0.02em]" href="/contractors">
                  {"Main contractors"}
                  {" "}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog">
                    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                  </svg>
                </a>
              </li>
              <li data-item="true" style={{"--i":"6"}}>
                <a className="flex items-center justify-between py-3 font-title text-[26px] tracking-[-0.02em]" href="/suppliers">
                  {"Suppliers & subcontractors"}
                  {" "}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog">
                    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                  </svg>
                </a>
              </li>
              <li data-item="true" style={{"--i":"7"}}>
                <a className="flex items-center justify-between py-3 font-title text-[26px] tracking-[-0.02em]" href="/partners">
                  {"Financing partners"}
                  {" "}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog">
                    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                  </svg>
                </a>
              </li>
            </MenuAccordion>
            <li data-item="true" style={{"--i":"8"}} className="mono-label pb-1 pt-7 text-fog">{"Siola"}</li>
            <li data-item="true" style={{"--i":"9"}}>
              <a className="flex items-center justify-between py-3 font-title text-[26px] tracking-[-0.02em]" href="#philosophy">
                {"Why Siola"}
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog">
                  <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                </svg>
              </a>
            </li>
            <li data-item="true" style={{"--i":"10"}}>
              <a className="flex items-center justify-between py-3 font-title text-[26px] tracking-[-0.02em]" href="#about">
                {"About"}
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog">
                  <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                </svg>
              </a>
            </li>
            <li data-item="true" style={{"--i":"11"}}>
              <a className="flex items-center justify-between py-3 font-title text-[26px] tracking-[-0.02em]" href="/contact">
                {"Contact"}
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog">
                  <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                </svg>
              </a>
            </li>
          </ul>
          <div data-item="true" style={{"--i":"12"}} className="mt-auto grid gap-3 pt-10">
            <a className="btn button-03 group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-[52px] px-7 text-[16px] bg-ink text-paper hover:bg-[#2a2a27]" data-btn-03 href="/contact?type=contractor">
              <span className="c02-scramble-label"><span className="c02-scramble-text">Set up your programme</span></span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                <path d="M2.5 8h10.5M9 4l4 4-4 4" />
              </svg>
            </a>
            <a href="https://portal.siola.co" className="btn grid h-[52px] place-items-center rounded-full border border-line bg-white font-medium">{"Sign in"}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function MenuAccordion({ label, index, children }) {
  return (
    <li data-item="true" style={{ '--i': index }}>
      <details className="c02-nav-accordion" name="siola-mobile-navigation">
        <summary>{label}</summary>
        <ul>{children}</ul>
      </details>
    </li>
  );
}
