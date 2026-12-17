export default function mountHighlights() {
  const track = document.querySelector('[aria-labelledby="bento-title"] > .container-site > div:has(> article)');
  if (!track || track.dataset.enhanced) return;
  const cards = Array.from(track.children);
  if (cards.length < 2) return;

  track.dataset.enhanced = 'true';
  mountBenefitTitle(document.querySelector('.c01-benefit-pill'));
  const controls = document.createElement('div');
  controls.className = 'c01-card-controls';
  const dots = document.createElement('div');
  dots.className = 'c01-card-dots';
  dots.setAttribute('role', 'group');
  dots.setAttribute('aria-label', 'Choose a feature');
  const play = document.createElement('button');
  play.type = 'button';
  play.className = 'c01-card-play';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let playing = false;
  let visible = false;
  let hovered = false;
  let timer;

  function goTo(index) {
    const bounds = track.getBoundingClientRect();
    const card = cards[index].getBoundingClientRect();
    const offset = (card.left + card.right - bounds.left - bounds.right) / 2;
    selectActive(index);
    track.scrollTo({
      left: track.scrollLeft + offset,
      behavior: reduced.matches ? 'instant' : 'smooth'
    });
  }

  function syncFeatureMotion() {
    for (const [index, card] of cards.entries()) {
      card.toggleAttribute('data-highlight-active', visible && index === active && !reduced.matches && !document.hidden);
    }
  }

  function updateTimer() {
    syncFeatureMotion();
    clearInterval(timer);
    if (playing && visible && !hovered && !document.hidden) {
      timer = setInterval(advance, 5600);
    }
  }

  function advance() {
    goTo((active + 1) % cards.length);
  }

  function setPlaying(next) {
    playing = next;
    play.dataset.playing = String(playing);
    play.setAttribute('aria-label', playing ? 'Pause cards' : 'Play cards');
    updateTimer();
  }

  const buttons = cards.map((card, index) => {
    card.removeAttribute('data-reveal');
    card.id = 'c01-highlight-' + (index + 1);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'c01-card-dot';
    button.setAttribute('aria-label', card.querySelector('h3').textContent.trim());
    button.setAttribute('aria-controls', card.id);
    button.setAttribute('aria-current', String(index === active));
    button.addEventListener('click', () => {
      setPlaying(false);
      goTo(index);
    });
    return button;
  });

  function selectActive(index) {
    if (index === active) return;
    buttons[active].setAttribute('aria-current', 'false');
    active = index;
    buttons[active].setAttribute('aria-current', 'true');
    syncFeatureMotion();
  }

  function syncActive() {
    const bounds = track.getBoundingClientRect();
    const middle = (bounds.left + bounds.right) / 2;
    let closest = 0;
    let best = Infinity;
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs((rect.left + rect.right) / 2 - middle);
      if (distance < best) {
        closest = index;
        best = distance;
      }
    });
    selectActive(closest);
  }

  track.addEventListener('scroll', syncActive, { passive: true });
  track.addEventListener('scrollend', syncActive);
  window.addEventListener('resize', syncActive);

  play.addEventListener('click', () => {
    setPlaying(!playing);
    if (playing) advance();
  });
  track.addEventListener('pointerdown', () => setPlaying(false), { passive: true });
  track.addEventListener('focusin', () => setPlaying(false));
  track.addEventListener('mouseenter', () => {
    hovered = true;
    updateTimer();
  });
  track.addEventListener('mouseleave', () => {
    hovered = false;
    updateTimer();
  });
  reduced.addEventListener('change', event => {
    if (event.matches) setPlaying(false);
    else updateTimer();
  });
  document.addEventListener('visibilitychange', updateTimer);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.25;
    updateTimer();
  }, { threshold: 0.25 });
  observer.observe(track);
  dots.append(...buttons);
  controls.append(dots, play);
  track.after(controls);
  setPlaying(!reduced.matches);
}

function mountBenefitTitle(pill) {
  if (!pill) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const count = pill.children.length;
  let index = 0;
  let visible = false;
  let hovered = false;
  let timer;

  function update() {
    clearInterval(timer);
    if (!motion.matches) {
      index = 0;
      delete pill.dataset.phrase;
      return;
    }
    if (!visible || hovered || document.hidden) return;

    timer = setInterval(() => {
      const before = pill.offsetWidth;
      index = (index + 1) % count;
      pill.dataset.phrase = String(index);
      const after = pill.offsetWidth;
      if (before !== after) {
        pill.animate([{ width: before + 'px' }, { width: after + 'px' }], {
          duration: 380,
          easing: 'cubic-bezier(.22, 1, .36, 1)',
        });
      }
    }, 3500);
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(pill);
  pill.addEventListener('pointerenter', () => {
    hovered = true;
    update();
  });
  pill.addEventListener('pointerleave', () => {
    hovered = false;
    update();
  });
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
}
