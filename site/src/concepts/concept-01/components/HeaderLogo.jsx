export default function HeaderLogo({ src = '/concept-01/Siolalogo.svg', height = 22 }) {
  return (
    <span className="site-brand-logo" style={{ '--brand-logo-height': `${height}px` }}>
      <img src={src} alt="" />
      <svg className="site-brand-logo__mark" viewBox="0 0 740 740" fill="#161616" stroke="#161616" strokeWidth="2" aria-hidden="true">
        <path d="M0 0H277.5V185H185V277.5H0Z" />
        <path d="M740 0V277.5H555V185H462.5V0Z" />
        <path d="M740 740H462.5V555H555V462.5H740Z" />
        <path d="M0 740V462.5H185V555H277.5V740Z" />
        {/* Cover every join with one continuous surface before the corners touch. */}
        <rect x="92.5" y="92.5" width="555" height="555" transform="scale(0)" />
      </svg>
    </span>
  );
}
