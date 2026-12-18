import { portalUrl } from '../portal';
import { contractorInvitation } from '../contractorInvitation';

export default function Footer({ revised, page }) {
  const solution = page ? '/cepp' : '';
  const rows = [
    [['Explore CEPP', solution || '#cepp'], ['How it works', solution + '#how-title']],
    [['Request a demo', '/contact?topic=demo'], ['Get started', '/request-access'], ['Contact us', '/contact']],
    [['Invite your contractor', contractorInvitation], ['Partner with us', '/request-access?role=partner']],
  ];

  return (
    <div className="c01-footer-wrap">
      <footer id="contact" data-review-anchor="footer" className="c01-footer">
        <div className="container-site">
          {page !== 'contact' && (
            <nav className="footer-choices" aria-label="Next steps">
              {rows.map(row => (
                <div key={row[0][0]}>
                  {row.map(([label, href], index) => (
                    <span key={label}>
                      {index > 0 && <span className="footer-choices__slash" aria-hidden="true">/</span>}
                      <a href={href} data-primary={href === '/request-access' || undefined}>{label}</a>
                    </span>
                  ))}
                </div>
              ))}
            </nav>
          )}
          <div className="c01-footer__links">
            <div className="footer-company">
              <a className="footer-home" href={page ? '/' : '#main'} aria-label="Siola home"></a>
              <p className="mt-2 text-white/65 type-body">
                {"Riyadh"}
                {", "}
                {"Saudi Arabia"}
                {" · CR "}
                {"7055097112"}
              </p>
              <p className="mt-4 max-w-[420px] leading-6 text-white/65 type-body">{"Siola provides the technology. Licensed agents review requests and handle payments."}</p>
            </div>
            <nav aria-label="Footer" className="footer-nav">
              <div>
                <p className="text-white/55 type-body">{revised ? "Solutions" : "Services"}</p>
                <ul>
                  <li>
                    <a href={solution || '#cepp'}>{"Early Payment (CEPP)"}</a>
                  </li>
                  <li>
                    <a href={solution + '#how-title'}>{"How it works"}</a>
                  </li>
                  <li>
                    <a href={solution + '#compare-title'}>{"Payment timeline"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-white/55 type-body">{"Built for"}</p>
                <ul>
                  <li>
                    <a href={page ? '/cepp?audience=contractors#audience-title' : '#contractors'}>{"Main contractors"}</a>
                  </li>
                  <li>
                    <a href={page ? '/cepp?audience=suppliers#audience-title' : '#suppliers'}>{revised ? "Suppliers" : "Suppliers & subcontractors"}</a>
                  </li>
                  <li>
                    <a href={page ? '/cepp?audience=partners#audience-title' : '#partners'}>{page ? 'Licensed agents' : 'Financing partners'}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-white/55 type-body">{"Company"}</p>
                <ul>
                  <li>
                    <a href={page ? '/about' : '#about'}>{"About"}</a>
                  </li>
                  <li>
                    <a href={solution + '#safe-title'}>{"Shariah & Compliance"}</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-white/55 type-body">{"Support"}</p>
                <ul>
                  <li>
                    <a href={portalUrl}>Sign in</a>
                  </li>
                  <li>
                    <a href="mailto:hello@siola.co">hello@siola.co</a>
                  </li>
                  <li>
                    <a href={solution + '#faq-title'}>{"FAQ"}</a>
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
