const clamp = value => Math.max(0, Math.min(value, 1));
const phase = (progress, start, end) => clamp((progress - start) / (end - start));
const smooth = value => value * value * (3 - 2 * value);
const mix = (start, end, amount) => start + (end - start) * amount;

export default function mountDashboardReveal() {
  const section = document.querySelector('[data-expand-scroll]');
  if (!section) return;

  const stage = section.querySelector('[data-expand-stage]');
  const dashboard = stage.querySelector('.c02-dashboard');
  const audience = stage.querySelector('.c02-audience');
  const audienceFrame = stage.querySelector('.c02-audience-frame');
  const slots = Array.from(stage.querySelectorAll('.hero-audience__media'));
  const motion = matchMedia('(min-width: 900px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)');
  let geometry;
  let previousProgress;
  let frame = 0;

  function measure() {
    const { left, top, width, height } = audienceFrame.getBoundingClientRect();
    const ordered = slots.map(slot => ({ slot, rect: slot.getBoundingClientRect() }));
    ordered.sort((a, b) => a.rect.left - b.rect.left);

    const shutterWidth = width / 3;
    geometry = {
      width,
      height,
      shutterWidth,
      dashboardWidth: dashboard.offsetWidth,
      scrollLead: Math.max(76, Math.min(height * .13, 135)),
      radius: parseFloat(getComputedStyle(ordered[0].slot).getPropertyValue('--c02-card-radius')),
      shutters: ordered.map(({ slot, rect }) => ({
        panel: slot.firstElementChild,
        slotLeft: rect.left - left,
        slotTop: rect.top - top,
        width: rect.width,
        height: rect.height,
      })),
    };
    previousProgress = undefined;
  }

  function render() {
    frame = 0;
    if (!geometry) measure();
    const { width, height, shutterWidth, dashboardWidth, scrollLead, radius, shutters } = geometry;
    const bounds = section.getBoundingClientRect();
    const travel = bounds.height - stage.offsetHeight + scrollLead;
    const progress = clamp((height - stage.offsetHeight + scrollLead - bounds.top) / Math.max(1, travel));
    if (progress === previousProgress) return;
    previousProgress = progress;

    const open = smooth(phase(progress, .08, .52));
    const shrink = smooth(phase(progress, .51, .95));
    const cover = 1 - smooth(phase(progress, .52, .87));
    const copy = smooth(phase(progress, .79, .96));
    const sideWidth = shutterWidth * open;
    const centerWidth = width - 2 * sideWidth;
    const dashboardTravel = smooth(phase(progress, .05, .59));
    const dashboardScale = Math.min(mix(1, .44, dashboardTravel), (centerWidth - 36) / dashboardWidth);

    stage.style.setProperty('--dashboard-scale', dashboardScale);
    stage.style.setProperty('--dashboard-drop', `${42 * dashboardTravel}px`);
    stage.style.setProperty('--dashboard-visibility', 1 - smooth(phase(progress, .36, .63)));
    stage.style.setProperty('--opening-visibility', cover);
    stage.style.setProperty('--audience-visibility', copy);
    section.toggleAttribute('data-links-ready', progress >= .96);
    section.toggleAttribute('data-opening-hidden', cover === 0);

    shutters.forEach(({ panel, slotLeft, slotTop, width: finalWidth, height: finalHeight }, index) => {
      const openingLeft = [0, sideWidth, width - sideWidth][index];
      const openingWidth = index === 1 ? centerWidth : sideWidth;
      const panelLeft = mix(openingLeft, slotLeft, shrink);
      const panelTop = slotTop * shrink;
      const panelWidth = mix(openingWidth, finalWidth, shrink);
      const panelHeight = mix(height, finalHeight, shrink);
      const panelRadius = radius * shrink;
      panel.style.setProperty('--shutter-left', `${panelLeft - slotLeft}px`);
      panel.style.setProperty('--shutter-top', `${panelTop - slotTop}px`);
      panel.style.setProperty('--shutter-width', `${panelWidth}px`);
      panel.style.setProperty('--shutter-height', `${panelHeight}px`);
      panel.style.setProperty('--shutter-radius', `${panelRadius}px`);

      if (index === 1) {
        // Keep the cover and the center panel on the same edges as they crossfade.
        const exposedTop = (stage.offsetHeight - height) * smooth(phase(progress, .22, .51));
        stage.style.setProperty('--opening-left', `${panelLeft}px`);
        stage.style.setProperty('--opening-right', `${width - panelLeft - panelWidth}px`);
        stage.style.setProperty('--opening-top', `${exposedTop + panelTop}px`);
        stage.style.setProperty('--opening-bottom', `${height - panelTop - panelHeight}px`);
        stage.style.setProperty('--opening-radius', `${panelRadius}px`);
      }
    });
  }

  function schedule() {
    if (motion.matches && !frame) frame = requestAnimationFrame(render);
  }

  function refresh() {
    geometry = undefined;
    schedule();
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    geometry = undefined;
    section.removeAttribute('data-ready');
    section.removeAttribute('data-links-ready');
    section.removeAttribute('data-opening-hidden');
    stage.removeAttribute('style');
    for (const slot of slots) slot.firstElementChild.removeAttribute('style');
  }

  function syncMotion() {
    if (!motion.matches) {
      reset();
      return;
    }

    section.setAttribute('data-ready', '');
    geometry = undefined;
    render();
  }

  function showFocusedCard() {
    if (!motion.matches || section.hasAttribute('data-links-ready')) return;

    const bounds = section.getBoundingClientRect();
    const end = window.scrollY + bounds.bottom - audienceFrame.offsetHeight;
    window.scrollTo({ top: end, behavior: 'instant' });
    render();
  }

  const sizes = new ResizeObserver(refresh);
  sizes.observe(stage);
  sizes.observe(dashboard);
  sizes.observe(audienceFrame);
  for (const slot of slots) sizes.observe(slot);
  const direction = new MutationObserver(refresh);
  direction.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', refresh);
  audience.addEventListener('focusin', showFocusedCard);
  motion.addEventListener('change', syncMotion);
  syncMotion();

  return () => {
    reset();
    sizes.disconnect();
    direction.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', refresh);
    audience.removeEventListener('focusin', showFocusedCard);
    motion.removeEventListener('change', syncMotion);
  };
}
