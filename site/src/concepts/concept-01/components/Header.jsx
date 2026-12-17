import { portalUrl } from '../portal';
import ActionLink from './ActionLink';
import HeaderLogo from './HeaderLogo';

export default function Header({ logoSrc, revised, page }) {
  const solution = page ? '/cepp' : '';
  const home = page ? '/' : '#main';

  return (
    <header className="sticky top-0 z-50">
      <div aria-hidden="true" className="header-surface pointer-events-none absolute inset-0 backdrop-blur-xl backdrop-saturate-150 bg-paper/85" />
      <div className="site-header-main container-site relative z-10 flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        <a className="-m-1 rounded-lg p-1" aria-label="Siola home" href={home}>
          <HeaderLogo src={logoSrc} />
        </a>
        <nav aria-label="Main" className={`hidden items-center gap-0.5 lg:flex${page ? ' site-nav' : ''}`}>
          <div className="relative">
            <button type="button" aria-expanded="false" aria-controls="menu-services" className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-ink inline-flex items-center gap-1 type-body">
              {revised ? "Solutions" : "Services"}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300">
                <path d="M4 6.5 8 10.5 12 6.5" />
              </svg>
            </button>
            <div id="menu-services" data-open="false" className="dropdown absolute left-1/2 top-[calc(100%+12px)] rounded-[22px] border border-line bg-white p-2 text-ink shadow-[0_30px_80px_-30px_rgb(13_13_12/0.35)] w-[640px]">
              <div className={page || !revised ? "grid grid-cols-[1.35fr_1fr] gap-2" : "grid gap-2"}>
                <div className={`relative flex flex-col overflow-clip rounded-[16px] p-6 ${page ? 'site-solution-live' : 'on-dark bg-sea text-paper'}`}>
                  <span className="mono-label relative text-siola-blue">
                    {"Live · "}
                    {"CEPP"}
                  </span>
                  <a className="group relative mt-6 block" href={solution || '#cepp'}>
                    <span className="block font-title font-medium leading-[1.1] tracking-[-0.02em] type-ui-title">{"Contractor Early Payment Programme"}</span>
                    <span className="mt-2 block leading-5 text-white/70 type-body">{revised ? "A licensed agent pays suppliers early on approved invoices." : "Approved invoices, paid in days by licensed financing partners."}</span>
                    <span className="mt-5 inline-flex items-center gap-2 font-medium text-siola-blue type-body">
                      {"Explore CEPP "}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </a>
                </div>
                <div className="flex flex-col gap-2">
                  {(page || !revised) && (
                    <div className="site-solution-next flex flex-1 flex-col rounded-[16px] p-6">
                      <span className="mono-label text-graphite">Coming soon</span>
                      <p className="mt-6 font-medium type-ui-title">{revised ? "More solutions" : "Digital Surety"}</p>
                      <p className="mt-2 leading-5 text-graphite type-body">{revised ? "New solutions will run on the same platform." : "Construction guarantees from licensed issuers, managed online."}</p>
                    </div>
                  )}
                  {!page && (
                    <a className="group flex items-center justify-between rounded-[16px] bg-mist px-5 py-4 font-medium transition-colors hover:bg-sky type-body" href={solution + '#compare-title'}>
                      {"Payment timeline"}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <button type="button" aria-expanded="false" aria-controls="menu-audience" className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-ink inline-flex items-center gap-1 type-body">
              {"Built for"}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300">
                <path d="M4 6.5 8 10.5 12 6.5" />
              </svg>
            </button>
            <div id="menu-audience" data-open="false" className="dropdown absolute left-1/2 top-[calc(100%+12px)] rounded-[22px] border border-line bg-white p-2 text-ink shadow-[0_30px_80px_-30px_rgb(13_13_12/0.35)] w-[460px]">
              <div>
                <ul className="grid gap-0.5">
                  <li>
                    <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href={page ? '/cepp?audience=contractors#audience-title' : '#contractors'}>
                      <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                        {"0"}
                        {"1"}
                      </span>
                      <span>
                        <span className="block font-medium type-body">{"Main contractors"}</span>
                        <span className="block text-fog type-caption">{"Pay on the agreed date while suppliers get paid early."}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href={page ? '/cepp?audience=suppliers#audience-title' : '#suppliers'}>
                      <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                        {"0"}
                        {"2"}
                      </span>
                      <span>
                        <span className="block font-medium type-body">{revised ? "Suppliers" : "Suppliers & subcontractors"}</span>
                        <span className="block text-fog type-caption">{revised ? "Request early payment on approved invoices." : "Get paid in days, not months."}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-[14px] px-4 py-3.5 transition-colors duration-200 hover:bg-mist" href={page ? '/cepp?audience=partners#audience-title' : '#partners'}>
                      <span className="figures font-text text-[12px] text-fog transition-colors group-hover:text-deep-blue">
                        {"0"}
                        {"3"}
                      </span>
                      <span>
                        <span className="block font-medium type-body">{page ? 'Licensed agents' : 'Financing partners'}</span>
                        <span className="block text-fog type-caption">{revised ? "Manage early payment requests and collections." : "A new asset class in construction credit."}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <a className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-ink type-body" href={page ? '/about' : '#about'} aria-current={page === 'about' ? 'page' : undefined}>{"About"}</a>
          <a className="relative rounded-full px-3.5 py-2 font-medium transition-colors duration-200 text-ink type-body" href={page ? "/contact" : "#contact"} aria-current={page === "contact" ? "page" : undefined}>{"Contact"}</a>
        </nav>
        <div className="header-actions hidden items-center lg:flex">
          <a href={portalUrl} data-portal="" className="rounded-full px-4 py-2 font-medium transition-colors text-ink hover:text-deep-blue type-body">Sign in</a>
          <ActionLink href={page ? "/request-access" : "#contact"} arrow={false}>{"Get started"}</ActionLink>
        </div>
        <a href={portalUrl} data-portal="" className="header-signin-mobile lg:hidden type-body">Sign in</a>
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
