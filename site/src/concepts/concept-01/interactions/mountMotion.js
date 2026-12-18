import Lenis from 'lenis';

export default function mountMotion() {
  const root = document.documentElement;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let observer;
  let scroll;

  function sync() {
    observer?.disconnect();
    scroll?.destroy();
    const elements = [...document.querySelectorAll(
      '[data-reveal], [data-draw], main :is(h2, h3, .c01-eyebrow)'
    )];

    root.classList.toggle('motion', !preference.matches);
    if (preference.matches || !('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('is-in'));
      return;
    }

    scroll = new Lenis({
      autoRaf: true,
      lerp: .11,
      wheelMultiplier: 1,
      stopInertiaOnNavigate: true,
    });
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
    elements.filter(element => !element.classList.contains('is-in')).forEach(element => observer.observe(element));
  }

  sync();
  root.dataset.motionReady = '';
  preference.addEventListener('change', sync);

  return () => {
    preference.removeEventListener('change', sync);
    observer?.disconnect();
    scroll?.destroy();
  };
}
