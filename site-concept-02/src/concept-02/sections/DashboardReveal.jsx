const invoices = [
  { id: 'INV-0431', supplier: 'Qimma Steel Trading', amount: '1,284,000.00', status: 'Paid early', state: 'paid' },
  { id: 'INV-0432', supplier: 'Bayt Interior Finishes', amount: '412,250.00', status: 'Early payment offer', state: 'offer' },
  { id: 'INV-0433', supplier: 'Qamar Electrical Works', amount: '236,500.00', status: 'Invoice approved', state: 'approved' },
];

export default function DashboardReveal() {
  return (
    <section id="cepp-dashboard" data-expand-scroll aria-labelledby="cepp-dashboard-title">
      <div className="c02-expand-stage" data-expand-stage>
        <div className="c02-expand-row" aria-hidden="true">
          <div className="c02-expand-side">
            <img src="/concept-02/assets/contractors-crane.webp" alt="" loading="lazy" />
          </div>
          <div className="c02-expand-center">
            <img src="/concept-02/assets/kafd-riyadh.webp" alt="" loading="lazy" />
            <div className="c02-expand-shade" />
          </div>
          <div className="c02-expand-side">
            <img src="/concept-02/assets/suppliers-truck.webp" alt="" loading="lazy" />
          </div>
        </div>
        <div className="c02-expand-copy" aria-hidden="true">
          <p className="c02-expand-copy-first">
            <span><span>Every invoice.</span></span>{' '}
            <span><span>One shared record.</span></span>
          </p>
          <p className="c02-expand-copy-second">
            <span><span>From approval</span></span>{' '}
            <span><span>to early payment.</span></span>
          </p>
        </div>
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
        </div>
      </div>
    </section>
  );
}
