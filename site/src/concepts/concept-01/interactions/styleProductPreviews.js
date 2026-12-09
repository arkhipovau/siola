export default function styleProductPreviews() {
  document.querySelectorAll([
    '[aria-labelledby="hero-title"] .stage-in',
    '[aria-labelledby="audience-title"] article > div:first-child',
    '[aria-labelledby="bento-title"] article ul',
    '[aria-labelledby="bento-title"] article > p + div',
    '[aria-labelledby="bento-title"] article > div:has(> span):not(:has(h3))',
    '.c01-step-preview',
    '.c01-step-peek',
    '[aria-labelledby="safe-title"] li > div:first-child',
  ].join(',')).forEach(preview => preview.classList.add('c01-product-ui'));
}
