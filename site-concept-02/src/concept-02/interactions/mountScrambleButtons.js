export default function mountScrambleButtons() {
  const events = new AbortController();
  const options = { signal: events.signal };
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const cleanup = [];

  for (const button of document.querySelectorAll('[data-btn-03]')) {
    const label = button.querySelector('.c02-scramble-label');
    const original = label.querySelector('.c02-scramble-text');
    let frame;
    let visual;

    function reset() {
      cancelAnimationFrame(frame);
      visual?.remove();
      visual = undefined;
      label.removeAttribute('data-scrambling');
    }

    function scramble() {
      if (reducedMotion.matches || visual) return;

      const text = Array.from(original.textContent);
      const letters = text.filter(character => !/\s/u.test(character));
      if (letters.length < 2) return;

      const style = getComputedStyle(button);
      const accent = style.getPropertyValue('--btn-accent').trim();
      const tint = style.getPropertyValue('--btn-color').trim();
      const colored = Boolean(accent || tint);
      const revealStart = colored ? 440 : 220;
      const keyframes = colored
        ? [{ color: style.color }, { color: accent || tint, offset: 1 / 3 },
          { color: tint || accent, offset: 2 / 3 }, { color: style.color }]
        : [{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }];

      visual = document.createElement('span');
      visual.className = 'c02-scramble-visual';
      visual.setAttribute('aria-hidden', 'true');
      const glyphs = [];
      for (const character of text) {
        if (/\s/u.test(character)) {
          visual.append(character);
          continue;
        }
        const glyph = document.createElement('span');
        glyph.textContent = character;
        glyphs.push(glyph);
        visual.append(glyph);
      }
      label.append(visual);
      label.setAttribute('data-scrambling', '');
      glyphs.forEach((glyph, index) => glyph.animate(keyframes, {
        duration: revealStart + 220,
        delay: index * 22,
        easing: 'ease-out',
        fill: 'both',
      }));

      const start = performance.now();
      let previousTick = -1;
      function shuffle(now) {
        const elapsed = now - start;
        if (elapsed >= revealStart + 220 + glyphs.length * 30) {
          reset();
          return;
        }
        const tick = Math.floor(elapsed / 32);
        if (tick !== previousTick) {
          previousTick = tick;
          const active = letters.filter((_, index) => elapsed >= index * 22 && elapsed < revealStart + index * 30);
          for (let index = active.length - 1; index > 0; index--) {
            const swap = Math.floor(Math.random() * (index + 1));
            [active[index], active[swap]] = [active[swap], active[index]];
          }
          let activeIndex = 0;
          glyphs.forEach((glyph, index) => {
            glyph.textContent = elapsed >= index * 22 && elapsed < revealStart + index * 30
              ? active[activeIndex++]
              : letters[index];
          });
        }
        frame = requestAnimationFrame(shuffle);
      }
      frame = requestAnimationFrame(shuffle);
    }

    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') scramble();
    }, options);
    button.addEventListener('touchstart', scramble, { ...options, passive: true });
    button.addEventListener('focus', scramble, options);
    cleanup.push(reset);
  }

  const resetAll = () => cleanup.forEach(reset => reset());
  reducedMotion.addEventListener('change', resetAll, options);
  return () => {
    events.abort();
    resetAll();
  };
}
