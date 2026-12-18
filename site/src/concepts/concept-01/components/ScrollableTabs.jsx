'use client';

import { useEffect, useRef } from 'react';

export default function ScrollableTabs({ selected, className, onInteract, children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const strip = ref.current;
    const tab = strip.children[selected];
    function updateEdges() {
      const offset = Math.abs(strip.scrollLeft);
      strip.toggleAttribute('data-fade-start', offset > 1);
      strip.toggleAttribute('data-fade-end', offset < strip.scrollWidth - strip.clientWidth - 1);
    }

    function align() {
      if (strip.scrollWidth > strip.clientWidth) {
        // Scroll only the strip. Changing steps must never move the page.
        const bounds = strip.getBoundingClientRect();
        const target = tab.getBoundingClientRect();
        const delta = (target.left + target.right - bounds.left - bounds.right) / 2;
        strip.scrollBy({ left: delta });
      }
      updateEdges();
    }

    const observer = new ResizeObserver(align);
    observer.observe(strip);
    observer.observe(tab);
    strip.addEventListener('scroll', updateEdges, { passive: true });
    return () => {
      observer.disconnect();
      strip.removeEventListener('scroll', updateEdges);
    };
  }, [selected]);

  return (
    <div {...props} ref={ref} className={`scrollable-tabs ${className}`}
      onPointerDown={event => {
        if (event.pointerType !== 'touch' || !matchMedia('(max-width: 759px)').matches) onInteract();
      }}
      onWheel={event => { if (event.deltaX) onInteract(); }}>
      {children}
    </div>
  );
}
