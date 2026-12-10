import PaymentStat from '../../../concept-02/components/PaymentStat';
import './options.css';

export const metadata = { title: 'Siola — Payment delays' };

export default function PaymentOptions() {
  return (
    <main className="payment-options">
      <div className="options-heading">
        <h1>Payment delays</h1>
        <a href="/concept-02#why-band-title">Original ↗</a>
      </div>
      {['A', 'B', 'C'].map(id => (
        <div className="option" key={id} id={id}>
          <p>{id}</p>
          <PaymentStat variant={'stat-' + id} titleId={'title-' + id} href="/concept-02#philosophy" />
        </div>
      ))}
    </main>
  );
}
