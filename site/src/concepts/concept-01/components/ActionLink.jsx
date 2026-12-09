export default function ActionLink({ href, variant = 'primary', arrow = variant !== 'text', className = '', children }) {
  return (
    <a
      href={href}
      className={`btn action-link action-link--${variant}${className ? ' ' + className : ''}`}
    >
      <span>{children}</span>
      {arrow && (
        <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 8h10.5M9 4l4 4-4 4" />
        </svg>
      )}
    </a>
  );
}
