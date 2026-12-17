import { InvoiceCard } from '../components/InvoiceStage';
import { invoicePreviews } from '../demoInvoice';
import { RecordCard } from '../components/InvoiceStory';
import BrandPictogram from '../components/BrandPictogram';
export default function Highlights({ revised, unified }) {
  return (
    <section aria-labelledby="bento-title" className="py-20 sm:py-24 lg:py-[120px] bg-white">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p className="c01-eyebrow">{"Early Payment"}</p>
          <h2 id="bento-title" className="type-section c01-benefit-title lg:col-span-8" data-reveal="true">
            <span>Suppliers get paid</span>{' '}
            <span className="sr-only">sooner</span>
            <span className="c01-benefit-pill" aria-hidden="true">
              <span>sooner</span>
              <span>{revised ? "early" : "in days"}</span>
              <span>ahead of time</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{"Every invoice: approved, verified, recorded. Licensed agents review early payment requests."}</p>
        </div>
        <div className="mt-14 c01-highlights lg:mt-16">
          <PaidInDaysCard revised={revised} unified={unified} />
          <VerificationCard unified={unified} />
          <ContractorTermsCard unified={unified} />
          <OfferTermsCard unified={unified} />
        </div>
      </div>
    </section>
  );
}

function PaidInDaysCard({ revised, unified }) {
  return (
    <article data-reveal="true" className="on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-mist p-6 text-paper sm:p-8">
      <div className="relative">
        <h3 className="type-t3">{revised ? "Early payment on demand" : "Paid in days"}</h3>
        <p className="mt-3 max-w-[400px] leading-6 text-white/80 type-body">{revised ? "The supplier chooses which approved invoices to submit for early payment. The contractor pays on the agreed date." : "Funds reach the supplier within days of approval, not months. The contractor’s payment date stays the same."}</p>
        {unified ? <InvoiceCard {...invoicePreviews.supplierPaid} highlightMotion="status" transitionFrom={{ summaryLabel: "You get early", result: "Requested", tone: "request" }} /> : <RecordCard view="payment" />}
      </div>
    </article>
  );
}

function VerificationCard({ unified }) {
  return (
    <article data-reveal="true" style={{"--i":"1"}} className="on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-night p-6 text-paper sm:p-8">
      <h3 className="type-t3">{"Verified before financing"}</h3>
      <p className="mt-3 max-w-[380px] leading-6 text-white/75 type-body">{"Company and signatory details are checked as part of the programme onboarding."}</p>
      {unified ? (
        <div className="c01-verification-visual">
          <BrandPictogram name="verificationWide" className="c01-verification-symbol" />
          <ul className="c01-verification-statuses">
            {['Company verified', 'Signatory confirmed', 'Invoice approved'].map(label => (
              <li key={label}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" /></svg>
                {label}
              </li>
            ))}
          </ul>
        </div>
      ) : (
      <div className="relative mx-auto mt-8 w-[210px] text-white/85 sm:mt-6 sm:w-[250px]">
          <svg viewBox="0 0 244 244" className="w-full" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
              <rect x="8.83" y="8.83" width="226.33" height="226.33" rx="19.5" />
              <rect x="28.35" y="28.35" width="187.29" height="187.29" rx="13" />
              <rect x="3.14" y="57.63" width="9.99" height="24.63" rx="3.25" />
              <rect x="3.14" y="163.37" width="9.99" height="24.63" rx="3.25" />
              <circle cx="45.54" cy="45.54" r="2.55" />
              <circle cx="198.45" cy="45.54" r="2.55" />
              <circle cx="45.54" cy="198.45" r="2.55" />
              <circle cx="198.45" cy="198.45" r="2.55" />
            </g>
            <g className="dial-turn" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
              <circle cx="122" cy="122" r="60.3" />
              <circle cx="122" cy="122" r="38.34" />
              <path d="M161.04 122H183M61 122H82.96M122 161.04V183M122 61V82.96" />
              <path d="M149.61 149.61L165.14 165.14M94.4 149.61L78.87 165.14M94.4 94.4L78.87 78.87M149.61 94.4L165.14 78.87" />
            </g>
            <circle cx="122" cy="122" r="11.39" fill="#19C9E0" />
          </svg>
        <span data-reveal="scale" style={{"--i":"4"}} className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 font-medium text-paper backdrop-blur -right-6 top-2 sm:-right-24 sm:top-6 type-caption">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Company verified"}
        </span>
        <span data-reveal="scale" style={{"--i":"5"}} className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 font-medium text-paper backdrop-blur -left-6 top-[92px] sm:-left-28 sm:top-[110px] type-caption">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Signatory confirmed"}
        </span>
        <span data-reveal="scale" style={{"--i":"6"}} className="absolute inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#1b1b19]/90 px-3.5 py-2 font-medium text-paper backdrop-blur -right-6 bottom-1 sm:-right-20 sm:bottom-3 type-caption">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-siola-blue">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          {"Invoice approved"}
        </span>
      </div>
      )}
    </article>
  );
}

function ContractorTermsCard({ unified }) {
  return (
    <article data-reveal="true" className="on-dark relative min-h-[440px] overflow-clip rounded-[20px] bg-sea p-6 text-paper sm:p-8">
      <div aria-hidden="true" className="absolute right-4 top-6 h-[56%] text-white/80 [--illo-fill:#072f36] sm:right-8">
        <svg viewBox="0 0 300.667 244.292" className="h-full w-auto" aria-hidden="true">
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
      {unified ? <InvoiceCard {...invoicePreviews.buyerAudience} highlightMotion="status" result="Approved" tone="approval" transitionFrom={{ result: "Approve", tone: "action" }} /> : <RecordCard view="approval" />}
      <div className="relative mt-10 sm:absolute sm:inset-x-8 sm:bottom-8 sm:mt-0">
        <h3 className="type-t3">{"One approval from the contractor"}</h3>
        <p className="mt-3 max-w-[440px] leading-6 text-white/80 type-body">{unified ? "The contractor approves the invoice. If eligible, the supplier can request early payment." : "Wadi Build signs the invoice list once. The supplier can then request early payment."}</p>
      </div>
    </article>
  );
}

function OfferTermsCard({ unified }) {
  return (
    <article data-reveal="true" style={{"--i":"1"}} className="relative min-h-[440px] overflow-clip rounded-[20px] bg-sky p-6 sm:p-8">
      <h3 className="type-t3">{"Payment breakdown"}</h3>
      <p className="mt-3 max-w-[380px] leading-6 text-graphite type-body">{"The contractor sees how much is due, who to pay and when."}</p>
      {unified ? <InvoiceCard {...invoicePreviews.breakdown} highlightMotion="breakdown" /> : <RecordCard view="terms" />}
    </article>
  );
}
