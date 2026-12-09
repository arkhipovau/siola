import ActionLink from '../components/ActionLink';

export default function PaymentDelays() {
  return (
    <div aria-labelledby="why-band-title" role="region" className="mt-16 lg:mt-24">
      <div>
        <div data-reveal="true" className="on-dark relative overflow-clip rounded-[28px] bg-[#0c1416] px-6 py-14 text-paper sm:px-12 lg:px-16 lg:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[620px] rounded-full bg-[radial-gradient(circle,rgba(25,201,224,0.2),transparent_65%)]" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="sr-only">{"60 to 120 days"}</p>
              <p aria-hidden="true" className="mt-6 font-title text-[clamp(72px,11vw,160px)] font-medium leading-[0.85] tracking-[-0.06em] text-siola-blue">
                <bdi dir="ltr">
                  <span style={{ fontVariantNumeric: "tabular-nums" }}>60</span>–<span style={{ fontVariantNumeric: "tabular-nums" }}>120</span>
                </bdi>
                <span className="c01-stat-unit ml-3 align-top text-[0.3em] tracking-[-0.02em] text-paper">{"days"}</span>
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="c01-eyebrow">Payment delays</p>
              <h2 id="why-band-title" className="type-card">{"That’s how long subcontractors wait for payment. Siola changes that."}</h2>
              <div className="mt-8">
                <ActionLink href="#philosophy">{"Why Siola"}</ActionLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
