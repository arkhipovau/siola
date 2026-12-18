import ActionLink from '../components/ActionLink';
import InvoicePreview from '../components/InvoicePreview';
import DashboardScene from '../components/DashboardScene';

export default function Product({ revised, siteHome }) {
  return (
    <section id="cepp" aria-labelledby="cepp-title" className={siteHome ? 'home-product bg-white' : 'bg-white'}>
      <div className="container-site">
        <div className="c01-product-frame">
          {siteHome ? (
            <div className="stage-in home-product-visual">
              <DashboardScene />
            </div>
          ) : <InvoicePreview />}
          <div className="c01-product-disclosure">
            <button type="button" aria-haspopup="dialog" aria-controls="cepp-dialog">
              {siteHome ? (
                <>
                  <span className="home-product__name">Contractor Early Payment Programme</span>
                  <span className="home-product__short-name">Our first product · CEPP</span>
                </>
              ) : <span>{revised ? 'Our first solution' : 'Our first product'}</span>}
              <svg className="c01-product-disclosure__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 8h8M8 4v8" />
              </svg>
            </button>
          </div>
          <dialog id="cepp-dialog" aria-labelledby="cepp-title" data-lenis-prevent="">
            <div className="c01-product-summary">
              <button type="button" className="c01-product-close" aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
              <div>
                <h2 id="cepp-title" className="type-card">Contractor Early Payment Programme</h2>
                <p className="type-body text-graphite">Suppliers are paid early on approved invoices by a licensed agent. The contractor keeps the same payment terms.</p>
              </div>
              <div className="action-group">
                <ActionLink href={siteHome ? "/contact?topic=demo" : "mailto:hello@siola.co?subject=CEPP%20demo%20request"}>Request a demo</ActionLink>
                <ActionLink href={siteHome ? '/cepp' : '#how-title'} variant="text">{siteHome ? 'Explore CEPP' : 'How it works'}</ActionLink>
              </div>
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
}
