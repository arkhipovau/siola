function makeDotSequence(story, cover) {
  const track = story.querySelector('.c01-philosophy-dots');
  if (!track) return;
  const dots = [...track.children];
  let active = true;

  const shades = [
    'var(--color-night)', 'var(--c01-palm)', 'var(--c01-approval)', 'var(--c01-marigold)',
    'var(--c01-tomato)', 'var(--c01-indigo)', 'var(--c01-payment)', 'var(--color-night)',
  ];
  function alignToBackground() {
    if (!active) return;
    const bounds = track.getBoundingClientRect();
    const body = document.body.getBoundingClientRect();
    const step = parseFloat(getComputedStyle(document.body).backgroundSize);
    if (!bounds.width || !step) return;

    // The background tiles are centered horizontally and start at the top.
    const originX = body.left + body.width / 2;
    const originY = body.top + step / 2;
    const radius = parseFloat(getComputedStyle(dots[0]).width) / 2;
    const firstColumn = Math.ceil((bounds.left + radius - originX) / step);
    const lastColumn = Math.floor((bounds.right - radius - originX) / step);
    const count = Math.min(dots.length, lastColumn - firstColumn + 1);
    const centerColumn = Math.round((bounds.left + bounds.width / 2 - originX) / step);
    const row = Math.round((bounds.top + bounds.height / 2 - originY) / step);
    const rtl = getComputedStyle(track).direction === 'rtl';

    track.style.setProperty('--dot-row', `${originY + row * step - bounds.top}px`);
    track.style.setProperty('--dot-row-center', `${originX + centerColumn * step - bounds.left}px`);
    dots.forEach((dot, index) => {
      dot.hidden = index >= count;
      if (dot.hidden) return;
      const slot = rtl ? count - 1 - index : index;
      const shade = Math.round(index * (shades.length - 1) / Math.max(1, count - 1));
      const column = count > 1
        ? firstColumn + Math.round(slot * (lastColumn - firstColumn) / (count - 1))
        : centerColumn;
      dot.style.backgroundColor = shades[shade];
      dot.style.setProperty('--dot-start', `${originX + column * step - bounds.left}px`);
      dot.style.setProperty('--dot-slot', String(slot - (count - 1) / 2));
    });
    track.dataset.aligned = '';
  }

  const resize = new ResizeObserver(alignToBackground);
  for (const element of [track, story, cover, document.body]) resize.observe(element);
  document.fonts.ready.then(alignToBackground);

  const observer = new IntersectionObserver(([entry]) => {
    alignToBackground();
    track.dataset.visible = String(entry.intersectionRatio >= .4);
  }, { threshold: .4 });
  observer.observe(track);

  return () => {
    active = false;
    resize.disconnect();
    observer.disconnect();
  };
}
export default function mountPhilosophy() {
  const cover = document.querySelector('main > [aria-labelledby="hero-title"]');
  const section = document.getElementById('philosophy');
  if (!cover || !section) return;

  const stories = [section.querySelector('.c01-story'), document.querySelector('#about > .container-site')];
  const stop = stories.filter(Boolean).map(story => makeDotSequence(story, cover));
  return () => stop.forEach(cleanup => cleanup?.());
}
