'use client';

import { useRef, useState } from 'react';

export default function WorkflowTabs({ steps }) {
  const [active, setActive] = useState(0);
  const buttons = useRef([]);

  function navigate(event, index) {
    const count = steps.length;
    const next = {
      ArrowUp: (index - 1 + count) % count,
      ArrowLeft: (index - 1 + count) % count,
      ArrowDown: (index + 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActive(next);
    buttons.current[next].focus();
  }

  return (
    <div className="cepp-workflow">
      <div className="cepp-workflow__steps" role="tablist" aria-orientation="vertical" aria-labelledby="how-title">
        {steps.map(({ label }, index) => (
          <button
            key={label}
            ref={element => { buttons.current[index] = element; }}
            id={`cepp-step-${index + 1}`}
            role="tab"
            type="button"
            aria-controls={`cepp-panel-${index + 1}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => navigate(event, index)}
          >
            <span className="cepp-workflow__number">{String(index + 1).padStart(2, '0')}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
      <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6 lg:mt-16 cepp-workflow__panels" role="presentation">
        {steps.map(({ label, panel }, index) => (
          <li
            key={label}
            id={`cepp-panel-${index + 1}`}
            role="tabpanel"
            aria-labelledby={`cepp-step-${index + 1}`}
            hidden={index !== active}
            tabIndex={0}
          >
            {panel}
          </li>
        ))}
      </ol>
    </div>
  );
}
