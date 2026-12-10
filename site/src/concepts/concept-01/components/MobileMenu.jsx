const getGroups = revised => [
  [
    ['Early Payment', '#cepp'],
    ['How it works', '#how-title'],
    ['Payment timeline', '#compare-title'],
  ],
  [
    ['Main contractors', '#contractors'],
    [revised ? 'Suppliers' : 'Suppliers & subcontractors', '#suppliers'],
    ['Financing partners', '#partners'],
  ],
  [
    ['About', '#about'],
    ['Contact', '#contact'],
  ],
];

export default function MobileMenu({ revised }) {
  let index = 0;

  return (
    <div id="concept-menu" className="c01-overlay" data-open="false" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Navigation" inert>
      <button className="c01-overlay__close" type="button" aria-label="Close menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
      <div className="c01-overlay__body">
        {getGroups(revised).map((links, group) => (
          <div key={links[0][0]} className="c01-overlay__group-wrap">
            {group > 0 && <div className="c01-overlay__divider c01-overlay__item" style={{ '--i': index++ }} />}
            <div className="c01-overlay__group">
              {revised && group === 0 && <span className="c01-overlay__label c01-overlay__item" style={{ '--i': index++ }}>Solutions</span>}
              {group === 1 && <span className="c01-overlay__label c01-overlay__item" style={{ '--i': index++ }}>Built for</span>}
              {links.map(([label, href]) => (
                <a
                  key={href}
                  className={group === 0 ? 'c01-overlay__link c01-overlay__item' : 'c01-overlay__link c01-overlay__link--small c01-overlay__item'}
                  style={{ '--i': index++ }}
                  href={href}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        ))}
        <a className="c01-overlay__cta c01-overlay__item" style={{ '--i': index }} href="#contact">Get started</a>
      </div>
    </div>
  );
}
