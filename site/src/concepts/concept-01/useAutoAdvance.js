'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export default function useAutoAdvance(stepCount, interval = 5600, { mobileOnly = false } = {}) {
  const [selected, setSelected] = useState(0);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [paused, setPaused] = useState(false);
  const playing = motionAllowed && !paused;
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const swipeStart = useRef(null);
  const [pageVisible, setPageVisible] = useState(true);
  const ref = useRef(null);

  useEffect(() => {
    const motion = matchMedia(`(prefers-reduced-motion: no-preference)${mobileOnly ? ' and (max-width: 759px)' : ''}`);
    const syncMotion = () => setMotionAllowed(motion.matches);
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
  }, [mobileOnly]);

  useEffect(() => {
    if (!playing || focused || hovered || touching || !visible || !pageVisible) return;
    const timer = setTimeout(() => setSelected(current => (current + 1) % stepCount), interval);
    return () => clearTimeout(timer);
  }, [selected, playing, focused, hovered, touching, visible, pageVisible, stepCount, interval]);

  const choose = useCallback(index => {
    setPaused(true);
    setSelected(index);
  }, []);

  function startTouch(event) {
    if (!matchMedia('(max-width: 759px)').matches) return;
    setTouching(true);
    // Leave horizontal scrolling in the tab strip and taps on links to the browser.
    swipeStart.current = null;
    if (event.touches.length !== 1 || event.target.closest('.scrollable-tabs, a, button')) return;
    const { clientX, clientY } = event.touches[0];
    swipeStart.current = { clientX, clientY, scrollY: window.scrollY };
  }

  function finishTouch(event) {
    const start = swipeStart.current;
    swipeStart.current = null;
    setTouching(false);
    if (!start || event.touches.length || event.type === 'touchcancel') return;
    if (Math.abs(window.scrollY - start.scrollY) > 8) return;

    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const step = (dx < 0) !== rtl ? 1 : -1;
    setSelected(current => (current + step + stepCount) % stepCount);
  }

  const controls = {
    ref,
    onTouchStart: startTouch,
    onTouchEnd: finishTouch,
    onTouchCancel: finishTouch,
    onPointerEnter: event => setHovered(event.pointerType === 'mouse'),
    onPointerLeave: () => setHovered(false),
    onFocus: () => setFocused(true),
    onBlur: event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    },
  };
  return { selected, playing, controls, choose, pause: () => setPaused(true), preview: setSelected };
}
