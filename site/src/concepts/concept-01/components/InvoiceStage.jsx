import { demoInvoice } from '../demoInvoice';

export default function InvoiceStage({ photo, theme = 'approval', order, play, ...preview }) {
  return (
    <div className="cepp-journey__stage" data-step={theme} data-play={play ? '' : undefined} style={order === undefined ? undefined : { '--step-order': order }}>
      {photo && <img src={`/concept-01/assets/${photo}`} alt="" loading="lazy" className="cepp-journey__photo" />}
      <InvoiceCard {...preview} tone={preview.tone ?? theme} />
    </div>
  );
}

export function InvoiceCard({ id = demoInvoice.id, role, title, summary, fields, result, tone, highlightMotion, transitionFrom }) {
  return (
    <div className="cepp-invoice-preview c01-product-ui" data-tone={tone} data-highlight-motion={highlightMotion}>
      <div className="cepp-invoice-preview__header" data-summary={title ? '' : undefined}>
        {!title && <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="cepp-invoice-preview__icon">
          <path d="M5 2.75h7l3 3.25v11.25H5zM12 2.75V6h3M7.5 9.5h5M7.5 12.5h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>}
        <div>
          <p className="cepp-invoice-preview__id">{title ?? id}</p>
          <p className="cepp-invoice-preview__role">{role}</p>
        </div>
      </div>
      {summary && (
        <div className="cepp-invoice-preview__summary">
          {transitionFrom?.summaryLabel ? (
            <div className="cepp-invoice-preview__summary-label">
              <p className="cepp-invoice-preview__final-label">{summary[0]}</p>
              <p className="cepp-invoice-preview__initial-label" aria-hidden="true">{transitionFrom.summaryLabel}</p>
            </div>
          ) : <p>{summary[0]}</p>}
          <span>{summary[1]}</span>
        </div>
      )}
      <dl className="cepp-invoice-preview__fields">
        {fields.map(([label, value]) => (
          <div key={label} className="cepp-invoice-preview__field">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="cepp-invoice-preview__outcome">
        {transitionFrom && <span className="cepp-invoice-preview__initial" data-tone={transitionFrom.tone} aria-hidden="true">{transitionFrom.result}</span>}
        <span className="cepp-invoice-preview__result">
          {tone === 'payment' && <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3.5 8 3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
          {result}
        </span>
      </div>
    </div>
  );
}
