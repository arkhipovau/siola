(() => {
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

    const shades = ['#dededb', '#e7ad20', '#db823c', '#52a7cc', '#367052', '#e15c46', '#c79773', '#242424'];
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

  function mountPhilosophy() {
    const cover = document.querySelector('main > [aria-labelledby="hero-title"]');
    if (!cover || document.getElementById('philosophy')) return;

    const section = document.createElement('section');
    section.id = 'philosophy';
    section.setAttribute('aria-labelledby', 'philosophy-title');
    section.innerHTML = `
      <div class="container-site">
        <div class="c01-story">
          <h2 class="c01-eyebrow" id="philosophy-title">Our philosophy</h2>
          <p class="c01-story-passage">On a construction site, progress is easy to see.
            <button type="button" class="c01-story-visual" aria-label="Work on site" popovertarget="philosophy-site">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 16v-2a8 8 0 0 1 6-7.7m4 0a8 8 0 0 1 6 7.7v2M10 10V6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4M3 16h18v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>
              </svg>
            </button>
            The same should be true of the decisions behind it.</p>
          <div class="c01-story-note" id="philosophy-site" popover><strong>Work on site</strong><p>The record starts with work that people can verify on site.</p></div>
          <p class="c01-story-passage">We build software so contractors, suppliers and financing partners can work from one shared record.
            <button type="button" class="c01-story-visual" aria-label="One shared record" popovertarget="philosophy-record">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 3.5h6l5.5 5.5v9.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/>
                <path d="M13 3.5V9h5.5M9 15h5"/>
              </svg>
            </button>
          </p>
          <div class="c01-story-note" id="philosophy-record" popover><strong>One shared record</strong><p>The people working on the same project can follow the same invoice.</p></div>
          <p class="c01-story-passage">We’re starting with early payment.
            <button type="button" class="c01-story-visual" aria-label="Early Payment" popovertarget="philosophy-payment">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5"/>
                <path d="M12 7.5V12l3 2"/>
              </svg>
            </button>
            Suppliers can get paid sooner while contractors keep their agreed terms.</p>
          <div class="c01-story-note" id="philosophy-payment" popover><strong>Early Payment</strong><p>After a contractor approves an invoice, the supplier can request early payment.</p></div>
        </div>
      </div>
    `;
    cover.after(section);
    makeDotSequence(section.querySelector('.c01-story'), cover);
    prepareLocalizedReading(section);
    if (location.hash === '#philosophy') section.scrollIntoView();
  }

  document.addEventListener('siola:concept-ready', mountPhilosophy);
  if (window.__siolaMotion) mountPhilosophy();
  window.addEventListener('load', mountPhilosophy, { once: true });
})();
