(() => {
  function mountOverlayMenu() {
    const header = document.querySelector('header');
    const burger = header?.querySelector('.burger');
    if (!burger || document.querySelector('.c01-overlay')) return;

    const closeSvg =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">' +
        '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>' +
      '</svg>';

    const overlay = document.createElement('div');
    overlay.className = 'c01-overlay';
    overlay.setAttribute('data-open', 'false');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Navigation');

    overlay.innerHTML =
      '<button class="c01-overlay__close" type="button" aria-label="Close menu">' + closeSvg + '</button>' +
      '<div class="c01-overlay__body">' +

        '<div class="c01-overlay__group">' +
          '<a class="c01-overlay__link c01-overlay__item" style="--i:0" href="/services/cepp">Early Payment</a>' +
          '<a class="c01-overlay__link c01-overlay__item" style="--i:1" href="/services/cepp#how-it-works">How it works</a>' +
          '<a class="c01-overlay__link c01-overlay__item" style="--i:2" href="/services">Products</a>' +
        '</div>' +

        '<div class="c01-overlay__divider c01-overlay__item" style="--i:3"></div>' +

        '<div class="c01-overlay__group">' +
          '<span class="c01-overlay__label c01-overlay__item" style="--i:4">Built for</span>' +
          '<a class="c01-overlay__link c01-overlay__link--small c01-overlay__item" style="--i:5" href="/contractors">Main contractors</a>' +
          '<a class="c01-overlay__link c01-overlay__link--small c01-overlay__item" style="--i:6" href="/suppliers">Suppliers &amp; subcontractors</a>' +
          '<a class="c01-overlay__link c01-overlay__link--small c01-overlay__item" style="--i:7" href="/partners">Financing partners</a>' +
        '</div>' +

        '<div class="c01-overlay__divider c01-overlay__item" style="--i:8"></div>' +

        '<div class="c01-overlay__group">' +
          '<a class="c01-overlay__link c01-overlay__link--small c01-overlay__item" style="--i:9" href="/about">About</a>' +
          '<a class="c01-overlay__link c01-overlay__link--small c01-overlay__item" style="--i:10" href="/contact">Contact</a>' +
        '</div>' +

        '<a class="c01-overlay__cta c01-overlay__item" style="--i:11" href="/contact?type=contractor">' +
          'Get started' +
        '</a>' +

      '</div>';

    header.after(overlay);

    function open() {
      overlay.dataset.open = 'true';
      document.body.style.overflow = 'hidden';
    }

    function close() {
      if (overlay.dataset.open !== 'true') return;
      overlay.querySelectorAll('.c01-overlay__item').forEach(function (el) {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = '';
      });
      overlay.dataset.open = 'false';
      document.body.style.overflow = '';
      if (burger.getAttribute('aria-expanded') !== 'false') {
        burger.setAttribute('aria-expanded', 'false');
      }
    }

    // Observe burger's aria-expanded — React toggles it on click.
    // We sync the overlay to it, letting React handle the click event.
    new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        if (mutations[i].attributeName === 'aria-expanded') {
          var expanded = burger.getAttribute('aria-expanded') === 'true';
          if (expanded && overlay.dataset.open !== 'true') {
            open();
          } else if (!expanded && overlay.dataset.open === 'true') {
            close();
          }
        }
      }
    }).observe(burger, { attributes: true, attributeFilter: ['aria-expanded'] });

    overlay.querySelector('.c01-overlay__close').addEventListener('click', close);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.dataset.open === 'true') close();
    });
  }

  function mountAudiencePreviews() {
    const examples = [
      { photo: 'contractors-crane.webp', status: 'Payment terms unchanged', detail: 'Due date · 13 Feb 2027' },
      { photo: 'concept-01-siola-truck.webp', status: 'Paid early', detail: 'Paid by a licensed financing partner' },
    ];
    const audience = document.querySelector('[aria-labelledby="audience-title"]');
    const amount = audience?.querySelector('img[src$="concept-01-siola-truck.webp"]')?.nextElementSibling?.children[1];
    if (!amount) return;

    for (const { photo, status, detail } of examples) {
      const image = audience.querySelector(`img[src$="${photo}"]`);
      const preview = image?.parentElement;
      const metric = image?.nextElementSibling;
      if (!metric || preview.classList.contains('c01-audience-preview')) continue;

      preview.classList.add('c01-audience-preview');
      image.alt = '';
      metric.className = 'c01-audience-preview__metric';
      const [label, originalAmount] = metric.children;
      label.className = 'c01-audience-preview__label';
      label.textContent = 'Invoice INV-0431';
      const invoiceAmount = amount.cloneNode(true);
      invoiceAmount.className = 'c01-audience-preview__amount';
      originalAmount.replaceWith(invoiceAmount);
      metric.insertAdjacentHTML('beforeend', `
        <div class="c01-audience-preview__status">
          <p>${status}</p>
          <p>${detail}</p>
        </div>
      `);
    }
  }

  function mountHighlights() {
    const track = document.querySelector('[aria-labelledby="bento-title"] > .container-site > div:has(> article)');
    if (!track || track.classList.contains('c01-highlights')) return;
    const cards = Array.from(track.children);
    if (cards.length < 2) return;

    track.classList.add('c01-highlights');
    const controls = document.createElement('div');
    controls.className = 'c01-card-controls';
    const dots = document.createElement('div');
    dots.className = 'c01-card-dots';
    dots.setAttribute('role', 'group');
    dots.setAttribute('aria-label', 'Choose a feature');
    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'c01-card-play';
    play.setAttribute('aria-label', 'Play cards');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = 0;
    let playing = false;
    let visible = false;
    let timer;

    function goTo(index) {
      const bounds = track.getBoundingClientRect();
      const card = cards[index].getBoundingClientRect();
      const offset = (card.left + card.right - bounds.left - bounds.right) / 2;
      track.scrollTo({
        left: track.scrollLeft + offset,
        behavior: reduced.matches ? 'instant' : 'smooth'
      });
    }

    function updateTimer() {
      clearInterval(timer);
      if (playing && visible && !document.hidden && !reduced.matches) {
        timer = setInterval(() => goTo((active + 1) % cards.length), 5600);
      }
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

    track.addEventListener('scroll', () => {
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
      if (closest === active) return;
      buttons[active].setAttribute('aria-current', 'false');
      active = closest;
      buttons[active].setAttribute('aria-current', 'true');
    }, { passive: true });

    play.addEventListener('click', () => setPlaying(!playing));
    track.addEventListener('pointerdown', () => setPlaying(false), { passive: true });
    track.addEventListener('focusin', () => setPlaying(false));
    document.addEventListener('visibilitychange', updateTimer);
    reduced.addEventListener('change', () => setPlaying(false));
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateTimer();
    }, { threshold: .35 });
    observer.observe(track);
    dots.append(...buttons);
    controls.append(dots, play);
    track.after(controls);
  }

  function mountSteps() {
    const list = document.querySelector('[aria-labelledby="how-title"] ol');
    const intro = document.querySelector('#how-title + .type-lead');
    if (!list || !intro || list.classList.contains('c01-steps')) return;
    const panels = Array.from(list.children);
    const labels = ['Approval', 'Request', 'Payment'];
    const statuses = ['Approved', 'Early payment offer', 'Paid early'];
    if (panels.length !== labels.length) return;
    const tabs = document.createElement('div');
    tabs.className = 'c01-step-tabs';
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-labelledby', 'how-title');

    const buttons = panels.map((panel, index) => {
      const [role, preview, title, description] = panel.children;
      const copy = document.createElement('div');
      copy.className = 'c01-step-copy';
      preview.classList.add('c01-step-preview');
      copy.append(role, title, description);
      panel.prepend(copy);

      const button = document.createElement('button');
      button.type = 'button';
      button.id = 'c01-step-' + (index + 1);
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-label', labels[index]);
      button.textContent = labels[index];
      const peek = document.createElement('span');
      peek.className = 'c01-step-peek';
      peek.setAttribute('aria-hidden', 'true');
      const invoice = document.createElement('span');
      invoice.textContent = 'INV-0431';
      peek.append(invoice, statuses[index]);
      button.append(peek);
      panel.id = 'c01-step-panel-' + (index + 1);
      panel.removeAttribute('data-reveal');
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', button.id);
      panel.tabIndex = 0;
      button.setAttribute('aria-controls', panel.id);
      return button;
    });

    function selectStep(index, focus = false) {
      buttons.forEach((button, position) => {
        const selected = position === index;
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
        panels[position].dataset.active = String(selected);
        panels[position].inert = !selected;
      });
      if (focus) buttons[index].focus();
    }

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => selectStep(index));
      button.addEventListener('keydown', event => {
        const rtl = getComputedStyle(tabs).direction === 'rtl';
        const count = buttons.length;
        const direction = rtl ? -1 : 1;
        const targets = {
          Home: 0,
          End: count - 1,
          ArrowRight: (index + direction + count) % count,
          ArrowLeft: (index - direction + count) % count
        };
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        selectStep(targets[event.key], true);
      });
    });

    selectStep(0);
    list.classList.add('c01-steps');
    list.setAttribute('role', 'presentation');
    const prompt = document.createElement('span');
    prompt.className = 'c01-step-prompt';
    prompt.textContent = 'Follow one invoice through';
    const sequence = document.createElement('span');
    sequence.className = 'c01-step-sequence';
    sequence.setAttribute('role', 'presentation');
    sequence.append(buttons[0]);
    for (const button of buttons.slice(1)) {
      const arrow = document.createElement('span');
      arrow.className = 'c01-step-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      sequence.append(arrow, button);
    }
    tabs.append(prompt, sequence);
    intro.replaceWith(tabs);
  }

  function mountSafeguards() {
    const track = document.querySelector('[aria-labelledby="safe-title"] > .container-site > ul');
    if (!track || track.classList.contains('c01-safeguards') || track.children.length < 2) return;
    track.classList.add('c01-safeguards');
    track.id = 'c01-safeguards';
    const controls = document.createElement('div');
    controls.className = 'c01-safeguard-buttons';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Safeguard controls');

    const buttons = ['Previous safeguard', 'Next safeguard'].map((label, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-controls', track.id);
      button.addEventListener('click', () => {
        const [first, second] = track.children;
        const step = Math.abs(second.offsetLeft - first.offsetLeft);
        const inlineDirection = getComputedStyle(track).direction === 'rtl' ? -1 : 1;
        track.scrollBy({
          left: (index === 0 ? -step : step) * inlineDirection,
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
      });
      return button;
    });

    function updateButtons() {
      const position = Math.abs(track.scrollLeft);
      buttons[0].disabled = position <= 2;
      buttons[1].disabled = position >= track.scrollWidth - track.clientWidth - 2;
    }

    track.addEventListener('scroll', updateButtons, { passive: true });
    const observer = new ResizeObserver(updateButtons);
    observer.observe(track);
    updateButtons();
    controls.append(...buttons);
    track.after(controls);
  }

  function mountStat() {
    const stat = document.querySelector('[aria-labelledby="why-band-title"] p[aria-hidden="true"]');
    if (!stat || stat.querySelector('bdi')) return;
    const unit = stat.lastElementChild;
    const range = document.createElement('bdi');
    range.dir = 'ltr';
    while (stat.firstChild !== unit) range.append(stat.firstChild);
    unit.classList.add('c01-stat-unit');
    stat.prepend(range);
  }

  function mountEyebrows() {
    const titles = {
      '#hero-title': 'Built for Saudi Arabia',
      '#audience-title': 'Who it’s for',
      '#bento-title': 'Early Payment',
      '#how-title': 'How it works',
      '#compare-title': 'Payment timeline',
      '#safe-title': 'Trust and compliance',
      '#why-band-title': 'Payment delays',
      '#faq-title': 'Support',
      'footer h2': 'Next steps'
    };
    for (const [selector, label] of Object.entries(titles)) {
      const heading = document.querySelector(selector);
      if (!heading || heading.previousElementSibling?.classList.contains('c01-eyebrow')) continue;
      const eyebrow = document.createElement('p');
      eyebrow.className = 'c01-eyebrow';
      eyebrow.textContent = label;
      heading.before(eyebrow);
    }
  }

  function fitInvoiceStatus() {
    const status = document.querySelector('.card-in .swap');
    if (!status || status.hasAttribute('data-fit-status')) return;
    status.dataset.fitStatus = '';

    const states = [...status.children];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = reduced.matches ? states.at(-1)
      : states.findLast(state => Number(getComputedStyle(state).opacity) > 0) || states[0];
    const fit = () => {
      status.style.inlineSize = `${active.offsetWidth}px`;
    };
    status.addEventListener('animationstart', event => {
      active = event.target;
      fit();
    });
    const observer = new ResizeObserver(fit);
    states.forEach(state => observer.observe(state));
    fit();
  }

  function mountConcept() {
    mountOverlayMenu();
    mountAudiencePreviews();
    mountHighlights();
    mountSteps();
    mountSafeguards();
    document.querySelectorAll([
      '[aria-labelledby="hero-title"] .stage-in',
      '[aria-labelledby="audience-title"] article > div:first-child',
      '[aria-labelledby="bento-title"] article ul',
      '[aria-labelledby="bento-title"] article > p + div',
      '[aria-labelledby="bento-title"] article > div:has(> span):not(:has(h3))',
      '.c01-step-preview',
      '.c01-step-peek',
      '[aria-labelledby="safe-title"] li > div:first-child',
    ].join(',')).forEach(preview => preview.classList.add('c01-product-ui'));
    mountStat();
    mountEyebrows();
    fitInvoiceStatus();
  }

  document.addEventListener('siola:concept-ready', mountConcept);
  if (window.__siolaMotion) mountConcept();
  window.addEventListener('load', mountConcept, { once: true });
})();
