const clamp = value => Math.max(0, Math.min(value, 1));
const phase = (progress, start, end) => clamp((progress - start) / (end - start));
const smooth = value => value * value * (3 - 2 * value);
const mix = (start, end, amount) => start + (end - start) * amount;

export default function mountDashboardReveal() {
  const section = document.querySelector('[data-expand-scroll]');
  if (!section) return;

  const stage = section.querySelector('[data-expand-stage]');
  const audience = stage.querySelector('.c02-audience');
  const slots = Array.from(stage.querySelectorAll('.hero-audience__media'));
  const motion = matchMedia('(min-width: 900px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)');
  let geometry;
  let previousProgress;
  let frame = 0;

  function measure() {
    const { left, top, width, height } = stage.getBoundingClientRect();
    const ordered = slots.map(slot => ({ slot, rect: slot.getBoundingClientRect() }));
    ordered.sort((a, b) => a.rect.left - b.rect.left);

    const gap = Math.min(10, width * .008);
    const shutterWidth = (width - gap * (slots.length - 1)) / slots.length;
    geometry = {
      height,
      radius: parseFloat(getComputedStyle(ordered[0].slot.firstElementChild).getPropertyValue('--c02-card-radius')),
      photos: ordered.map(({ slot, rect }, index) => ({
        photo: slot.firstElementChild,
        openingLeft: (shutterWidth + gap) * index - (rect.left - left),
        openingTop: -(rect.top - top),
        openingWidth: shutterWidth,
        width: rect.width,
        height: rect.height,
      })),
    };
    previousProgress = undefined;
  }

  function render() {
    frame = 0;
    if (!geometry) measure();
    const { height, radius, photos } = geometry;
    const bounds = section.getBoundingClientRect();
    const progress = clamp(-bounds.top / Math.max(1, bounds.height - height));
    if (progress === previousProgress) return;
    previousProgress = progress;

    const dashboard = 1 - smooth(phase(progress, .22, .59));
    const shutters = smooth(phase(progress, .29, .86));
    const copy = smooth(phase(progress, .75, .93));

    stage.style.setProperty('--dashboard-visibility', dashboard);
    stage.style.setProperty('--dashboard-shift', `${-38 * (1 - dashboard)}px`);
    stage.style.setProperty('--audience-visibility', copy);
    stage.style.setProperty('--photo-brightness', mix(.69, 1, shutters));
    section.toggleAttribute('data-links-ready', progress >= .93);

    for (const { photo, openingLeft, openingTop, openingWidth, width, height: finalHeight } of photos) {
      photo.style.setProperty('--photo-left', `${mix(openingLeft, 0, shutters)}px`);
      photo.style.setProperty('--photo-top', `${mix(openingTop, 0, shutters)}px`);
      photo.style.setProperty('--photo-width', `${mix(openingWidth, width, shutters)}px`);
      photo.style.setProperty('--photo-height', `${mix(height, finalHeight, shutters)}px`);
      photo.style.setProperty('--photo-radius', `${radius * shutters}px`);
    }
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
    const end = window.scrollY + bounds.bottom - stage.getBoundingClientRect().height;
    window.scrollTo({ top: end, behavior: 'instant' });
    render();
  }

  const sizes = new ResizeObserver(refresh);
  sizes.observe(stage);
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
