const clamp = value => Math.max(0, Math.min(value, 1));
const phase = (progress, start, end) => clamp((progress - start) / (end - start));
const easeOut = value => 1 - (1 - value) ** 2;

export default function mountDashboardReveal() {
  const section = document.querySelector('[data-expand-scroll]');
  if (!section) return;

  const stage = section.querySelector('[data-expand-stage]');
  const panel = stage.querySelector('.c02-dashboard');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  function render() {
    frame = 0;
    const bounds = section.getBoundingClientRect();
    const height = stage.offsetHeight;
    if (!height) return;

    const progress = clamp(-bounds.top / Math.max(1, bounds.height - height));
    const arrival = clamp(1 - bounds.top / height);
    const opening = phase(progress, 0, .43);
    const firstOut = phase(progress, .54, .63);
    const secondOut = phase(progress, .75, .84);
    const dashboard = easeOut(phase(progress, .79, .93));
    const peek = 1 - phase(progress, 0, .14);
    const dashboardOffset = peek * ((panel.offsetHeight - height) / 2 + 24) + (1 - dashboard) * (1 - peek) * 36;
    const lineOffset = (start, end, exit) => 115 * (1 - easeOut(phase(progress, start, end)) - exit ** 2);

    stage.style.cssText = `--center-width:${33.333 + opening * 66.667}%;`
      + `--side-offset:${(1 - arrival) * 108}px;--picture-scale:${1 + .14 * progress};`
      + `--shade:${.18 + .46 * phase(progress, .18, .72)};`
      + `--first-y:${lineOffset(.36, .51, firstOut)}%;--first-next-y:${lineOffset(.38, .53, firstOut)}%;`
      + `--second-y:${lineOffset(.63, .72, secondOut)}%;--second-next-y:${lineOffset(.65, .74, secondOut)}%;`
      + `--dashboard-opacity:${Math.max(peek, dashboard)};--dashboard-offset:${dashboardOffset}px;`
      + `--dashboard-scale:${.94 + Math.max(peek, dashboard) * .06};`;
  }

  function schedule() {
    if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(render);
  }

  function syncMotion() {
    section.toggleAttribute('data-ready', !reducedMotion.matches);
    schedule();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reducedMotion.addEventListener('change', syncMotion);
  syncMotion();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    reducedMotion.removeEventListener('change', syncMotion);
    section.removeAttribute('data-ready');
    stage.removeAttribute('style');
  };
}
