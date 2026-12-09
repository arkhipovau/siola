export default function mountMotion() {
  const root = document.documentElement;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let observer;

  function sync() {
    observer?.disconnect();
    const enabled = !preference.matches && 'IntersectionObserver' in window;
    root.classList.toggle('motion', enabled);
    if (!enabled) return;

    observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-in');
        observer.unobserve(target);
      }
    });
    document.querySelectorAll('[data-reveal]:not(.is-in), [data-draw]:not(.is-in)')
      .forEach(element => observer.observe(element));
  }

  sync();
  preference.addEventListener('change', sync);
  return () => {
    observer?.disconnect();
    preference.removeEventListener('change', sync);
    root.classList.remove('motion');
  };
}
