'use client';

import { useEffect, useRef } from 'react';
import useAutoAdvance from '../useAutoAdvance';
import ScrollableTabs from '../components/ScrollableTabs';
import InvoiceStage, { InvoiceCard } from '../components/InvoiceStage';
import { invoicePreviews } from '../demoInvoice';
import { WorkflowPreview } from '../components/ProgrammePreviews';

const steps = [
  {
    ...invoicePreviews.approval,
    key: 'approval',
    label: 'Approval',
    title: 'Approve the invoice',
    description: 'The contractor confirms the invoice and its original due date.',
    photo: 'photo-cepp-step.webp',
  },
  {
    ...invoicePreviews.request,
    key: 'request',
    label: 'Request',
    title: 'Request early payment',
    description: 'The supplier reviews the early payment, the balance due later and the agent’s cost before submitting a request.',
    photo: 'photo-cepp-step-request.webp',
  },
  {
    ...invoicePreviews.payout,
    key: 'payment',
    label: 'Payment',
    title: 'Record the payout',
    description: 'The licensed agent reviews the request. If approved, the agent pays the supplier and records the transfer.',
    photo: 'photo-cepp-step-payout.webp',
  },
];

const detailedSteps = [...steps, {
  ...invoicePreviews.settlement,
  key: 'settlement',
  label: 'Collection',
  photo: 'photo-cepp-step-settle.webp',
  title: 'Confirm collection',
  description: 'The contractor pays the agent. One reviewer records receipt and another checks the bank reference before repayment to the funder.',
}];

export default function InvoiceJourney({ single = false, detailed = false }) {
  const listRef = useRef(null);

  useEffect(() => {
    if (single || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const visibilityThreshold = 0.45;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < visibilityThreshold) continue;
        entry.target.dataset.play = '';
        observer.unobserve(entry.target);
      }
    }, { threshold: visibilityThreshold });

    listRef.current.querySelectorAll('.cepp-journey__stage').forEach(stage => observer.observe(stage));
    return () => observer.disconnect();
  }, [single]);

  if (single) return detailed ? <DetailedInvoiceJourney /> : <SingleInvoiceJourney />;

  return (
    <section aria-labelledby="how-title" className="cepp-story bg-paper">
      <div className="container-site">
        <div className="cepp-story__intro">
          <p className="c01-eyebrow">How it works</p>
          <h2 id="how-title" className="type-section">Follow one invoice.</h2>
          <p className="type-lead text-graphite">See what the contractor, supplier and licensed agent each do.</p>
        </div>
        <ol ref={listRef} className="cepp-journey" aria-label="Illustrative early payment journey">
          {steps.map(({ key, title, description, ...preview }, index) => (
            <li key={key} className="cepp-journey__step">
              <InvoiceStage {...preview} theme={key} order={index} />
              <h3 className="type-emphasis">{title}</h3>
              <p className="type-body text-graphite">{description}</p>
            </li>
          ))}
        </ol>
        <p className="cepp-story__settlement type-body text-graphite"><strong>On the original due date</strong> the contractor pays the licensed agent. The agent records receipt and repays the funder.</p>
      </div>
    </section>
  );
}

function DetailedInvoiceJourney() {
  const { selected, playing, controls, choose, pause } = useAutoAdvance(detailedSteps.length);
  const current = detailedSteps[selected];

  return (
    <section aria-labelledby="how-title" className="cepp-story cepp-walkthrough bg-paper">
      <div className="container-site">
        <div className="cepp-story__intro">
          <p className="c01-eyebrow">How it works</p>
          <h2 id="how-title" className="type-section">Follow one invoice.</h2>
          <p className="type-lead text-graphite">From contractor approval to early payment and the final check by a second reviewer.</p>
        </div>
        <div className="cepp-detailed-flow" {...controls}>
          <ScrollableTabs selected={selected} onInteract={pause} className="cepp-detailed-flow__steps" role="group" aria-label="Invoice steps">
            {detailedSteps.map((step, index) => (
              <button type="button" key={step.key} data-step={step.key} aria-label={step.title}
                aria-pressed={selected === index} aria-controls="cepp-detailed-step" onClick={() => choose(index)}>
                <span className="cepp-detailed-flow__label">{step.label}</span>
                <span className="cepp-detailed-flow__step-copy">
                  {step.title}
                  {selected === index && <span className="cepp-detailed-flow__description">{step.description}</span>}
                </span>
              </button>
            ))}
          </ScrollableTabs>
          <div id="cepp-detailed-step" className="cepp-detailed-flow__detail" aria-live={playing ? 'off' : 'polite'}>
            <div className="cepp-detailed-flow__mobile">
              <h3 className="type-card">{current.title}</h3>
              <p className="type-body">{current.description}</p>
            </div>
            <div className="cepp-workflow-demo">
              {detailedSteps.map(({ key, photo }) => (
                <div key={key} className="cepp-workflow-slide" aria-hidden={key !== current.key}>
                  <img className="cepp-workflow-photo" src={`/concept-01/assets/${photo}`} alt="" loading="lazy" />
                  <div className="cepp-workflow-ui"><WorkflowPreview step={key} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SingleInvoiceJourney() {
  const { selected, playing, controls, choose, pause } = useAutoAdvance(steps.length, 4200);
  const { key, role, title, description, ...preview } = steps[selected];

  return (
    <section aria-labelledby="how-title" className="cepp-story bg-paper">
      <div className="container-site">
        <div className="cepp-story__intro">
          <p className="c01-eyebrow">How it works</p>
          <h2 id="how-title" className="type-section">Follow one invoice.</h2>
          <p className="type-lead text-graphite">An illustrative journey from contractor approval to early payment.</p>
        </div>
        <div className="home-invoice-flow" {...controls}>
          <ScrollableTabs selected={selected} onInteract={pause} className="c01-step-tabs home-invoice-flow__controls" role="group" aria-label="Invoice steps">
            {steps.map(({ label }, index) => (
              <button key={label} type="button" aria-pressed={selected === index} aria-controls="home-invoice-step" onClick={() => choose(index)}>{label}</button>
            ))}
          </ScrollableTabs>
          <div id="home-invoice-step" className="home-invoice-flow__panel" aria-live={playing ? 'off' : 'polite'}>
            <div key={key} className="home-invoice-flow__preview">
              <InvoiceCard role={role} {...preview} />
            </div>
            <div className="home-invoice-flow__copy">
              <p className="type-caption">{role}</p>
              <h3 className="type-t3">{title}</h3>
              <p className="type-body">{description}</p>
              {key === 'payment' && <p className="home-invoice-flow__note type-caption">On the due date, the contractor pays the agent, who repays the funder.</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
