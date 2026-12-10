import { RecordCard } from '../components/InvoiceStory';
import ActionLink from '../components/ActionLink';
import { contractorInvitation } from '../contractorInvitation';

export default function Audience({ revised }) {
  return (
    <section aria-labelledby="audience-title" className="py-20 sm:py-24 lg:py-[120px] bg-paper">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p className="c01-eyebrow">{"Who it’s for"}</p>
          <h2 id="audience-title" className="type-section lg:col-span-8">
            <span className="line-mask" data-reveal="line">
              <span className="block">{"Your terms."}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{"Their choice."}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{revised ? "The main contractor sets up the programme. Suppliers can request early payment on approved invoices. The contractor keeps its agreed payment terms." : "The main contractor sets up the programme. Its approved suppliers and subcontractors get paid early. Nothing changes in how the contractor pays."}</p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          <ContractorCard revised={revised} />
          <SupplierCard revised={revised} />
        </div>
        <div id="partners" data-reveal="true" className="mt-6 flex flex-col gap-5 rounded-[16px] bg-mist px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="leading-6 type-body">
            <span className="font-medium">{"Licensed financier?"}</span>
            {" "}
            <span className="text-graphite">{"Run your early payment programme on verified, contractor-approved invoices."}</span>
          </p>
          <ActionLink href="mailto:hello@siola.co?subject=CEPP%20financing%20partnership" className="shrink-0 self-start sm:self-auto">Partner with us</ActionLink>
        </div>
      </div>
    </section>
  );
}

function ContractorCard({ revised }) {
  return (
    <article id="contractors" data-reveal="true" style={{"--i":"0"}} className="lift rounded-[20px] border border-line bg-white p-4 sm:p-8">
      <AudiencePreview
        photo="siola-pin.webp"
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
              <span className="text-ink">{"Your payment terms and cash flow stay the same"}</span>
            </li>
            <li className="flex items-start gap-3 leading-6 type-body">
              <span aria-hidden="true" className="audience-check grid shrink-0 place-items-center text-deep-blue">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <span className="text-ink">{"One approval per invoice, confirmed with Nafath"}</span>
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <ActionLink href="#contact">{"Get started"}</ActionLink>
        </div>
      </div>
    </article>
  );
}

function SupplierCard({ revised }) {
  return (
    <article id="suppliers" data-reveal="true" style={{"--i":"1"}} className="lift rounded-[20px] border border-line bg-white p-4 sm:p-8">
      <AudiencePreview
        photo="siola-tablet.webp"
        view="supplier"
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
              <span className="text-ink">{revised ? "Choose which approved invoices to submit" : "Cash in days, not months"}</span>
            </li>
            <li className="flex items-start gap-3 leading-6 type-body">
              <span aria-hidden="true" className="audience-check grid shrink-0 place-items-center text-deep-blue">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <span className="text-ink">{"The partner’s terms in full before you accept"}</span>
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
        <div className="mt-8">
          <ActionLink href={contractorInvitation}>Invite your contractor</ActionLink>
        </div>
      </div>
    </article>
  );
}

function AudiencePreview({ photo, view }) {
  return (
    <div className="relative overflow-clip rounded-[14px] border border-line bg-mist c01-audience-preview" style={{ aspectRatio: '1' }}>
      <img src={`/concept-01/assets/${photo}`} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="c01-audience-preview__record">
        <RecordCard view={view} />
      </div>
    </div>
  );
}
