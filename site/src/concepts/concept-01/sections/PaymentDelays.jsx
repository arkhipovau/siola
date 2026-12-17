import ActionLink from '../components/ActionLink';

export default function PaymentDelays() {
  return (
    <div aria-labelledby="why-band-title" role="region" className="c01-delay" data-reveal="true">
      <p className="c01-delay__label">Payment delays</p>
      <p className="sr-only">60 to 120 days</p>
      <p className="c01-delay__number" aria-hidden="true">
        <bdi dir="ltr">60–120</bdi><span>days</span>
      </p>
      <div className="c01-delay__rule" aria-hidden="true">
        {Array.from({ length: 61 }, (_, index) => <i key={index} />)}
      </div>
      <div className="c01-delay__copy">
        <h2 id="why-band-title" className="type-card">That’s how long subcontractors wait for payment. Siola changes that.</h2>
        <ActionLink href="#philosophy">Why Siola</ActionLink>
      </div>
    </div>
  );
}
