import Audience from './Audience';
import Hero from './Hero';

const invoices = [
  { id: 'INV-0431', supplier: 'Qimma Steel Trading', amount: '1,284,000.00', status: 'Paid early', state: 'paid' },
  { id: 'INV-0432', supplier: 'Bayt Interior Finishes', amount: '412,250.00', status: 'Early payment offer', state: 'offer' },
  { id: 'INV-0433', supplier: 'Qamar Electrical Works', amount: '236,500.00', status: 'Invoice approved', state: 'approved' },
];

export default function DashboardReveal() {
  return (
    <section className="c02-opening-scene" data-expand-scroll aria-labelledby="hero-title">
      <div className="c02-expand-stage" data-expand-stage>
        <div className="c02-opening">
          <Hero />
          <section id="cepp-dashboard" className="c02-dashboard-preview" aria-labelledby="cepp-dashboard-title">
            <div className="c02-dashboard">
              <div className="c02-dashboard-heading">
                <div>
                  <p>Contractor Early Payment Programme</p>
                  <h2 id="cepp-dashboard-title">Invoice dashboard</h2>
                </div>
                <span className="c02-dashboard-example">Example</span>
              </div>
              <table>
                <caption className="sr-only">Example invoices in the early payment programme</caption>
                <thead>
                  <tr>
                    <th scope="col">Supplier</th>
                    <th scope="col">Invoice value</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map(({ id, supplier, amount, status, state }) => (
                    <tr key={id}>
                      <th scope="row">
                        {supplier}
                        <span className="c02-dashboard-invoice">{id}</span>
                      </th>
                      <td><span className="c02-dashboard-amount" dir="ltr">{amount} SAR</span></td>
                      <td><span className="c02-dashboard-status" data-state={state}>{status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="c02-dashboard-note">
                <span>Every invoice.</span>{' '}
                <span>One shared record.</span>{' '}
                <span>From approval</span>{' '}
                <span>to early payment.</span>
              </p>
            </div>
          </section>
        </div>
        <div className="c02-audience-frame">
          <Audience />
        </div>
      </div>
    </section>
  );
}
