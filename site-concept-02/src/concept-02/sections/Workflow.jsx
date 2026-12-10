import { RecordCard } from '../components/InvoiceStory';
import WorkflowSteps from '../components/WorkflowSteps';

export default function Workflow() {
  return (
    <section aria-labelledby="how-title" className="py-20 sm:py-24 lg:py-[120px] bg-paper">
      <div className="container-site">
        <div className="c02-section-intro c02-section-intro--centered">
          <h2 id="how-title" className="type-section">
            <span className="line-mask" data-reveal="line">
              <span className="block">{"One invoice,"}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{"three steps."}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead text-graphite">{"Three steps on one shared record. The contractor approves, the supplier requests, and a licensed partner pays early."}</p>
        </div>
        <InvoiceWorkflow />
      </div>
    </section>
  );
}

function ApprovalPanel() {
  return (
    <>
      <h3 className="type-t3">{"The contractor approves the invoice"}</h3>
      <p className="mt-3 text-[16px] leading-6 text-graphite">{"Wadi Build signs the invoice list. Once uploaded, the approved invoice appears in Siola."}</p>
      <div className="c02-workflow-preview mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
        <RecordCard view="approval" />
      </div>
    </>
  );
}

function RequestPanel() {
  return (
    <>
      <h3 className="type-t3">{"The supplier or subcontractor requests early payment"}</h3>
      <p className="mt-3 text-[16px] leading-6 text-graphite">{"Qimma Steel reviews the terms, requests early payment and signs the assignment of proceeds."}</p>
      <div className="c02-workflow-preview mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
        <RecordCard view="request" />
      </div>
    </>
  );
}

function PaymentPanel() {
  return (
    <>
      <h3 className="type-t3">{"A licensed partner pays early"}</h3>
      <p className="mt-3 text-[16px] leading-6 text-graphite">{"The partner pays the supplier in days. The contractor still pays on its usual terms."}</p>
      <div className="c02-workflow-preview mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
        <RecordCard view="payment" />
      </div>
    </>
  );
}

function InvoiceWorkflow() {
  return (
    <WorkflowSteps steps={[
      { label: 'Approval', panel: <ApprovalPanel /> },
      { label: 'Request', panel: <RequestPanel /> },
      { label: 'Payment', panel: <PaymentPanel /> },
    ]} />
  );
}
