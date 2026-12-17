'use client';

import { Children } from 'react';
import useAutoAdvance from '../useAutoAdvance';

const roles = [
  {
    id: 'contractors', title: 'Main contractors',
    copy: 'Approve invoices and track payments in one place. Pay on the agreed due date.',
    href: '/request-access', action: 'Get started',
  },
  {
    id: 'suppliers', title: 'Suppliers',
    copy: 'Once your contractor joins and nominates you, you can request early payment on eligible invoices.',
    href: '/request-access?role=supplier', action: 'Request access',
  },
  {
    id: 'partners', title: 'Licensed agents',
    copy: 'Review requests, check holds and confirm payments across programmes.',
    href: '/request-access?role=partner', action: 'Partner with us',
  },
];

export default function HomeRoles({ children }) {
  const { selected, controls, preview } = useAutoAdvance(roles.length, 5000);

  return (
    <div className="home-roles" {...controls}>
      <div className="home-roles__links" role="group" aria-label="Choose a role to preview">
        {roles.map(({ id, title, copy, href, action }, index) => (
          <div key={id} className="home-roles__row" data-active={selected === index || undefined}
            onPointerEnter={event => {
              if (event.pointerType === 'mouse' && !controls.ref.current.querySelector(':focus-visible')) preview(index);
            }}>
            <h3 className="type-card">
              <button id={id} type="button" aria-pressed={selected === index}
                aria-controls="role-preview" aria-describedby={id + '-description'}
                onFocus={() => preview(index)} onClick={() => preview(index)}>
                {title}
              </button>
            </h3>
            <p id={id + '-description'}>{copy}</p>
            <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M3 12h17m-7-7 7 7-7 7" />
            </svg>
            <a href={href}>{action}</a>
          </div>
        ))}
      </div>
      <div id="role-preview" className="home-roles__media" aria-hidden="true">
        {Children.map(children, (child, index) => (
          <div data-active={selected === index || undefined}>{child}</div>
        ))}
      </div>
    </div>
  );
}
