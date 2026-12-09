export default function mountHeaderMenus() {
  const header = document.querySelector('header');
  const toggles = Array.from(header.querySelectorAll('button[aria-controls]'));
  const events = new AbortController();
  const options = { signal: events.signal };
  const desktop = matchMedia('(min-width: 1024px)');
  let current;
  let hovered = false;
  let hoverTimer;

  const panelFor = toggle => document.getElementById(toggle.getAttribute('aria-controls'));
  const isMobile = toggle => toggle.classList.contains('burger');

  function setOpen(toggle, open) {
    const panel = panelFor(toggle);
    toggle.setAttribute('aria-expanded', String(open));
    panel.dataset.open = String(open);
    panel.inert = !open;
    if (isMobile(toggle)) {
      document.documentElement.classList.toggle('c02-menu-open', open);
      const arabic = document.documentElement.lang === 'ar';
      toggle.setAttribute('aria-label', open
        ? arabic ? 'إغلاق القائمة' : 'Close menu'
        : arabic ? 'فتح القائمة' : 'Open menu');
    }
    current = open ? toggle : undefined;
  }

  function close() {
    clearTimeout(hoverTimer);
    if (current) setOpen(current, false);
    hovered = false;
  }

  function open(toggle, onHover = false) {
    close();
    setOpen(toggle, true);
    hovered = onHover;
  }

  for (const toggle of toggles) {
    toggle.addEventListener('click', () => {
      clearTimeout(hoverTimer);
      if (current !== toggle) open(toggle);
      else if (hovered) hovered = false;
      else close();
    }, options);

    if (isMobile(toggle)) continue;
    const wrapper = toggle.parentElement;
    const panel = panelFor(toggle);
    wrapper.addEventListener('pointerenter', event => {
      if (!desktop.matches || event.pointerType !== 'mouse') return;
      clearTimeout(hoverTimer);
      if (current === toggle) return;
      hoverTimer = setTimeout(() => open(toggle, true), current ? 0 : 70);
    }, options);
    wrapper.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(hoverTimer);
      if (current !== toggle || !hovered || panel.contains(document.activeElement)) return;
      hoverTimer = setTimeout(close, 240);
    }, options);
    toggle.addEventListener('keydown', event => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      if (current !== toggle) open(toggle);
      hovered = false;
      panel.querySelector('a[href]')?.focus();
    }, options);

    const preview = panel.querySelector('[data-nav-preview]');
    for (const link of preview?.querySelectorAll('[data-preview-index]') ?? []) {
      const showPreview = () => { preview.dataset.navPreview = link.dataset.previewIndex; };
      link.addEventListener('pointerenter', showPreview, options);
      link.addEventListener('focus', showPreview, options);
    }
  }

  document.addEventListener('click', event => {
    if (!current) return;
    const panel = panelFor(current);
    const target = event.target;
    if ((!current.contains(target) && !panel.contains(target)) || target.closest('a[href]')) close();
  }, options);
  document.addEventListener('focusin', event => {
    if (current && !isMobile(current) && !current.parentElement.contains(event.target)) close();
  }, options);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !current) return;
    const toggle = current;
    close();
    toggle.focus();
  }, options);
  desktop.addEventListener('change', close, options);

  return () => {
    close();
    events.abort();
  };
}
