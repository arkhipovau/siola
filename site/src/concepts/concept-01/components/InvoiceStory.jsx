import './invoice-story.css';

// Fixed artwork from scripts/invoice-art.py. Keep the product layout intact.
const frames = {
  approval: ['qimma-approval', 415, 82, 'Wadi Build approved INV-0431 on 29 October 2026.'],
  request: ['qimma-request', 450, 205, 'Qimma Steel requested early payment on 30 October. Siola notified Lendo of the assignment.'],
  payment: ['wadi-payment', 640, 331, 'INV-0431 · Paid early by Lendo. Wadi Build owes SAR 1,155,600 on 13 February 2027.'],
  terms: ['wadi-breakdown', 576, 207, 'Wadi Build pays SAR 1,155,600 to Lendo on 13 February 2027.'],
  supplier: ['qimma-paid', 576, 222, 'Qimma Steel payment history. Lendo paid early on 16 November 2026 after notification of assignment.'],
  history: ['qimma-history', 576, 355, 'INV-0431 was approved, requested for early payment, assigned to Lendo and paid early on 16 November.'],
  register: ['wadi-invoices', 1620, 822, 'Wadi Build invoices. Qimma Steel INV-0431 is marked Paid early.'],
};

export function RecordCard({ view }) {
  const [file, width, height, alt] = frames[view];
  return (
    <img className={'si-shot si-' + view} draggable={false}
      src={`/concept-01/assets/${file}.svg`} width={width} height={height} alt={alt} />
  );
}

export function Timeline() {
  return <RecordCard view="history" />;
}

export default function Register() {
  return <div className="si-demo"><RecordCard view="register" /></div>;
}
