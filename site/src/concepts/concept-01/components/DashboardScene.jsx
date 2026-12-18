'use client';

import { useEffect, useRef, useState } from 'react';
import { InvoiceCard } from './InvoiceStage';
import { invoicePreviews } from '../demoInvoice';

const screens = {
  buyer: ['cepp-buyer-home.svg', 'Illustrative buyer dashboard showing invoices to approve, payments due and programme limits'],
  supplier: ['cepp-supplier-home.svg', 'Illustrative supplier dashboard showing the available early payment, remaining balance, eligible invoices and expected receipts'],
};

export default function DashboardScene({ view = 'buyer' }) {
  const [file, alt] = screens[view];
  const scene = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (manual || !('IntersectionObserver' in window)) return;
    const motion = matchMedia('(max-width: 759px) and (prefers-reduced-motion: no-preference)');
    let openTimer, closeTimer;
    const cancel = () => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancel();
      if (entry.intersectionRatio < .55 || !motion.matches) return;
      openTimer = setTimeout(() => {
        observer.disconnect();
        setExpanded(true);
        closeTimer = setTimeout(() => setExpanded(false), 4200);
      }, 1800);
    }, { threshold: .55 });
    const sync = () => {
      cancel();
      observer.disconnect();
      setExpanded(false);
      // Start the preview only after the page loader has released the dashboard.
      if (document.readyState === 'complete' && motion.matches && !document.hidden) {
        observer.observe(scene.current);
      }
    };
    sync();
    window.addEventListener('load', sync);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancel();
      observer.disconnect();
      window.removeEventListener('load', sync);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [manual]);

  return (
    <div ref={scene} className="home-dashboard-scene" data-expanded={expanded || undefined}>
      <img src={`/concept-01/assets/${file}`} width="1620" height="912" fetchPriority="high" alt={alt} />
      <button type="button" className="home-dashboard-scene__toggle"
        aria-label={view === 'buyer' ? 'Payments due' : 'Available for early payment'}
        aria-controls={`${view}-dashboard-detail`} aria-expanded={expanded}
        onClick={() => { setManual(true); setExpanded(!expanded); }}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d={expanded ? 'M3 3l10 10M13 3 3 13' : 'M9 2h5v5M14 2 9 7M7 14H2V9m0 5 5-5'}
            stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </button>
      <div className="home-dashboard-scene__focus home-dashboard-scene__compact" id={`${view}-dashboard-detail`} aria-hidden={!expanded}>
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
