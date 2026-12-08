(() => {
  function mountOverview() {
    const canvas = document.querySelector('[aria-labelledby="hero-title"] .stage-in > div');
    if (!canvas || canvas.classList.contains('cepp-overview')) return;

    const grid = canvas.lastElementChild;
    const invoice = grid?.querySelector('article.card-in');
    const activity = grid?.querySelector('aside.card-in-right');
    const events = invoice?.querySelector('ol');
    const illustration = canvas.querySelector('.scroll-parallax');
    const dueDate = activity?.querySelector('dl:last-child dd')?.textContent.trim();
    if (!invoice || !activity || !events || !illustration || !dueDate) return;

    const term = document.createElement('article');
    term.className = 'cepp-overview__term load-in';
    term.style.setProperty('--d', '620');
    term.innerHTML = `
      <h2 class="cepp-overview__role">Contractors</h2>
      <p class="cepp-overview__number">90 <span>days</span></p>
      <div class="cepp-overview__term-detail">
        <p class="cepp-overview__benefit">Keep your payment terms</p>
        <p class="cepp-overview__due"></p>
      </div>
    `;
    term.querySelector('.cepp-overview__due').textContent = 'Example due date · ' + dueDate;

    const record = document.createElement('div');
    record.className = 'cepp-overview__record';
    const recordIntro = document.createElement('div');
    recordIntro.innerHTML = `
      <h2 class="cepp-overview__role">Suppliers &amp; subcontractors</h2>
      <p class="cepp-overview__benefit">Request early payment</p>
    `;
    const invoiceMeta = invoice.querySelector('.text-left > p:last-child');
    if (invoiceMeta) invoiceMeta.textContent = invoiceMeta.textContent.split(' · ').at(-1);
    record.append(recordIntro, illustration, invoice);

    const activityIntro = document.createElement('div');
    activityIntro.innerHTML = `
      <h2 class="cepp-overview__role">Financing partners</h2>
      <p class="cepp-overview__benefit">Choose which invoices to fund</p>
    `;
    events.querySelectorAll('.step-on > p + p').forEach(detail => {
      detail.textContent = detail.textContent.split(' · ', 1)[0];
    });
    activity.classList.add('cepp-overview__activity');
    activity.setAttribute('aria-label', 'Financing partners');
    activity.replaceChildren(activityIntro, events);

    grid.prepend(term, record);
    grid.classList.add('cepp-overview__grid');
    canvas.classList.add('cepp-overview');
  }

  function mountAtmosphere() {
    const footer = document.querySelector('footer');
    const copyright = footer?.querySelector(':scope > .container-site > p:last-child');
    if (!copyright || footer.hasAttribute('data-atmosphere')) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'footer-atmosphere';
    backdrop.setAttribute('aria-hidden', 'true');
    const stage = document.createElement('div');
    stage.className = 'footer-atmosphere-stage';
    stage.id = 'atmosphere';
    const controls = document.createElement('div');
    controls.className = 'footer-atmosphere-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Footer atmosphere');
    const label = document.createElement('span');
    label.textContent = 'Atmosphere';
    controls.append(label);

    const modes = new Map([
      ['blue', 'Blue hour'],
      ['dune', 'Dune'],
      ['palm', 'Palm grove'],
      ['rain', 'Rain'],
    ]);
    const scenes = new Map();
    const buttons = new Map();
    function selectAtmosphere(key) {
      for (const [mode, scene] of scenes) {
        const active = String(mode === key);
        scene.dataset.active = active;
        buttons.get(mode).setAttribute('aria-pressed', active);
      }
    }

    for (const [key, name] of modes) {
      const scene = document.createElement('div');
      scene.className = 'footer-atmosphere__scene';
      scene.dataset.scene = key;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.addEventListener('click', () => selectAtmosphere(key));
      scenes.set(key, scene);
      buttons.set(key, button);
      backdrop.append(scene);
      controls.append(button);
    }
    const grain = document.createElement('div');
    grain.className = 'footer-atmosphere__grain';
    backdrop.append(grain);

    const pause = document.createElement('button');
    pause.type = 'button';
    pause.className = 'footer-atmosphere__pause';
    pause.textContent = 'Pause motion';
    pause.addEventListener('click', () => {
      const paused = footer.dataset.atmospherePaused !== 'true';
      footer.dataset.atmospherePaused = String(paused);
      pause.textContent = paused ? 'Play motion' : 'Pause motion';
    });
    controls.append(pause);

    selectAtmosphere('blue');
    footer.dataset.atmosphere = '';
    footer.prepend(backdrop);
    stage.append(controls);
    copyright.before(stage);
    const observer = new IntersectionObserver(([entry]) => {
      footer.dataset.atmosphereVisible = String(entry.isIntersecting);
    });
    observer.observe(footer);
    if (location.hash === '#atmosphere') stage.scrollIntoView();
  }

  function mountConcept() {
    mountOverview();
    mountAtmosphere();
  }

  document.addEventListener('siola:concept-ready', mountConcept);
  if (window.__siolaMotion) mountConcept();
  window.addEventListener('load', mountAtmosphere, { once: true });
})();
