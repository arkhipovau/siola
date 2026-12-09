export default function mountSafeguards() {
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
