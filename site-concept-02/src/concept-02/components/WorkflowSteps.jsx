'use client';

import { useEffect, useRef, useState } from 'react';

export default function WorkflowSteps({ steps }) {
  const [active, setActive] = useState(0);
  const panels = useRef([]);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const readingLine = Math.min(window.innerHeight * .42, 320);
      const next = panels.current.findLastIndex(panel => panel.getBoundingClientRect().top <= readingLine);
      setActive(Math.max(0, next));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div className="cepp-workflow c02-product-walkthrough">
      <nav className="cepp-workflow__steps" aria-labelledby="how-title">
        <ol>
          {steps.map(({ label }, index) => (
            <li key={label}>
              <a href={`#cepp-panel-${index + 1}`} aria-current={index === active ? 'step' : undefined}>
                <span className="cepp-workflow__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <ol className="cepp-workflow__panels">
        {steps.map(({ label, panel }, index) => (
          <li key={label} id={`cepp-panel-${index + 1}`} ref={element => { panels.current[index] = element; }}>
            {panel}
          </li>
        ))}
      </ol>
    </div>
  );
}
