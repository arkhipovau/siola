'use client';

import { useEffect, useRef, useState } from 'react';

export default function useAutoAdvance(stepCount, interval = 5600) {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const ref = useRef(null);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPlaying(!motion.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= .3);
    }, { threshold: .3 });
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || focused || hovered || !visible || !pageVisible) return;
    const timer = setTimeout(() => setSelected(current => (current + 1) % stepCount), interval);
    return () => clearTimeout(timer);
  }, [selected, playing, focused, hovered, visible, pageVisible, stepCount, interval]);

  function choose(index) {
    setPlaying(false);
    setSelected(index);
  }

  const controls = {
    ref,
    onPointerEnter: event => setHovered(event.pointerType === 'mouse'),
    onPointerLeave: () => setHovered(false),
    onFocus: () => setFocused(true),
    onBlur: event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    },
  };
  return { selected, playing, controls, choose, preview: setSelected };
}
