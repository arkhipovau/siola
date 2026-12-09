export default function mountCoverMenu() {
  const header = document.querySelector('header');
  const cover = document.querySelector('[aria-labelledby="hero-title"] > .container-site');
  const scene = cover?.closest('.c02-opening-scene');
  if (!header || !scene) return;

  const update = () => {
    const coverEnd = scene.getBoundingClientRect().top + cover.offsetHeight;
    const height = header.offsetHeight;
    const photoCover = String(coverEnd > height);
    const compactNav = String(coverEnd <= 0);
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
