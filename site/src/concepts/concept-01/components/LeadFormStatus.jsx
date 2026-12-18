import { LEAD_ENDPOINT, SIOLA_EMAIL } from '../submitLead';

/** Submit button, result message and the email fallback line shared by lead forms. */
export function LeadSubmit({ status, label, className = 'contact-page__submit' }) {
  const sending = status === 'sending';
  return (
    <>
      <button className={className} type="submit" disabled={sending} aria-busy={sending}>
        {sending ? 'Sending…' : LEAD_ENDPOINT ? label : 'Continue in email'}
      </button>
      {!LEAD_ENDPOINT && (
        <p className="lead-form__email type-body" role="status">
          {status === 'draft'
            ? 'Press Send in your email app to finish. If no draft opened, write to '
            : 'Your email app will open a draft addressed to '}
          <a href={'mailto:' + SIOLA_EMAIL}>{SIOLA_EMAIL}</a>.
          {status !== 'draft' && ' Review it, then press Send.'}
        </p>
      )}
    </>
  );
}

export function LeadFailure({ fallbackHref }) {
  return (
    <p className="type-body lead-form__error" role="alert">
      We couldn’t send your request. Please try again or{' '}
      <a href={fallbackHref}>email it to {SIOLA_EMAIL}</a>.
    </p>
  );
}

export function LeadEmailLine() {
  return (
    <p className="type-body text-graphite lead-form__email">
      Prefer email? Write to <a href={`mailto:${SIOLA_EMAIL}`}>{SIOLA_EMAIL}</a>
    </p>
  );
}

export function LeadHoneypot() {
  return (
    <label className="lead-form__trap" aria-hidden="true">
      Leave this field empty<input name="_gotcha" tabIndex={-1} autoComplete="off" />
    </label>
  );
}
