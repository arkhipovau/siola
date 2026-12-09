'use client';

import { useEffect, useRef, useState } from 'react';

const scrollWorkflow = '(min-width: 900px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)';

export default function WorkflowTabs({ steps }) {
  const [active, setActive] = useState(0);
  const buttons = useRef([]);
  const panels = useRef([]);

  useEffect(() => {
    const media = matchMedia(scrollWorkflow);
    let frame = 0;

    function update() {
      frame = 0;
      if (!media.matches) return;
      const readingLine = Math.min(window.innerHeight * .4, 300);
      const next = panels.current.findLastIndex(panel => panel.getBoundingClientRect().top <= readingLine);
      setActive(Math.max(0, next));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      media.removeEventListener('change', schedule);
    };
  }, [steps.length]);

  function select(index) {
    setActive(index);
    if (!matchMedia(scrollWorkflow).matches) return;
    panels.current[index].scrollIntoView({ block: 'start', behavior: 'instant' });
  }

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
    select(next);
    buttons.current[next].focus({ preventScroll: true });
  }

  return (
    <div className="cepp-workflow-runway">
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
              onClick={() => select(index)}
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
              ref={element => { panels.current[index] = element; }}
              id={`cepp-panel-${index + 1}`}
              role="tabpanel"
              aria-labelledby={`cepp-step-${index + 1}`}
              data-active={index === active}
              aria-hidden={index !== active}
              tabIndex={index === active ? 0 : -1}
            >
              {panel}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
