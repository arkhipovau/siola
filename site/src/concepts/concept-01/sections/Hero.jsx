import ActionLink from '../components/ActionLink';

export default function Hero({ revised, compactCover }) {
  return (
    <section aria-labelledby="hero-title" className={`relative -mt-[76px] bg-white pb-16 pt-[116px] sm:pt-[132px] lg:-mt-[88px] lg:pb-24 lg:pt-[152px]${compactCover ? ' home-cover' : ''}`}>
      <div className="container-site text-center">
        <p className="c01-eyebrow">{"Built for Saudi Arabia"}</p>
        <h1 id="hero-title" className="type-hero mx-auto max-w-[900px]">
          <span className="line-mask">
            <span className="line-rise" style={{"--i":"0"}}>{"We build software"}</span>
          </span>{" "}
          <span className="line-mask">
            <span className="line-rise text-teal" style={{"--i":"1"}}>{"for construction"}</span>
          </span>
        </h1>
        <p className="load-in type-lead mx-auto mt-7 max-w-[640px] text-graphite" style={{"--d":"320"}}>{revised ? "With Siola’s first product, suppliers can get paid early on approved invoices. Contractors keep their original payment dates." : "Siola connects contractors, suppliers and subcontractors with licensed financing partners. We’re starting with early payment on approved invoices."}</p>
        <div className="load-in action-group mt-9" style={{"--d":"460"}}>
          <ActionLink href={compactCover ? "/request-access" : "#contact"}>{"Get started"}</ActionLink>
          <ActionLink href={compactCover ? "/cepp?audience=suppliers#audience-title" : "#suppliers"} variant="text">{revised ? "I’m a supplier" : "I’m a supplier or subcontractor"}</ActionLink>
        </div>
      </div>
    </section>
  );
}
