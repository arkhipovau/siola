const stylesheets = [
  'fallback-fonts',
  'foundation',
  'concept-tokens',
  'concept-01',
  'concept-timeline',
  'concept-navigation',
  'wordmark',
  'concept-balance',
];

const motionBoot = `(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.classList.add('motion');
  setTimeout(() => {
    if (!root.hasAttribute('data-motion-ready')) root.classList.remove('motion');
  }, 3000);
})();`;

export const metadata = {
  title: 'Siola — Concept 01',
  description: 'Siola connects contractors, suppliers and financing partners through the Contractor Early Payment Programme.',
  robots: { index: false, follow: false },
  icons: { icon: '/concept-01/icon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className="geist-font arabic-font" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
        {stylesheets.map(name => (
          <link key={name} rel="stylesheet" href={`/concept-01/css/${name}.css`} />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
