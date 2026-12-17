import { Timeline } from '../components/InvoiceStory';
import PaymentDelays from './PaymentDelays';

export default function Safeguards({ revised, multiPage }) {
  return (
    <section aria-labelledby="safe-title" className="py-20 sm:py-24 lg:py-[120px] bg-paper">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p className="c01-eyebrow">{"Trust and compliance"}</p>
          <h2 id="safe-title" className="type-section lg:col-span-8">
            <span className="line-mask" data-reveal="line">
              <span className="block">{"Built-in"}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{"safeguards."}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{"Four safeguards sit under every invoice, so contractors, suppliers and partners work from the same record."}</p>
        </div>
        <ul data-safeguard-carousel className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          <li data-reveal="true" style={{"--i":"0"}} className="flex flex-col overflow-clip rounded-[20px] bg-white">
            <div className="grid h-[220px] place-items-center bg-mist px-6">
              <div className="w-full max-w-[230px] rounded-[10px] border border-line bg-white p-4 shadow-[0_10px_30px_-18px_rgb(13_13_12/0.3)]">
                <p className="flex items-center gap-2 font-medium type-body">
                  <span aria-hidden="true" className="grid size-7 place-items-center rounded-[6px] bg-ink text-paper">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 1.8 13 3.6v4c0 3.1-2.1 5.4-5 6.6-2.9-1.2-5-3.5-5-6.6v-4L8 1.8Z" />
                      <path d="M5.7 8 7.3 9.6 10.4 6.4" />
                    </svg>
                  </span>
                  {"Programme roles"}
                </p>
                <div className="mt-3 grid gap-2 type-caption">
                  <p className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 font-medium">
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                      </svg>
                      {"Licensed partner"}
                    </span>
                    <span className="text-fog">{"Financing"}</span>
                  </p>
                  <p className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 font-medium">
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                      </svg>
                      {"Siola"}
                    </span>
                    <span className="text-fog">{"Technology"}</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-fog type-caption">{"01"}</p>
              <h3 className="mt-3 font-medium leading-7 tracking-[-0.01em] type-emphasis">{multiPage ? "Financing by licensed partners" : revised ? "Financing by SAMA-licensed partners" : "Licensed partners only"}</h3>
              <p className="mt-2 leading-6 text-graphite type-body">{"Financing is provided and decided by licensed partners. Siola provides the technology."}</p>
            </div>
          </li>
          <li data-reveal="true" style={{"--i":"1"}} className="flex flex-col overflow-clip rounded-[20px] bg-white">
            <div className="grid h-[220px] place-items-center bg-mist px-6">
              <div className="grid justify-items-center font-medium type-caption" aria-hidden="true">
                <span className="rounded-[8px] bg-white px-3 py-2 shadow-[0_6px_16px_-10px_rgb(13_13_12/0.35)]">{multiPage ? "Programme terms" : "Shariah board"}</span>
                <span className="text-fog">{"↓"}</span>
                <span className="rounded-[8px] bg-ink px-4 py-2 text-paper">{multiPage ? "Licensed partner" : "Reviewed"}</span>
                <span className="text-fog">{"↓"}</span>
                <span className="rounded-[8px] bg-white px-3 py-2 shadow-[0_6px_16px_-10px_rgb(13_13_12/0.35)]">{multiPage ? "Financing structure" : "Programme approved"}</span>
              </div>
            </div>
            <div className="p-6">
              <p className="text-fog type-caption">{"02"}</p>
              <h3 className="mt-3 font-medium leading-7 tracking-[-0.01em] type-emphasis">{multiPage ? "Shariah compliance" : "Shariah-compliant"}</h3>
              <p className="mt-2 leading-6 text-graphite type-body">{multiPage ? "Ask about the financing structure and applicable Shariah documentation for your programme." : "Delivered only through partners whose programmes are approved by their own Shariah board."}</p>
            </div>
          </li>
          <li data-reveal="true" style={{"--i":"2"}} className="flex flex-col overflow-clip rounded-[20px] bg-white">
            <div className="grid h-[220px] place-items-center bg-mist px-6">
              <div className="w-full max-w-[230px] rounded-[10px] border border-line bg-white p-4 shadow-[0_10px_30px_-18px_rgb(13_13_12/0.3)]">
                <p className="font-medium type-body">{"Wadi Build Contracting"}</p>
                <p className="mt-1 text-[12px] text-fog">{"CR 1010•••••4 · Riyadh"}</p>
                <div className="mt-3 grid gap-2 type-caption">
                  <p className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 font-medium">
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 14V2.5h7V14M10 6.5h3V14M1.5 14h13M5 5h1M7.5 5h.5M5 7.5h1M7.5 7.5h.5M5 10h1M7.5 10h.5" />
                      </svg>
                      {"Company active"}
                    </span>
                    <span className="text-fog">{!multiPage && "Wathq"}</span>
                  </p>
                  <p className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 font-medium">
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="1.5" y="3" width="13" height="10" rx="1.2" />
                        <circle cx="5.5" cy="7.2" r="1.4" />
                        <path d="M3.4 10.8c.4-1 1.2-1.5 2.1-1.5s1.7.5 2.1 1.5M9.5 6.5h3M9.5 9h2" />
                      </svg>
                      {"Signatory verified"}
                    </span>
                    <span className="text-fog">{!multiPage && "Nafath"}</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-fog type-caption">{"03"}</p>
              <h3 className="mt-3 font-medium leading-7 tracking-[-0.01em] type-emphasis">{"Verified identities"}</h3>
              <p className="mt-2 leading-6 text-graphite type-body">{multiPage ? "Company and signatory checks are part of onboarding." : "Every company is checked with Wathq and every signatory with Nafath before anyone signs."}</p>
            </div>
          </li>
          <li data-reveal="true" style={{"--i":"3"}} className="flex flex-col overflow-clip rounded-[20px] bg-white">
            <div className="grid h-[220px] place-items-center bg-mist px-6">
              <Timeline />
            </div>
            <div className="p-6">
              <p className="text-fog type-caption">{"04"}</p>
              <h3 className="mt-3 font-medium leading-7 tracking-[-0.01em] type-emphasis">{"One audit trail"}</h3>
              <p className="mt-2 leading-6 text-graphite type-body">{"Each approval, signature and payment is timestamped and visible to the parties involved."}</p>
            </div>
          </li>
        </ul>
        {!revised && <PaymentDelays />}
      </div>
    </section>
  );
}
