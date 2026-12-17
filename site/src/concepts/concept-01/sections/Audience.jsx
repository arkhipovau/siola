import HomeRoles from './HomeRoles';
import { AgentQueuePreview } from '../components/ProgrammePreviews';
import { RecordCard } from '../components/InvoiceStory';
import ActionLink from '../components/ActionLink';
import { contractorInvitation } from '../contractorInvitation';

export default function Audience({ revised, multiPage, unified }) {
  return (
    <section aria-labelledby="audience-title" className="py-20 sm:py-24 lg:py-[120px] bg-paper">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p className="c01-eyebrow">{"Who it’s for"}</p>
          <h2 id="audience-title" className="type-section lg:col-span-8">
            <span className="line-mask" data-reveal="line">
              <span className="block">{multiPage ? 'Contractors pay on schedule.' : 'Your terms.'}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{multiPage ? 'Suppliers can get paid early.' : 'Their choice.'}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{multiPage ? "When suppliers need cash before an invoice is due, they can request early payment from a licensed agent." : revised ? "The main contractor sets up the programme. Suppliers can request early payment on approved invoices. The contractor keeps its agreed payment terms." : "The main contractor sets up the programme. Its approved suppliers and subcontractors get paid early. Nothing changes in how the contractor pays."}</p>
        </div>
        {unified ? (
          <HomeRoles>
            <AudiencePreview photo="photo-home-contractors.webp" timeline />
            <svg viewBox="0 0 1280 832" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
              <image href="/concept-01/assets/photo-home-suppliers.webp" width="1280" height="832" />
              <image href="/concept-01/assets/cepp-supplier-tablet.svg" x="389" y="124" width="801" height="591" preserveAspectRatio="none" />
            </svg>
            <div className="home-roles__queue"><AgentQueuePreview /></div>
          </HomeRoles>
        ) : (
          <>
            <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
              <ContractorCard revised={revised} multiPage={multiPage} />
              <SupplierCard revised={revised} />
            </div>
            <div id="partners" data-reveal="true" className="mt-6 flex flex-col gap-6 rounded-[20px] bg-mist px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="max-w-[620px]">
                <h3 className="type-card">{multiPage ? "For licensed agents" : "Licensed financier?"}</h3>
                <p className="mt-3 text-graphite type-body">{multiPage ? "Access contractor-approved invoices, review early payment requests and track programme limits, payouts and collections in one place." : "Run your early payment programme on verified, contractor-approved invoices."}</p>
              </div>
              <ActionLink href={multiPage ? '/request-access?role=partner' : 'mailto:hello@siola.co?subject=CEPP%20financing%20partnership'} className="shrink-0 self-start sm:self-auto">Partner with us</ActionLink>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function ContractorCard({ revised, multiPage }) {
  return (
    <article id="contractors" data-reveal="true" style={{"--i":"0"}} className="lift rounded-[20px] border border-line bg-white p-4 sm:p-8">
      <AudiencePreview
        photo="photo-home-contractors.webp"
        view="terms"
      />
      <div className="px-2 pb-2 pt-8 sm:px-0 sm:pb-0 sm:pt-10">
        <h3 className="type-card">{"For main contractors"}</h3>
        <p className="mt-3 text-graphite type-body">{"Same terms. Suppliers paid early."}</p>
        <div className="mt-6">
          <ul className="grid gap-3">
            <li className="flex items-start gap-3 leading-6 type-body">
              <span aria-hidden="true" className="audience-check grid shrink-0 place-items-center text-deep-blue">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <span className="text-ink">{revised ? "Suppliers can request early payment on invoices you approve" : "Suppliers and subcontractors paid early on invoices you approve"}</span>
            </li>
            <li className="flex items-start gap-3 leading-6 type-body">
              <span aria-hidden="true" className="audience-check grid shrink-0 place-items-center text-deep-blue">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <span className="text-ink">{multiPage ? "Pay on the agreed due date" : "Your payment terms and cash flow stay the same"}</span>
            </li>
            <li className="flex items-start gap-3 leading-6 type-body">
              <span aria-hidden="true" className="audience-check grid shrink-0 place-items-center text-deep-blue">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <span className="text-ink">{multiPage ? "Track approvals and upcoming payments in one place" : "One approval per invoice, confirmed with Nafath"}</span>
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <ActionLink href={multiPage ? "/request-access" : "#contact"}>{"Get started"}</ActionLink>
        </div>
      </div>
    </article>
  );
}

function SupplierCard({ revised }) {
  return (
    <article id="suppliers" data-reveal="true" style={{"--i":"1"}} className="lift rounded-[20px] border border-line bg-white p-4 sm:p-8">
      <AudiencePreview
        photo="photo-home-suppliers-ui.webp"
        alt="Siola supplier home on a tablet: amount available for early payment and invoices by status"
        view="supplier"
        showRecord={false}
      />
      <div className="px-2 pb-2 pt-8 sm:px-0 sm:pb-0 sm:pt-10">
        <h3 className="type-card">{revised ? "For suppliers" : "For suppliers and subcontractors"}</h3>
        <p className="mt-3 text-graphite type-body">{revised ? "Choose whether to request early payment on an approved invoice." : "Get paid in days once your contractor approves."}</p>
        <div className="mt-6">
          <ul className="grid gap-3">
            <li className="flex items-start gap-3 leading-6 type-body">
              <span aria-hidden="true" className="audience-check grid shrink-0 place-items-center text-deep-blue">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <span className="text-ink">{revised ? "Choose which eligible invoices to submit" : "Cash in days, not months"}</span>
            </li>
            <li className="flex items-start gap-3 leading-6 type-body">
              <span aria-hidden="true" className="audience-check grid shrink-0 place-items-center text-deep-blue">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <span className="text-ink">{"Review the agent’s terms before you accept"}</span>
            </li>
            <li className="flex items-start gap-3 leading-6 type-body">
              <span aria-hidden="true" className="audience-check grid shrink-0 place-items-center text-deep-blue">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <span className="text-ink">{revised ? "Sign requests and agreements electronically" : "No paperwork on your side"}</span>
            </li>
          </ul>
        </div>
        <div className="mt-8 action-group">
          <ActionLink href={contractorInvitation}>Invite your contractor</ActionLink>
        </div>
      </div>
    </article>
  );
}

function AudiencePreview({ photo, alt = "", view, timeline = false, showRecord = true }) {
  return (
    <div className="relative overflow-clip rounded-[14px] bg-mist c01-audience-preview" style={{ aspectRatio: '1' }}>
      <img src={`/concept-01/assets/${photo}`} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      {timeline ? (
        <div className="contractor-photo-timeline" data-draw="" aria-label="Invoice approved, supplier paid early, contractor pays on the original due date">
          <div className="contractor-photo-timeline__step"><span>Invoice<br />approved</span><i /></div>
          <div className="contractor-photo-timeline__step"><span>Supplier<br />paid early</span><i /></div>
          <div className="contractor-photo-timeline__step"><span>Contractor pays<br />on due date</span><i /></div>
        </div>
      ) : showRecord && (
        <div className="c01-audience-preview__record">
          <RecordCard view={view} />
        </div>
      )}
    </div>
  );
}
