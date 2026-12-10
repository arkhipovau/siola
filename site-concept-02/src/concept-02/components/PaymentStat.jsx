export default function PaymentStat({ variant, titleId = "why-band-title", href = "#philosophy" }) {
  return (
    <div aria-labelledby={titleId} role="region" className={`c02-payment-stat ${variant || "on-dark"}`} data-reveal={variant ? undefined : "true"}>
      {!variant && <p className="c02-payment-stat__label">Subcontractor payment terms</p>}
      <p className="c02-payment-stat__value">
        <span className="sr-only">{"60 to 120 days"}</span>
        <bdi aria-hidden="true">60–120</bdi>
        <span aria-hidden="true">{"days"}</span>
      </p>
      <div className="stat-copy">
        <h2 id={titleId} className="type-card">{"That’s how long subcontractors wait for payment. Siola changes that."}</h2>
        <a className="btn c02-dark-action" href={href}>
          {"Why Siola"}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
            <path d="M2.5 8h10.5M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </div>
  );
}
