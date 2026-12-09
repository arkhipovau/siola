export default function mountCoverMenu() {
  const header = document.querySelector('header');
  const cover = document.querySelector('[aria-labelledby="hero-title"] > .container-site');
  if (!header || !cover) return;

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
  return () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
  };
}
