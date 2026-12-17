'use client';

import { useEffect, useRef } from 'react';
import { demoInvoice, invoiceAmounts } from '../demoInvoice';

const invoice = demoInvoice;

function Screen({ title, role, children, compact = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const screen = ref.current;
    if (!screen || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      screen.dataset.play = '';
      observer.disconnect();
    }, { threshold: .2 });
    observer.observe(screen);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`programme-screen c01-product-ui${compact ? ' programme-screen--compact' : ''}`}>
      <div className="programme-screen__header">
        <img src="/concept-01/assets/siola-symbol.svg" width="16" height="16" alt="Siola" />
        <span>{role}</span>
      </div>
      <div className="programme-screen__content">
        <p className="programme-screen__title">{title}</p>
        {children}
      </div>
    </div>
  );
}

function Status({ children, tone = 'neutral' }) {
  return <span className="programme-status" data-tone={tone}>{children}</span>;
}

function StatusChange({ initial, final, initialTone = 'neutral', finalTone = 'payment', delay = '1s' }) {
  return (
    <span className="programme-status-change" style={{ '--status-delay': delay }}>
      <span className="programme-status-change__initial" aria-hidden="true"><Status tone={initialTone}>{initial}</Status></span>
      <span className="programme-status-change__final"><Status tone={finalTone}>{final}</Status></span>
    </span>
  );
}

function Money({ label, amount }) {
  return <div className="programme-money"><span>{label}</span><strong>{amount}</strong></div>;
}

function Detail({ label, value }) {
  return <div className="programme-detail"><dt>{label}</dt><dd>{value}</dd></div>;
}

function ApprovalPreview() {
  return (
    <Screen title="Invoices" role="Main contractor">
      <div className="programme-screen__context"><span>All invoices</span><span>Pending approval</span><span>Approved</span></div>
      <div className="programme-panel">
        <div className="programme-panel__heading">
          <div><strong>{invoice.id}</strong><small>Example supplier · Tower project</small></div>
          <StatusChange initial="Pending approval" final="Approved" initialTone="request" finalTone="approval" />
        </div>
        <div className="programme-metrics">
          <Money label="Invoice value" amount={invoice.amount} />
          <Money label="Original due date" amount={invoice.dueDate} />
        </div>
        <dl className="programme-details">
          <Detail label="Supplier" value="Example supplier" />
          <Detail label="Programme" value="Tower project" />
        </dl>
        <div className="programme-panel__footer"><Status tone="approval">Original payment terms</Status></div>
      </div>
    </Screen>
  );
}

function RequestPreview() {
  return (
    <Screen title="Request early payment" role="Supplier">
      <div className="programme-panel">
        <div className="programme-panel__heading">
          <div><strong>{invoice.id}</strong><small>Example contractor · Tower project</small></div>
          <StatusChange initial="Available" final="Requested" initialTone="approval" finalTone="request" delay="1.3s" />
        </div>
        <div className="programme-screen__offer">
          <Money label="You get early" amount={invoice.earlyPayment} />
          <div className="programme-offer-bar" aria-hidden="true" style={{
            gridTemplateColumns: [invoiceAmounts.earlyPayment, invoiceAmounts.balance, invoiceAmounts.cost].map(value => value + 'fr').join(' '),
          }}><span /><span /><span /></div>
          <div className="programme-offer-legend">
            <span><i /> Early payment</span><span><i /> Balance later</span><span><i /> Agent cost</span>
          </div>
        </div>
        <dl className="programme-details">
          <Detail label="Invoice value" value={invoice.amount} />
          <Detail label="Balance later" value={invoice.balance} />
          <Detail label="Agent cost" value={invoice.cost} />
          <Detail label="Original due date" value={invoice.dueDate} />
        </dl>
      </div>
    </Screen>
  );
}

function PayoutPreview() {
  return (
    <Screen title="Payouts" role="Licensed agent">
      <div className="programme-panel">
        <div className="programme-panel__heading">
          <div><strong>{invoice.id}</strong><small>Example supplier · Tower project</small></div>
          <StatusChange initial="Approved" initialTone="approval" final="Paid" />
        </div>
        <Money label="Supplier payout" amount={invoice.earlyPayment} />
        <dl className="programme-details">
          <Detail label="Financed amount" value={invoice.financed} />
          <Detail label="Agent cost" value={invoice.cost} />
        </dl>
      </div>
    </Screen>
  );
}

