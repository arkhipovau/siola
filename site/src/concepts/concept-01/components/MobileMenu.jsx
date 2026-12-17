import { portalUrl } from '../portal';
const getGroups = (revised, page) => [
  [
    ['Early Payment', page ? '/cepp' : '#cepp'],
    ...(!page ? [['How it works', '#how-title'], ['Payment timeline', '#compare-title']] : []),
  ],
  [
    ['Main contractors', page ? '/cepp?audience=contractors#audience-title' : '#contractors'],
    [revised ? 'Suppliers' : 'Suppliers & subcontractors', page ? '/cepp?audience=suppliers#audience-title' : '#suppliers'],
    [page ? 'Licensed agents' : 'Financing partners', page ? '/cepp?audience=partners#audience-title' : '#partners'],
  ],
  [
    ['About', page ? '/about' : '#about'],
    ['Contact', page ? '/contact' : '#contact'],
  ],
];

export default function MobileMenu({ revised, page }) {
  let index = 0;

  const closeButton = (
    <button className="c01-overlay__close" type="button" aria-label="Close menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>
  );

  return (
    <div id="concept-menu" className={`c01-overlay${page ? " site-overlay" : ""}`} data-open="false" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Navigation" inert>
      {page ? (
        <div className="site-overlay__header container-site">
          {closeButton}
          <a href="/" aria-label="Siola home"><img src="/concept-01/Siolalogo.svg" alt="" /></a>
        </div>
      ) : closeButton}
      <div className="c01-overlay__body">
        {getGroups(revised, page).map((links, group) => (
          <div key={links[0][0]} className="c01-overlay__group-wrap">
            {group > 0 && <div className="c01-overlay__divider c01-overlay__item" style={{ '--i': index++ }} />}
            <div className="c01-overlay__group">
              {revised && group === 0 && <span className="c01-overlay__label c01-overlay__item" style={{ '--i': index++ }}>Solutions</span>}
              {group === 1 && <span className="c01-overlay__label c01-overlay__item" style={{ '--i': index++ }}>Built for</span>}
              {links.map(([label, href]) => (
                <a
                  key={label}
                  className={group === 0 ? 'c01-overlay__link c01-overlay__item' : 'c01-overlay__link c01-overlay__link--small c01-overlay__item'}
                  style={{ '--i': index++ }}
                  href={page && group < 2 && href.startsWith('#') ? '/cepp' + href : href}
                >
                  {label}
                </a>
              ))}
              {page && group === 0 && (
                <p className="site-overlay__coming c01-overlay__item" style={{ '--i': index++ }}>
                  More solutions coming soon
                </p>
              )}
            </div>
          </div>
        ))}
        {page ? (
          <div className="site-overlay__actions c01-overlay__item" style={{ '--i': index }}>
            <a className="site-overlay__signin" href={portalUrl} data-portal="">Sign in</a>
            <a className="c01-overlay__cta" href="/request-access">Get started</a>
          </div>
        ) : <a className="c01-overlay__cta c01-overlay__item" style={{ '--i': index }} href="#contact">Get started</a>}
      </div>
    </div>
  );
}
