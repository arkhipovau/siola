export default function Footer() {
  return (
    <div className="bg-white">
      <footer className="on-dark relative overflow-clip rounded-t-[24px] bg-night text-paper lg:rounded-t-[32px]">
        <div className="container-site pt-20 lg:pt-[120px]">
          <section aria-labelledby="next-steps-title" className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="next-steps-title" className="type-hero !text-[clamp(44px,5.6vw,80px)]">
                <span className="line-mask" data-reveal="line">
                  <span className="block">{"See the programme"}</span>
                </span>
                <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
                  <span className="block text-siola-blue">{"in action."}</span>
                </span>
              </h2>
              <p data-reveal="true" style={{"--i":"2"}} className="type-lead mt-6 max-w-[500px] text-white/80">{"Set up the programme for your projects, or ask your contractor to join. We reply within two business days."}</p>
              <div data-reveal="true" style={{"--i":"3"}} className="mt-9 flex flex-wrap gap-3">
                <a className="btn button-03 group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-[52px] px-7 text-[16px] bg-siola-blue text-ink hover:bg-[#4fd7e9]" data-btn-03 href="/contact?type=contractor">
                  <span className="c02-scramble-label"><span className="c02-scramble-text">Set up your programme</span></span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                  </svg>
                </a>
                <a className="btn group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-[52px] px-7 text-[16px] bg-white text-ink hover:bg-sky" href="/contact?type=supplier">
                  {"Invite your contractor"}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="hidden w-full max-w-[360px] justify-self-end lg:col-span-5 lg:block">
              <div data-reveal="fade" aria-hidden="true" className="brand-mark relative aspect-square w-full">
                <span className="mark-glow absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(25,201,224,0.32),transparent_68%)]" />
                <span className="mark-px absolute" style={{"left":"33.5%","top":"17.5%","width":"15%","height":"15%","--i":"0","--sx":"-54.195114923638684%","--sy":"-150.5419858989963%","--sr":"-90deg","--hx":"-4.742072555818385%","--hy":"-13.172423766162176%"}}>
                  <span className="mark-px-in block size-full bg-siola-blue" />
                </span>
                <span className="mark-px absolute" style={{"left":"51.5%","top":"17.5%","width":"15%","height":"15%","--i":"1","--sx":"54.195114923638684%","--sy":"-150.5419858989963%","--sr":"90deg","--hx":"4.742072555818385%","--hy":"-13.172423766162176%"}}>
                  <span className="mark-px-in block size-full bg-siola-blue" />
                </span>
                <span className="mark-px absolute" style={{"left":"67.5%","top":"33.5%","width":"15%","height":"15%","--i":"2","--sx":"150.5419858989963%","--sy":"-54.195114923638684%","--sr":"-90deg","--hx":"13.172423766162176%","--hy":"-4.742072555818385%"}}>
                  <span className="mark-px-in block size-full bg-[#1e8897]" style={{"opacity":"0.62"}} />
                </span>
                <span className="mark-px absolute" style={{"left":"67.5%","top":"51.5%","width":"15%","height":"15%","--i":"3","--sx":"150.5419858989963%","--sy":"54.195114923638684%","--sr":"90deg","--hx":"13.172423766162176%","--hy":"4.742072555818385%"}}>
                  <span className="mark-px-in block size-full bg-[#1e8897]" style={{"opacity":"0.62"}} />
                </span>
                <span className="mark-px absolute" style={{"left":"51.5%","top":"67.5%","width":"15%","height":"15%","--i":"4","--sx":"54.195114923638684%","--sy":"150.5419858989963%","--sr":"-90deg","--hx":"4.742072555818385%","--hy":"13.172423766162176%"}}>
                  <span className="mark-px-in block size-full bg-siola-blue" />
                </span>
                <span className="mark-px absolute" style={{"left":"33.5%","top":"67.5%","width":"15%","height":"15%","--i":"5","--sx":"-54.195114923638684%","--sy":"150.5419858989963%","--sr":"90deg","--hx":"-4.742072555818385%","--hy":"13.172423766162176%"}}>
                  <span className="mark-px-in block size-full bg-siola-blue" />
                </span>
                <span className="mark-px absolute" style={{"left":"17.5%","top":"51.5%","width":"15%","height":"15%","--i":"6","--sx":"-150.5419858989963%","--sy":"54.195114923638684%","--sr":"-90deg","--hx":"-13.172423766162176%","--hy":"4.742072555818385%"}}>
                  <span className="mark-px-in block size-full bg-[#1e8897]" style={{"opacity":"0.62"}} />
                </span>
                <span className="mark-px absolute" style={{"left":"17.5%","top":"33.5%","width":"15%","height":"15%","--i":"7","--sx":"-150.5419858989963%","--sy":"-54.195114923638684%","--sr":"90deg","--hx":"-13.172423766162176%","--hy":"-4.742072555818385%"}}>
                  <span className="mark-px-in block size-full bg-[#1e8897]" style={{"opacity":"0.62"}} />
                </span>
                <span className="mark-core absolute" style={{"left":"43.75%","top":"43.75%","width":"12.5%","height":"12.5%"}}>
                  <span className="block size-full rotate-[-45deg] bg-siola-blue" />
                </span>
              </div>
            </div>
          </section>
          <div className="mt-24 grid gap-12 lg:mt-32 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[16px] font-medium">{"Siola Software Solutions Company"}</p>
              <p className="mt-2 text-[14px] text-white/65">
                {"Riyadh"}
                {", "}
                {"Saudi Arabia"}
                {" · CR "}
                {"7055097112"}
              </p>
              <p className="mt-4 max-w-[420px] text-[14px] leading-6 text-white/65">{"Siola is a technology provider, not a bank or lender. Financing is provided by licensed financing partners."}</p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7 lg:col-start-6">
              <div>
                <p className="text-[14px] text-white/55">{"Services"}</p>
                <ul className="mt-4 grid gap-3">
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#cepp-dashboard">{"Early Payment (CEPP)"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#how-title">{"How it works"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="/services">{"All services"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-white/55">{"Built for"}</p>
                <ul className="mt-4 grid gap-3">
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="/contractors">{"Main contractors"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="/suppliers">{"Suppliers & subcontractors"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="/partners">{"Financing partners"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-white/55">{"Company"}</p>
                <ul className="mt-4 grid gap-3">
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#philosophy">{"Why Siola"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#about">{"About"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="/shariah">{"Shariah"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="/contact">{"Contact"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-white/55">{"Legal"}</p>
                <ul className="mt-4 grid gap-3">
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#faq-title">{"FAQ"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="/terms">{"Terms"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="/privacy">{"Privacy"}</a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <p className="mt-14 text-[13px] text-white/55">
            {"© "}
            {"2026"}
            {" "}
            {"Siola Software Solutions Company"}
            {". All rights reserved."}
          </p>
        </div>
        <div aria-hidden="true" className="pointer-events-none mt-6 select-none overflow-clip">
          <div className="scroll-drift container-site">
            <span className="block bg-gradient-to-b from-white/[0.14] to-white/0 bg-clip-text font-title text-[clamp(160px,30vw,440px)] font-medium leading-[0.78] tracking-[-0.06em] text-transparent" style={{"marginBottom":"-0.12em"}}>{"siola"}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