function CollectionPreview() {
  const reference = 'TRX-0431';
  return (
    <div className="programme-review">
      <Screen title="Record receipt" role="Agent · First reviewer">
        <div className="programme-panel">
          <div className="programme-panel__heading">
            <strong>{invoice.id}</strong>
            <StatusChange initial="Payment sent" final="Recorded" delay=".8s" />
          </div>
          <Money label="Received from contractor" amount={invoice.amount} />
          <dl className="programme-details">
            <Detail label="Bank reference" value={reference} />
          </dl>
        </div>
      </Screen>
      <Screen title="Verify receipt" role="Agent · Second reviewer">
        <div className="programme-panel">
          <div className="programme-panel__heading">
            <strong>{invoice.id}</strong>
            <StatusChange initial="Awaiting review" final="Confirmed" initialTone="request" delay="2s" />
          </div>
          <dl className="programme-details">
            <Detail label="Bank reference" value={reference} />
          </dl>
          <StatusChange initial="Check against bank record" final="Ready for funder repayment" finalTone="approval" delay="2s" />
        </div>
      </Screen>
    </div>
  );
}

const previews = {
  approval: ApprovalPreview,
  request: RequestPreview,
  payment: PayoutPreview,
  settlement: CollectionPreview,
};

export function WorkflowPreview({ step }) {
  const Preview = previews[step];
  return <Preview />;
}

// Values and states are drawn from the December 17 anonymized external portal demo.
export function AgentQueuePreview() {
  const tasks = [
    ['4 requests', '2 approved', 'SAR 1,315,504.64', 'Approve and pay', 'approval'],
    ['3 payments to confirm', '1 marked as sent', 'SAR 1,903,300', 'Confirm', 'neutral'],
    ['2 held', 'Bank account verification', 'SAR 288,618.54', 'Open', 'request'],
  ];
  return (
    <Screen title="Needs you" role="Licensed agent" compact>
      <div className="programme-panel programme-panel--table">
        {tasks.map(([label, detail, amount, action, tone], index) => (
          <div className="programme-queue-row" data-highlight={tone} style={{ '--row-delay': `${index * .45}s` }} key={label}>
            <strong>{label}</strong><strong>{amount}</strong>
            <small>{detail}</small><Status tone={tone}>{action}</Status>
          </div>
        ))}
      </div>
      <div className="programme-alert">
        <span aria-hidden="true">!</span>
        <div><strong>Bank account to verify</strong><small>Check the supplier’s bank details before releasing payment.</small></div>
      </div>
    </Screen>
  );
}

export function ProjectPaymentsPreview() {
  const projectValues = [
    { label: 'Tower project', amount: 'SAR 1,155,600', share: '54%' },
    { label: 'Logistics park', amount: 'SAR 2,140,000', share: '100%' },
  ];
  return (
    <Screen title="Payments due" role="Main contractor" compact>
      <div className="programme-metrics">
        <Money label="Total due" amount="SAR 5,530,100" />
        <Money label="Available limit" amount="SAR 19,505,665" />
      </div>
      <div className="programme-panel programme-project-chart">
        <strong>Example invoice values by project</strong>
        {projectValues.map((project, index) => (
          <div className="programme-project-chart__item" key={project.label} style={{ '--bar-delay': `${index * .35}s` }}>
            <div><span>{project.label}</span><strong>{project.amount}</strong></div>
            <div className="programme-project-chart__track"><span style={{ width: project.share }} /></div>
          </div>
        ))}
      </div>
    </Screen>
  );
}

export function SupplierInvoicesPreview() {
  return (
    <Screen title="Available for early payment" role="Supplier" compact>
      <div className="programme-panel">
        <Money label="Today" amount="SAR 559,355.42" />
        <dl className="programme-details">
          <Detail label="Balance later" value="SAR 249,787.50" />
          <Detail label="INV-0444" value="SAR 294,395.45" />
          <Detail label="INV-0450" value="SAR 264,959.97" />
        </dl>
        <div className="programme-panel__footer"><Status tone="approval">Request early payment (2)</Status></div>
      </div>
    </Screen>
  );
}
