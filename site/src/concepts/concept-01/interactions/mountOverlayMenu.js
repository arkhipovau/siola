export default function mountOverlayMenu() {
  const header = document.querySelector('header');
  const burger = header?.querySelector('.burger');
  const overlay = document.getElementById('concept-menu');
  if (!burger || !overlay) return;

  function open() {
    overlay.dataset.open = 'true';
    overlay.inert = false;
    burger.setAttribute('aria-expanded', 'true');
    // The panel may still be hidden while its opening transition starts.
    requestAnimationFrame(() => {
      if (overlay.dataset.open === 'true') overlay.querySelector('.c01-overlay__close').focus({ preventScroll: true });
    });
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
    overlay.inert = true;
    burger.focus({ preventScroll: true });
    if (burger.getAttribute('aria-expanded') !== 'false') {
      burger.setAttribute('aria-expanded', 'false');
    }
  }

  overlay.inert = true;
  burger.setAttribute('aria-haspopup', 'dialog');
  burger.setAttribute('aria-controls', overlay.id);
  burger.addEventListener('click', () => {
    if (overlay.dataset.open === 'true') close();
    else open();
  });

  overlay.querySelector('.c01-overlay__close').addEventListener('click', close);

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay || e.target.closest('a')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (overlay.dataset.open !== 'true') return;
    if (e.key === 'Escape') close();
    if (e.key !== 'Tab') return;

    const controls = [...overlay.querySelectorAll('button, a[href]')];
    if (!overlay.contains(document.activeElement)) {
      e.preventDefault();
      (e.shiftKey ? controls.at(-1) : controls[0]).focus();
      return;
    }
    const boundary = e.shiftKey ? controls[0] : controls.at(-1);
    if (document.activeElement !== boundary) return;
    e.preventDefault();
    (e.shiftKey ? controls.at(-1) : controls[0]).focus();
  });
}
