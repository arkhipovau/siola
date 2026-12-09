const days = ['Approved', 'Day 30', 'Day 60', 'Due date'];
const comparison = [
  ['Supplier or subcontractor is paid', 'On the due date', 'Within days of approval'],
  ['Contractor’s payment terms', 'Unchanged', 'Unchanged'],
  ['Terms for the supplier', 'No early option', 'Shown in full before accepting'],
  ['Record of every step', 'Emails and paper', 'One shared record'],
];

export default function PaymentComparison() {
  return (
    <section aria-labelledby="compare-title" className="c02-comparison">
      <div className="container-site">
        <div className="c02-comparison-intro">
          <p className="c02-section-label">Payment timeline</p>
          <h2 id="compare-title" className="type-section">Without CEPP vs. with CEPP.</h2>
          <p className="type-lead">Same invoice, same contractor, same terms. The only difference is when the supplier or subcontractor gets paid.</p>
        </div>
        <figure className="c02-comparison-figure">
          <ol className="c02-comparison-axis" aria-hidden="true">
            {days.map(day => <li key={day}>{day}</li>)}
          </ol>
          <div className="c02-comparison-row">
            <p>Waiting to be paid</p>
            <div>
              <div className="c02-comparison-track" aria-hidden="true" />
              <p>Supplier paid on the due date</p>
            </div>
          </div>
          <div className="c02-comparison-row">
            <p>With CEPP</p>
            <div>
              <div className="c02-comparison-track c02-comparison-track--early" aria-hidden="true"><span /></div>
              <p>Supplier paid early. Contractor pays on the due date.</p>
            </div>
          </div>
          <figcaption>Illustrative example on 90-day payment terms. Actual timing and terms are set by the licensed partner.</figcaption>
        </figure>
        <table>
          <caption className="sr-only">Waiting to be paid compared with CEPP</caption>
          <thead>
            <tr>
              <th scope="col">Payment terms</th>
              <th scope="col">Without CEPP</th>
              <th scope="col">With CEPP</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(([label, without, withCepp]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{without}</td>
                <td>{withCepp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
