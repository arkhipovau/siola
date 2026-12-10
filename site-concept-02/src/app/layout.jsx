const stylesheets = [
  'fallback-fonts',
  'foundation',
  'concept-tokens',
  'concept-navigation',
  'wordmark',
  'concept-02-dock',
  'concept-02',
  'concept-02-dashboard',
  'concept-balance',
  'concept-02b',
];

export const metadata = {
  title: 'Siola — Concept 02',
  description: 'Siola builds software for construction. CEPP enables early payment on approved invoices through licensed partners.',
  robots: { index: false, follow: false },
  icons: { icon: '/concept-02/icon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className="geist-font arabic-font" suppressHydrationWarning>
      <head>
        {stylesheets.map(name => (
          <link key={name} rel="stylesheet" href={`/concept-02/css/${name}.css`} />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
