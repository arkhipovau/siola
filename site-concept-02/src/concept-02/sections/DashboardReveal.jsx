import Audience from './Audience';
import Hero from './Hero';

import Register from '../components/InvoiceStory';

export default function DashboardReveal({ staticOpening = false }) {
  return (
    <section className="c02-opening-scene" data-expand-scroll={staticOpening ? undefined : true} aria-labelledby="hero-title">
      <div className="c02-expand-stage" data-expand-stage>
        <div className="c02-opening">
          <Hero />
          <section id="cepp-dashboard" className="c02-dashboard-preview" aria-label="Wadi Build invoices">
            <div className="c02-dashboard">
              <Register />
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
