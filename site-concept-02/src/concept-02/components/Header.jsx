const services = [
  ['Early Payment (CEPP)', '#cepp-dashboard'],
  ['How it works', '#how-title'],
  ['All services', '/services'],
  ['Digital Surety'],
];

const audiences = [
  ['Main contractors', '/contractors'],
  ['Suppliers & subcontractors', '/suppliers'],
  ['Financing partners', '/partners'],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div aria-hidden="true" className="header-surface pointer-events-none absolute inset-0 backdrop-blur-xl backdrop-saturate-150 bg-paper/85" />
      <div className="container-site relative z-10 flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        <a className="-m-1 rounded-lg p-1" aria-label="Siola home" href="/">
          <span className="c02-logo" aria-hidden="true" />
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
            <div id="menu-services" data-open="false" inert className="dropdown c02-nav-list-panel">
              <MenuLinks items={services} />
            </div>
          </div>
          <div className="relative">
            <button type="button" aria-expanded="false" aria-controls="menu-audience" className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink inline-flex items-center gap-1">
              {"Built for"}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300">
                <path d="M4 6.5 8 10.5 12 6.5" />
              </svg>
            </button>
            <div id="menu-audience" data-open="false" inert className="dropdown c02-nav-list-panel">
              <MenuLinks items={audiences} />
            </div>
          </div>
          <a className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink" href="#philosophy">{"Why Siola"}</a>
          <a className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink" href="#about">{"About"}</a>
          <a className="relative rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors duration-200 text-graphite hover:text-ink" href="/contact">{"Contact"}</a>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="https://portal.siola.co" className="whitespace-nowrap rounded-full px-4 py-2 text-[16px] font-medium transition-colors text-ink hover:text-deep-blue">{"Sign in"}</a>
          <a className="btn group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-10 px-5 text-[15px] bg-ink text-paper hover:bg-[#2a2a27]" href="/contact?type=contractor"><span>Set up your programme</span></a>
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
            <MenuAccordion label="Services" index={1} items={services} />
            <MenuAccordion label="Built for" index={4} items={audiences} />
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
            <a className="btn group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-[52px] px-7 text-[16px] bg-ink text-paper hover:bg-[#2a2a27]" href="/contact?type=contractor">
              <span>Set up your programme</span>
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

function MenuAccordion({ label, index, items }) {
  return (
    <li data-item="true" style={{ '--i': index }}>
      <details className="c02-nav-accordion" name="siola-mobile-navigation">
        <summary>{label}</summary>
        <MenuLinks items={items} />
      </details>
    </li>
  );
}


function MenuLinks({ items }) {
  return (
    <ul className="c02-nav-list">
      {items.map(([label, href]) => (
        <li key={label}>
          {href ? <a href={href}>{label}</a> : (
            <span className="c02-nav-list__soon">
              <span>{label}</span>
              <span>Coming soon</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
