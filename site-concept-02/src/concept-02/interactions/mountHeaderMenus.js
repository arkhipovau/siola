export default function mountHeaderMenus() {
  const header = document.querySelector('header');
  const toggles = Array.from(header.querySelectorAll('button[aria-controls]'));
  const events = new AbortController();
  const options = { signal: events.signal };
  let current;

  function setOpen(toggle, open) {
    const panel = document.getElementById(toggle.getAttribute('aria-controls'));
    toggle.setAttribute('aria-expanded', String(open));
    panel.dataset.open = String(open);
    panel.inert = !open;
    if (toggle.classList.contains('burger')) {
      document.documentElement.classList.toggle('c02-menu-open', open);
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
    }, options);
  }
  document.addEventListener('click', event => {
    const panel = current && document.getElementById(current.getAttribute('aria-controls'));
    if (current && !current.contains(event.target) && !panel.contains(event.target)) {
      setOpen(current, false);
    }
  }, options);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !current) return;
    const toggle = current;
    setOpen(toggle, false);
    toggle.focus();
  }, options);

  return () => {
    events.abort();
    document.documentElement.classList.remove('c02-menu-open');
  };
}
