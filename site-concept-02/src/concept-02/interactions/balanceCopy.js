export default function balanceCopy() {
  const targets = [
    ':is(main, footer) :is(h1, h2, h3, .type-lead)',
    '#hero-title .line-rise',
    'main .type-t3 + p',
    'main .faq details > p',
    '.hero-audience__label',
    '.hero-audience__desc',
    '.cepp-overview__benefit'
  ].join(', ');

    if (document.querySelector('main .balance-text')) return;

    document.querySelectorAll(':is(main, footer) h2.type-section').forEach(title => {
      title.querySelectorAll(':scope > .line-mask + .line-mask').forEach(line => {
        line.before(document.createTextNode(' '));
      });
    });

    document.querySelectorAll(targets).forEach(element => element.classList.add('balance-text'));

}
