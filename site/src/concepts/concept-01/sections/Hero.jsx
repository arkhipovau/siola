import ActionLink from '../components/ActionLink';

import InvoicePreview from '../components/InvoicePreview';

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative -mt-[76px] bg-white pb-16 pt-[116px] sm:pt-[132px] lg:-mt-[88px] lg:pb-24 lg:pt-[152px]">
      <div className="container-site text-center">
        <p className="c01-eyebrow">{"Built for Saudi Arabia"}</p>
        <h1 id="hero-title" className="type-hero mx-auto max-w-[900px]">
          <span className="line-mask">
            <span className="line-rise" style={{"--i":"0"}}>{"Bridging construction"}</span>
          </span>
          <span className="line-mask">
            <span className="line-rise text-teal" style={{"--i":"1"}}>{"and finance."}</span>
          </span>
        </h1>
        <p className="load-in type-lead mx-auto mt-7 max-w-[640px] text-graphite" style={{"--d":"320"}}>{"Siola connects contractors, suppliers and subcontractors with licensed financing partners. We’re starting with early payment on approved invoices."}</p>
        <div className="load-in action-group mt-9" style={{"--d":"460"}}>
          <ActionLink href="/contact?type=contractor">{"Get started"}</ActionLink>
          <ActionLink href="/suppliers" variant="text">{"I’m a supplier or subcontractor"}</ActionLink>
        </div>
      </div>
      <div className="container-site mt-14 lg:mt-16">
        <InvoicePreview />
      </div>
    </section>
  );
}
