'use client';

import { useEffect, useRef } from 'react';
import { InvoiceCard } from './InvoiceStage';
import { invoicePreviews } from '../demoInvoice';

const screens = {
  buyer: ['cepp-buyer-home.svg', 'Illustrative buyer dashboard showing invoices to approve, payments due and programme limits'],
  supplier: ['cepp-supplier-home.svg', 'Illustrative supplier dashboard showing the available early payment, remaining balance, eligible invoices and expected receipts'],
};

export default function DashboardScene({ view = 'buyer' }) {
  const [file, alt] = screens[view];
  const scene = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const element = scene.current;
    // Wait for the dashboard before starting. Let a partial scroll finish the cycle.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .5) element.toggleAttribute('data-play', true);
      else if (!entry.isIntersecting) element.removeAttribute('data-play');
    }, { threshold: [0, .5] });
    const sync = () => {
      observer.disconnect();
      element.removeAttribute('data-play');
      if (document.readyState === 'complete' && !document.hidden) observer.observe(element);
    };
    sync();
    window.addEventListener('load', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      window.removeEventListener('load', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div ref={scene} className="home-dashboard-scene">
      <img src={`/concept-01/assets/${file}`} width="1620" height="912" fetchPriority="high" alt={alt} />
      <div className="home-dashboard-scene__focus home-dashboard-scene__compact" aria-hidden="true">
        <InvoiceCard {...(view === 'buyer' ? invoicePreviews.buyerPayments : invoicePreviews.supplierAudience)} />
      </div>
      {view === 'supplier' && (
        <div className="home-dashboard-scene__focus cepp-hero__invoice">
          <InvoiceCard {...invoicePreviews.eligible} title={invoicePreviews.eligible.id} />
        </div>
      )}
    </div>
  );
}
