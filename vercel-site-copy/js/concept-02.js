(() => {
  function mountHeaderMenus() {
    const header = document.querySelector('header');
    const toggles = Array.from(header.querySelectorAll('button[aria-controls]'));
    let current;

    function setOpen(toggle, open) {
      const panel = document.getElementById(toggle.getAttribute('aria-controls'));
      toggle.setAttribute('aria-expanded', String(open));
      panel.dataset.open = String(open);
      panel.inert = !open;
      if (toggle.classList.contains('burger')) {
        const arabic = document.documentElement.lang === 'ar';
        toggle.setAttribute('aria-label', open
          ? arabic ? 'إغلاق القائمة' : 'Close menu'
          : arabic ? 'فتح القائمة' : 'Open menu');
      }
      current = open ? toggle : undefined;
    }

    for (const toggle of toggles) {
      toggle.addEventListener('click', () => {
        const reopen = current !== toggle;
        if (current) setOpen(current, false);
        if (reopen) setOpen(toggle, true);
      });
    }
    document.addEventListener('click', event => {
      const panel = current && document.getElementById(current.getAttribute('aria-controls'));
      if (current && !current.contains(event.target) && !panel.contains(event.target)) {
        setOpen(current, false);
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !current) return;
      const toggle = current;
      setOpen(toggle, false);
      toggle.focus();
    });
  }

  function mountMotion() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('motion');
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-in');
        observer.unobserve(target);
      }
    });
    document.querySelectorAll('[data-reveal], [data-draw]').forEach(element => observer.observe(element));
  }

  function mountCoverMenu() {
    const header = document.querySelector('header');
    const cover = document.querySelector('[aria-labelledby="hero-title"] > .container-site');
    if (!header || !cover || header.hasAttribute('data-photo-cover')) return;

    const update = () => {
      const bounds = cover.getBoundingClientRect();
      const height = header.offsetHeight;
      const photoCover = String(bounds.bottom > height);
      const compactNav = String(bounds.bottom <= 0);
      if (header.dataset.photoCover !== photoCover) header.dataset.photoCover = photoCover;
      if (header.dataset.compactNav !== compactNav) header.dataset.compactNav = compactNav;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  function mountWorkflow() {
    const section = document.querySelector('[aria-labelledby="how-title"]');
    const list = section?.querySelector('ol');
    if (!list || list.classList.contains('cepp-workflow__panels')) return;

    const panels = Array.from(list.children);
    const headings = panels.map(panel => panel.querySelector('h3')?.textContent.trim());
    if (panels.length !== 3 || headings.some(heading => !heading)) return;

    const layout = document.createElement('div');
    layout.className = 'cepp-workflow';
    const tabs = document.createElement('div');
    tabs.className = 'cepp-workflow__steps';
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-orientation', 'vertical');
    tabs.setAttribute('aria-labelledby', 'how-title');

    const buttons = panels.map((panel, index) => {
      const button = document.createElement('button');
      const number = document.createElement('span');
      const label = document.createElement('span');
      button.type = 'button';
      button.id = 'cepp-step-' + (index + 1);
      button.setAttribute('role', 'tab');
      number.className = 'cepp-workflow__number';
      number.textContent = String(index + 1).padStart(2, '0');
      label.textContent = headings[index];
      button.append(number, label);
      panel.id = 'cepp-panel-' + (index + 1);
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
        panels[position].hidden = !selected;
      });
      if (focus) buttons[index].focus();
    }

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => selectStep(index));
      button.addEventListener('keydown', event => {
        const direction = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -1, ArrowRight: 1 };
        let next;
        if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = buttons.length - 1;
        else if (event.key in direction) next = (index + direction[event.key] + buttons.length) % buttons.length;
        else return;
        event.preventDefault();
        selectStep(next, true);
      });
    });

    list.classList.add('cepp-workflow__panels');
    list.setAttribute('role', 'presentation');
    tabs.append(...buttons);
    selectStep(0);
    list.before(layout);
    layout.append(tabs, list);
  }

  mountWorkflow();
  mountCoverMenu();
  mountHeaderMenus();
  document.dispatchEvent(new Event('siola:concept-ready'));
  mountMotion();
})();
