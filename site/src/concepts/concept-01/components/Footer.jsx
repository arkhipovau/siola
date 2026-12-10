import ActionLink from './ActionLink';
import { contractorInvitation } from '../contractorInvitation';

export default function Footer({ revised }) {
  return (
    <div className="bg-white">
      <footer id="contact" className="c01-footer">
        <div className="container-site">
          <section aria-labelledby="next-steps-title" className="c01-footer__intro">
            <div>
              <h2 id="next-steps-title" className="type-hero">
                <span className="line-mask" data-reveal="line">
                  <span className="block">{"Get your suppliers"}</span>
                </span>
                <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
                  <span className="block">{"paid early."}</span>
                </span>
              </h2>
            </div>
            <div className="c01-footer__actions">
              <p data-reveal="true" style={{"--i":"2"}} className="type-lead">{"Set up the programme for your projects, or ask your contractor to join. We reply within two business days."}</p>
              <div data-reveal="true" style={{"--i":"3"}} className="action-group mt-6">
                <ActionLink href="mailto:hello@siola.co?subject=Set%20up%20a%20CEPP%20programme">{"Get started"}</ActionLink>
                <ActionLink href={contractorInvitation} variant="text">Invite your contractor</ActionLink>
              </div>
            </div>
          </section>
          <div className="c01-footer__links">
            <div className="footer-company">
              <a className="footer-home" href="#main" aria-label="Siola home"></a>
              <p className="font-medium type-body">{"Siola Software Solutions Company"}</p>
              <p className="mt-2 text-white/65 type-body">
                {"Riyadh"}
                {", "}
                {"Saudi Arabia"}
                {" · CR "}
                {"7055097112"}
              </p>
              <p className="mt-4 max-w-[420px] leading-6 text-white/65 type-body">{"Siola is a technology provider, not a bank or lender. Financing is provided by licensed financing partners."}</p>
            </div>
            <nav aria-label="Footer" className="footer-nav">
              <div>
                <p className="text-white/55 type-body">{revised ? "Solutions" : "Services"}</p>
                <ul>
                  <li>
                    <a href="#cepp">{"Early Payment (CEPP)"}</a>
                  </li>
                  <li>
                    <a href="#how-title">{"How it works"}</a>
                  </li>
                  <li>
                    <a href="#compare-title">{"Payment timeline"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-white/55 type-body">{"Built for"}</p>
                <ul>
                  <li>
                    <a href="#contractors">{"Main contractors"}</a>
                  </li>
                  <li>
                    <a href="#suppliers">{revised ? "Suppliers" : "Suppliers & subcontractors"}</a>
                  </li>
                  <li>
                    <a href="#partners">{"Financing partners"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-white/55 type-body">{"Company"}</p>
                <ul>
                  <li>
                    <a href="#philosophy">{"Why Siola"}</a>
                  </li>
                  <li>
                    <a href="#about">{"About"}</a>
                  </li>
                  <li>
                    <a href="#safe-title">{"Shariah & Compliance"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-white/55 type-body">{"Support"}</p>
                <ul>
                  <li>
                    <a href="mailto:hello@siola.co">hello@siola.co</a>
                  </li>
                  <li>
                    <a href="#faq-title">{"FAQ"}</a>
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
      </footer>
    </div>
  );
}
