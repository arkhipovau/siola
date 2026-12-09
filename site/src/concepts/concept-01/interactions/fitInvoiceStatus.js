export default function fitInvoiceStatus() {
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
