export default function mountDesktopMenu() {
  const nav = document.querySelector('header nav[aria-label="Main"]');
  const items = [...nav.querySelectorAll('button[aria-controls]')].map(button => ({
    button,
    panel: document.getElementById(button.getAttribute('aria-controls')),
  }));
  let active = null;
  let closeTimer;
  let openedByHover = false;
  let ignoreHoverUntil = 0;

  function select(item) {
    clearTimeout(closeTimer);
    active = item;
    openedByHover = false;
    for (const entry of items) {
      const open = entry === item;
      entry.button.setAttribute('aria-expanded', String(open));
      entry.panel.dataset.open = String(open);
      entry.panel.inert = !open;
    }
  }

  select(null);
  for (const item of items) {
    const wrapper = item.button.parentElement;
    wrapper.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && performance.now() >= ignoreHoverUntil) {
        select(item);
        openedByHover = true;
      }
    });
    wrapper.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') closeTimer = setTimeout(() => select(null), 160);
    });
    item.button.addEventListener('click', () => select(active === item && !openedByHover ? null : item));
    item.panel.addEventListener('click', event => {
      if (event.target.closest('a')) {
        ignoreHoverUntil = performance.now() + 500;
        select(null);
      }
    });
  }

  document.addEventListener('click', event => {
    if (!nav.contains(event.target)) select(null);
  });
  window.addEventListener('hashchange', () => select(null));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !active) return;
    active.button.focus();
    select(null);
  });
}
