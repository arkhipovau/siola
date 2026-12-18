import Script from 'next/script';
import Review from '../review/Review';

const stylesheets = [
  'fallback-fonts',
  'foundation',
  'concept-tokens',
  'concept-01',
  'concept-timeline',
  'concept-navigation',
  'wordmark',
  'concept-balance',
  'site-pages',
];

const motionBoot = `(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.classList.add('motion');
  setTimeout(() => {
    if (!root.hasAttribute('data-motion-ready')) root.classList.remove('motion');
  }, 3000);
})();`;

const loaderBoot = `(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (location.pathname === '/concept-01b') return;

  const root = document.documentElement;
  const preview = new URLSearchParams(location.search).get('loader');
  const variant = preview === 'assemble' ? 'assemble' : 'loader';
  const isPreview = preview === 'loader' || preview === 'assemble';
  const show = () => { root.dataset.siolaLoader = variant; };
  const reveal = setTimeout(show, isPreview ? 0 : 180);
  const fallback = setTimeout(finish, 3600);

  function finish() {
    clearTimeout(reveal);
    clearTimeout(fallback);
    delete root.dataset.siolaLoader;
  }

  function onLoad() {
    if (isPreview) setTimeout(finish, 1300);
    else finish();
  }

  if (document.readyState === 'complete') onLoad();
  else window.addEventListener('load', onLoad, { once: true });
  window.addEventListener('focusin', finish, { once: true });
})();`;

export const metadata = {
  metadataBase: new URL('https://siola.co'),
  title: 'Siola — Concept 01',
  description: 'Siola is the technology platform for construction.',
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: '/favicon.ico?v=3', sizes: '16x16 32x32 48x48 64x64' },
      { url: '/concept-01/icon.svg?v=3', type: 'image/svg+xml', sizes: 'any' },
    ],
  },
  openGraph: {
    type: 'website',
    siteName: 'Siola',
    title: 'Siola — We build software for construction',
    description: 'The technology platform for construction. Built for Saudi Arabia.',
    images: [{ url: '/concept-01/og-image.png', width: 1200, height: 630, alt: 'Siola — We build software for construction' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Siola — We build software for construction',
    description: 'The technology platform for construction. Built for Saudi Arabia.',
    images: ['/concept-01/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className="geist-font arabic-font" suppressHydrationWarning>
      <head>
        {stylesheets.map(name => (
          <link key={name} rel="stylesheet" href={`/concept-01/css/${name}.css`} />
        ))}
      </head>
      <body>
        <Script id="siola-motion" strategy="beforeInteractive">{motionBoot}</Script>
        <Script id="siola-loader" strategy="beforeInteractive">{loaderBoot}</Script>
        <div className="siola-preloader" aria-hidden="true" />
        {children}
        <Review />
      </body>
    </html>
  );
}
