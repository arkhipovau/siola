export default function mountProductDock() {
  const frame = document.querySelector('.c01-product-frame');
  if (!frame) return;

  const preview = frame.querySelector('.stage-in');
  const disclosure = frame.querySelector('.c01-product-disclosure');
  const button = disclosure.querySelector('button');
  const dialog = frame.querySelector('#cepp-dialog');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frameId = 0;
  let revealTimer;
  let revealed = reducedMotion.matches || !('IntersectionObserver' in window);

  function position() {
    frameId = 0;
    const photo = preview.getBoundingClientRect();
    const inset = -button.offsetTop - button.offsetHeight;
    const restingTop = photo.bottom - inset - button.offsetHeight;
    const dockTop = window.innerHeight - inset - button.offsetHeight;
    const top = Math.min(restingTop, Math.max(photo.top + inset, dockTop));
    disclosure.style.setProperty('--c01-product-dock-shift', `${top - restingTop}px`);
  }

  function schedule() {
    if (!frameId) frameId = requestAnimationFrame(position);
  }

  function reveal() {
    revealed = true;
    clearTimeout(revealTimer);
    disclosure.removeAttribute('data-dock-pending');
    observer?.disconnect();
  }

  const observer = revealed ? null : new IntersectionObserver(([entry]) => {
    clearTimeout(revealTimer);
    if (entry.isIntersecting && entry.intersectionRatio >= .2) {
      revealTimer = setTimeout(reveal, 700);
    }
  }, { threshold: .2 });

  function onMotionChange(event) {
    if (event.matches && !revealed) reveal();
  }

  if (observer) {
    disclosure.setAttribute('data-dock-pending', '');
    observer.observe(preview);
  }
  function openDialog() {
    dialog.showModal();
  }

  function onDialogClick(event) {
    if (event.target === dialog || event.target.closest('.c01-product-close, a')) dialog.close();
  }

  button.addEventListener('click', openDialog);
  dialog.addEventListener('click', onDialogClick);
  button.addEventListener('focus', reveal);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reducedMotion.addEventListener('change', onMotionChange);
  position();

  return () => {
    observer?.disconnect();
    clearTimeout(revealTimer);
    cancelAnimationFrame(frameId);
    disclosure.removeAttribute('data-dock-pending');
    disclosure.style.removeProperty('--c01-product-dock-shift');
    button.removeEventListener('click', openDialog);
    dialog.removeEventListener('click', onDialogClick);
    button.removeEventListener('focus', reveal);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    reducedMotion.removeEventListener('change', onMotionChange);
  };
}
