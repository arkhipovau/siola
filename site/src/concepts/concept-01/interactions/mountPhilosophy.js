function prepareReading(section) {
  for (const passage of section.querySelectorAll('.c01-story-passage')) {
    const text = [...passage.childNodes].filter(node => node.nodeType === Node.TEXT_NODE);
    const segments = text.map(node => node.data.match(/\s+|\S+/gu) ?? []);
    const wordCount = segments.flat().filter(token => !/^\s+$/u.test(token)).length;
    if (!wordCount) continue;

    const start = 7;
    const wordRange = 48 / wordCount;
    let wordIndex = 0;
    text.forEach((node, index) => {
      const words = document.createDocumentFragment();
      for (const token of segments[index]) {
        if (/^\s+$/u.test(token)) {
          words.append(token);
        } else {
          const word = document.createElement('span');
          word.className = 'c01-story-word';
          word.textContent = token;
          word.style.setProperty('--word-start', `${start + wordRange * wordIndex}%`);
          wordIndex += 1;
          word.style.setProperty('--word-end', `${start + wordRange * wordIndex}%`);
          words.append(word);
        }
      }
      node.replaceWith(words);
    });
  }
}

function prepareLocalizedReading(section) {
  const root = document.documentElement;
  const arabic = new URLSearchParams(location.search).get('lang') === 'ar';
  if (!arabic) {
    prepareReading(section);
    return;
  }
  if (root.lang === 'ar') {
    queueMicrotask(() => prepareReading(section));
    return;
  }
  // Keep sentences intact until the shared navigation has translated them.
  const observer = new MutationObserver(() => {
    if (root.lang !== 'ar') return;
    observer.disconnect();
    prepareReading(section);
  });
  observer.observe(root, { attributes: true, attributeFilter: ['lang'] });
}

function makeDotSequence(story, cover) {
  const track = document.createElement('div');
  track.className = 'c01-philosophy-dots';
  track.setAttribute('aria-hidden', 'true');

  const shades = [
    'var(--color-night)', 'var(--c01-palm)', 'var(--c01-approval)', 'var(--c01-marigold)',
    'var(--c01-tomato)', 'var(--c01-indigo)', 'var(--c01-payment)', 'var(--color-night)',
  ];
  const dots = shades.map(() => {
    const dot = document.createElement('span');
    track.append(dot);
    return dot;
  });

  function alignToBackground() {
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

  story.append(track);
  const resize = new ResizeObserver(alignToBackground);
  for (const element of [track, story, cover, document.body]) resize.observe(element);
  document.fonts.ready.then(alignToBackground);

  const observer = new IntersectionObserver(([entry]) => {
    alignToBackground();
    track.dataset.visible = String(entry.intersectionRatio >= .4);
  }, { threshold: .4 });
  observer.observe(track);
}
export default function mountPhilosophy() {
  const cover = document.querySelector('main > [aria-labelledby="hero-title"]');
  const section = document.getElementById('philosophy');
  if (!cover || !section) return;

  makeDotSequence(section.querySelector('.c01-story'), cover);
  const about = document.querySelector('#about > .container-site');
  if (about) makeDotSequence(about, cover);
  prepareLocalizedReading(section);
}
