export default function InvoicePreview() {
  return (
    <div className="stage-in">
      <div className="relative overflow-clip rounded-[20px] bg-[radial-gradient(120%_90%_at_15%_10%,#0a3a43_0%,#072f36_35%,#0b5d69_75%,#0e7480_100%)] px-4 pb-6 pt-8 sm:px-10 sm:pb-12 sm:pt-12 lg:rounded-[24px] lg:px-[104px] lg:pb-[72px] lg:pt-[72px]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-[-40%] h-[80%] w-[70%] rounded-full bg-[#19c9e0] opacity-[0.12] blur-[120px]" />
        <div aria-hidden="true" className="scroll-parallax pointer-events-none absolute bottom-0 right-[-4%] hidden w-[46%] max-w-[560px] text-white/25 [--illo-fill:transparent] md:block">
          <svg viewBox="0 0 300.667 244.292" className="w-full" aria-hidden="true">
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
        <div className="relative grid gap-4 lg:block">
          <InvoiceCard />
          <aside aria-label="Who is on this record" className="card-in-right relative w-full rounded-[16px] bg-white p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] lg:absolute lg:right-0 lg:top-[116px] lg:w-[320px]" style={{"--d":"1050"}}>
            <p className="font-medium type-body">{"On this record"}</p>
            <dl className="mt-4 grid gap-3 type-body">
              <div className="load-in flex justify-between gap-4" style={{"--d":"1250"}}>
                <dt className="text-fog">{"Contractor"}</dt>
                <dd className="text-right font-medium text-ink">{"Wadi Build Contracting"}</dd>
              </div>
              <div className="load-in flex justify-between gap-4" style={{"--d":"1330"}}>
                <dt className="text-fog">{"Supplier"}</dt>
                <dd className="text-right font-medium text-ink">{"Qimma Steel Trading"}</dd>
              </div>
              <div className="load-in flex justify-between gap-4" style={{"--d":"1410"}}>
                <dt className="text-fog">{"Financing"}</dt>
                <dd className="text-right font-medium text-ink">{"Licensed partner"}</dd>
              </div>
              <div className="load-in flex justify-between gap-4" style={{"--d":"1490"}}>
                <dt className="text-fog">{"Platform"}</dt>
                <dd className="text-right font-medium text-ink">{"Siola"}</dd>
              </div>
            </dl>
            <dl className="mt-3 grid gap-3 rounded-[12px] bg-mist px-4 py-3.5 type-body">
              <div className="load-in flex justify-between" style={{"--d":"1600"}}>
                <dt className="text-fog">{"Due date"}</dt>
                <dd className="font-medium">{"13 Feb 2027"}</dd>
              </div>
              <div className="load-in flex justify-between" style={{"--d":"1680"}}>
                <dt className="text-fog">{"Contractor terms"}</dt>
                <dd className="font-medium">{"Unchanged"}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}

function InvoiceCard() {
  return (
    <article aria-label="Example invoice INV-0431, paid early" className="card-in relative w-full rounded-[16px] bg-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.55)] lg:w-[74%] lg:max-w-[840px]" style={{"--d":"700"}}>
      <div className="flex items-center justify-between gap-3 px-5 pb-1 pt-5 sm:px-8">
        <p className="min-w-0 truncate text-fog type-body">
          <span className="hidden sm:inline">{"Programmes"}</span>
          <span aria-hidden="true" className="mx-2 hidden text-line sm:inline">{"/"}</span>
          <span className="hidden md:inline">{"Wadi Build Contracting"}</span>
          <span aria-hidden="true" className="mx-2 hidden text-line md:inline">{"/"}</span>
          <span className="font-medium text-ink">{"INV-0431"}</span>
        </p>
        <span className="inline-flex items-center rounded-full bg-mist px-3.5 py-1 font-medium text-ink type-body">
          <span className="sr-only">{"Status: Paid early"}</span>
          <span className="swap">
            <span aria-hidden="true" className="whitespace-nowrap text-ink" style={{"--d":"1200"}}>{"Approved"}</span>
            <span aria-hidden="true" className="whitespace-nowrap text-deep-blue" style={{"--d":"1950"}}>{"Offer accepted"}</span>
            <span aria-hidden="true" className="whitespace-nowrap text-green" style={{"--d":"2700","animationDuration":"600ms"}}>{"Paid early"}</span>
          </span>
        </span>
      </div>
      <div className="px-5 pb-6 pt-6 sm:px-8 sm:pb-8 sm:pt-7">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-full border border-line bg-mist font-medium type-body">{"QS"}</span>
          <div className="text-left">
            <p className="font-medium leading-6 type-body">{"Qimma Steel Trading"}</p>
            <p className="leading-5 text-fog type-body">{"Supplier · INV-0431 · Narjis Towers"}</p>
          </div>
        </div>
        <p className="mt-7 text-left text-fog type-body">{"Invoice value"}</p>
        <p className="mt-1 text-left font-title text-[clamp(34px,5vw,52px)] font-medium leading-none tracking-[-0.03em]">
          <span className="figures inline-flex items-baseline whitespace-nowrap">
            <span className="sr-only">{"1,284,000 Saudi riyals"}</span>
            <span aria-hidden="true" className="inline-flex items-baseline">
              <span className="riyal" />
              <span className="digit" style={{"--i":"0","--d":"900"}}>{"1"}</span>
              <span className="digit" style={{"--i":"1","--d":"900"}}>{","}</span>
              <span className="digit" style={{"--i":"2","--d":"900"}}>{"2"}</span>
              <span className="digit" style={{"--i":"3","--d":"900"}}>{"8"}</span>
              <span className="digit" style={{"--i":"4","--d":"900"}}>{"4"}</span>
              <span className="digit" style={{"--i":"5","--d":"900"}}>{","}</span>
              <span className="digit" style={{"--i":"6","--d":"900"}}>{"0"}</span>
              <span className="digit" style={{"--i":"7","--d":"900"}}>{"0"}</span>
              <span className="digit" style={{"--i":"8","--d":"900"}}>{"0"}</span>
              <span className="digit" style={{"--i":"9","--d":"900"}}>{"."}</span>
              <span className="digit" style={{"--i":"10","--d":"900"}}>{"0"}</span>
              <span className="digit" style={{"--i":"11","--d":"900"}}>{"0"}</span>
            </span>
          </span>
        </p>
        <ol className="mt-8 grid grid-cols-3 gap-3 text-left sm:gap-4">
          <li className="min-w-0">
            <span aria-hidden="true" className="relative block h-[5px] overflow-hidden rounded-full bg-mist">
              <span className="track-fill absolute inset-0 rounded-full bg-ink" style={{"--d":"1200"}} />
            </span>
            <div className="step-on mt-4" style={{"--d":"1200"}}>
              <p className="font-medium leading-5 sm:leading-6 type-body">{"Approved"}</p>
              <p className="mt-1.5 hidden leading-5 text-fog sm:block type-caption">{"Wadi Build · Nafath · Sun 09:14"}</p>
            </div>
          </li>
          <li className="min-w-0">
            <span aria-hidden="true" className="relative block h-[5px] overflow-hidden rounded-full bg-mist">
              <span className="track-fill absolute inset-0 rounded-full bg-ink" style={{"--d":"1950"}} />
            </span>
            <div className="step-on mt-4" style={{"--d":"1950"}}>
              <p className="font-medium leading-5 sm:leading-6 type-body">{"Offer accepted"}</p>
              <p className="mt-1.5 hidden leading-5 text-fog sm:block type-caption">{"Qimma Steel · Sun 09:16"}</p>
            </div>
          </li>
          <li className="min-w-0">
            <span aria-hidden="true" className="relative block h-[5px] overflow-hidden rounded-full bg-mist">
              <span className="track-fill absolute inset-0 rounded-full bg-siola-blue" style={{"--d":"2700"}} />
            </span>
            <div className="step-on mt-4" style={{"--d":"2700"}}>
              <p className="font-medium leading-5 sm:leading-6 type-body">{"Paid early"}</p>
              <p className="mt-1.5 hidden leading-5 text-fog sm:block type-caption">{"Licensed partner · Mon 10:02"}</p>
            </div>
          </li>
        </ol>
      </div>
    </article>
  );
}
