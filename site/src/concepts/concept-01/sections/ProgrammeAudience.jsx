'use client';

import { useEffect } from 'react';
import useAutoAdvance from '../useAutoAdvance';
import ScrollableTabs from '../components/ScrollableTabs';
import { portalUrl } from '../portal';
import ActionLink from '../components/ActionLink';
import { AgentQueuePreview, ProjectPaymentsPreview, SupplierInvoicesPreview } from '../components/ProgrammePreviews';
import { contractorInvitation } from '../contractorInvitation';

const audiences = [
  { role: 'Main contractor', anchor: 'contractors', copy: 'Set up a programme for your projects, approve invoices and track upcoming payments and limits. Pay on the original due date.', href: '/request-access', link: 'Get started', Preview: ProjectPaymentsPreview },
  { role: 'Supplier', anchor: 'suppliers', copy: 'Your contractor must join and nominate you. Review the early amount, remaining balance and cost before you accept.', href: '/request-access?role=supplier', link: 'Request access', Preview: SupplierInvoicesPreview },
  { role: 'Licensed agent', anchor: 'partners', copy: 'Review requests on contractor-approved invoices, verify blocked payments and track payouts and collections across programmes.', href: '/request-access?role=partner', link: 'Partner with us', Preview: AgentQueuePreview },
];

export default function ProgrammeAudience() {
  const { selected, controls, choose, pause } = useAutoAdvance(audiences.length, 6500, { mobileOnly: true });

  useEffect(() => {
    function selectFromLocation() {
      const hash = window.location.hash.slice(1);
      const role = audiences.some(audience => audience.anchor === hash)
        ? hash
        : new URLSearchParams(window.location.search).get('audience');
      const index = audiences.findIndex(audience => audience.anchor === role);
      if (index !== -1) choose(index);
    }
    selectFromLocation();
    window.addEventListener('hashchange', selectFromLocation);
    return () => window.removeEventListener('hashchange', selectFromLocation);
  }, [choose]);

  function selectAudience(index) {
    choose(index);
    const url = new URL(window.location.href);
    url.searchParams.set('audience', audiences[index].anchor);
    if (audiences.some(audience => url.hash === `#${audience.anchor}`)) {
      url.hash = 'audience-title';
    }
    window.history.replaceState(window.history.state, '', url);
  }

  function handleTabKeys(event) {
    const last = audiences.length - 1;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = selected === 0 ? last : selected - 1; break;
      case 'ArrowRight': next = selected === last ? 0 : selected + 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    selectAudience(next);
    event.currentTarget.children[next].focus({ preventScroll: true });
  }

  return (
    <section aria-labelledby="audience-title" className="cepp-audience bg-paper">
      <div className="container-site">
        <div className="cepp-story__intro">
          <p className="c01-eyebrow">Who it’s for</p>
          <h2 id="audience-title" className="type-section">How CEPP works for you.</h2>
        </div>
        <div className="cepp-audience__explorer" {...controls}>
          <ScrollableTabs selected={selected} onInteract={pause} className="c01-step-tabs cepp-audience__tabs" role="tablist" aria-label="Choose your role" onKeyDown={handleTabKeys}>
            {audiences.map((audience, index) => (
              <button key={audience.anchor} id={audience.anchor} type="button" role="tab" aria-selected={selected === index} aria-controls="cepp-audience-panel" tabIndex={selected === index ? 0 : -1} onClick={() => selectAudience(index)}>
                {audience.role}
              </button>
            ))}
          </ScrollableTabs>
          <div id="cepp-audience-panel" className="cepp-audience__panel" role="tabpanel" aria-labelledby={audiences[selected].anchor}>
            {audiences.map(({ anchor, role, copy, href, link, Preview }, index) => (
              <div key={anchor} className="cepp-audience__content" inert={index !== selected} aria-hidden={index !== selected}>
                <div className="cepp-audience__copy">
                  <h3 className="type-card">{role}</h3>
                  <p className="type-lead text-graphite">{copy}</p>
                  <div className="action-group">
                    <ActionLink href={href}>{link}</ActionLink>
                    {anchor === 'suppliers' && <ActionLink href={contractorInvitation} variant="text">Invite your contractor</ActionLink>}
                  </div>
                  {anchor === 'suppliers' && <p className="programme-entry type-body">Already invited? <a href={portalUrl}>Sign in</a></p>}
                  {anchor === 'partners' && <p className="programme-entry type-body">Providing capital? <a href="/contact?role=funder">Contact us as a funder</a></p>}
                </div>
                <div className="cepp-audience__visual"><Preview /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
