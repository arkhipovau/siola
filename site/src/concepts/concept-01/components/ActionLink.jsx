export default function ActionLink({ href, variant = 'primary', arrow = variant !== 'text', className = '', children }) {
  return (
    <a
      href={href}
      className={`btn action-link action-link--${variant}${arrow ? ' button-02' : ''}${className ? ' ' + className : ''}`}
    >
      <span className={arrow ? 'inner' : undefined}>{children}</span>
      {arrow && (
        <span className="circle" aria-hidden="true">
          <span>
            <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 8h10.5M9 4l4 4-4 4" />
            </svg>
          </span>
        </span>
      )}
    </a>
  );
}
