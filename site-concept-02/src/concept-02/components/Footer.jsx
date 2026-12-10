import { contractorInvitation } from '../contractorInvitation';

export default function Footer() {
  return (
    <div className="bg-white">
      <footer id="contact" className="c02-footer on-dark">
        <div className="container-site">
          <section aria-labelledby="next-steps-title" className="c02-footer__intro">
            <div>
              <h2 id="next-steps-title" className="type-hero">
                <span className="line-mask" data-reveal="line">
                  <span className="block">{"See the programme"}</span>
                </span>
                <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
                  <span className="block c02-footer__accent">{"in action."}</span>
                </span>
              </h2>
              <p data-reveal="true" style={{"--i":"2"}} className="type-lead mt-6 max-w-[500px] text-white/80">{"Set up the programme for your projects, or ask your contractor to join. We reply within two business days."}</p>
              <div data-reveal="true" style={{"--i":"3"}} className="mt-9 flex flex-wrap gap-3">
                <a className="btn c02-dark-action" href="mailto:hello@siola.co?subject=Set%20up%20a%20CEPP%20programme">
                  <span>Set up your programme</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                  </svg>
                </a>
                <a className="btn c02-dark-action c02-dark-action--secondary" href={contractorInvitation}>
                  {"Invite your contractor"}
                </a>
              </div>
            </div>
          </section>
          <div className="c02-footer__panel">
          <div className="c02-footer__links">
            <div className="footer-company">
              <a className="footer-home" href="#main" aria-label="Siola home"></a>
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
            <nav aria-label="Footer" className="footer-nav">
              <div>
                <p className="text-[14px] text-white/55">{"Services"}</p>
                <ul>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#cepp">{"Early Payment (CEPP)"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#how-title">{"How it works"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#compare-title">{"Payment timeline"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-white/55">{"Built for"}</p>
                <ul>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#contractors">{"Main contractors"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#suppliers">{"Suppliers & subcontractors"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#partners">{"Financing partners"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-white/55">{"Company"}</p>
                <ul>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#philosophy">{"Why Siola"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#about">{"About"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#safe-title">{"Shariah & Compliance"}</a>
                  </li>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="mailto:hello@siola.co">hello@siola.co</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-white/55">{"Support"}</p>
                <ul>
                  <li>
                    <a className="text-[16px] text-paper/90 transition-colors duration-200 hover:text-siola-blue" href="#faq-title">{"FAQ"}</a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <p className="footer-legal">
            {"© "}
            {"2026"}
            {" "}
            {"Siola Software Solutions Company"}
            {". All rights reserved."}
          </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
