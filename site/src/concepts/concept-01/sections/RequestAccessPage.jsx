'use client';

import { portalUrl } from '../portal';
import { useEffect, useState } from 'react';
import { contractorInvitation } from '../contractorInvitation';
import useLeadForm from '../useLeadForm';
import HeaderLogo from '../components/HeaderLogo';
import { LeadFailure, LeadHoneypot, LeadSubmit } from '../components/LeadFormStatus';

const roles = [
  { value: 'anchor', title: 'Main contractor', description: 'Set up a programme' },
  { value: 'supplier', title: 'Supplier', description: 'Get paid early' },
  { value: 'partner', title: 'Licensed agent', description: 'Manage early payments' },
];

function buildApplication(data) {
  const role = roles.find(item => item.value === data.get('role'));
  const fields = {
    role: role.title,
    name: data.get('name'),
    company: data.get('company'),
    email: data.get('email'),
    phone: `+966 ${data.get('phone')}`,
    cr: data.get('cr'),
  };
  const body = [
    `Role: ${fields.role}`,
    `Full name: ${fields.name}`,
    `Company: ${fields.company}`,
    `Work email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `Commercial registration: ${fields.cr}`,
    'I agree to the Terms of Use and Privacy Policy.',
  ].join('\n');
  return { subject: role.value === 'partner' ? 'CEPP financing partnership' : 'Siola access application', fields, body };
}

export default function RequestAccessPage() {
  const { status, fallbackHref, handleSubmit } = useLeadForm(buildApplication);
  const [selectedRole, setSelectedRole] = useState('anchor');

  useEffect(() => {
    const role = new URLSearchParams(window.location.search).get('role');
    if (roles.some(item => item.value === role)) setSelectedRole(role);
  }, []);

  return (
    <>
      <header className="access-header">
        <div className="container-site access-header__inner">
          <a href="/" aria-label="Siola home"><HeaderLogo height={25} /></a>
          <a className="access-header__signin" href={portalUrl} data-portal="">Have an account? <span>Sign in</span></a>
        </div>
      </header>
      <main id="main" className="access-page">
        <section className="container-site access-page__content" aria-labelledby="access-heading">
          <div className="access-page__intro">
            <h1 id="access-heading" className="type-section">Join Siola.</h1>
            <p className="type-body text-graphite">Tell us how you&apos;ll use Siola. We reply within two business days.</p>
          </div>
          {status === 'sent' ? (
            <div className="access-form lead-form__sent" role="status">
              <h2 className="type-ui-title">Application sent.</h2>
              <p className="type-body text-graphite">{selectedRole === 'partner' ? 'We’ll reply to your work email within two business days to discuss programme requirements and the next steps for onboarding.' : 'Thank you. We’ll reply to your work email within two business days with the next steps.'}</p>
            </div>
          ) : (
          <form className="access-form" onSubmit={handleSubmit}>
            <fieldset className="access-form__roles">
              <legend className="sr-only">Your role</legend>
              {roles.map(role => (
                <label className="access-form__role" key={role.value}>
                  <input type="radio" name="role" value={role.value} checked={role.value === selectedRole} onChange={() => setSelectedRole(role.value)} required />
                  <span className="access-form__role-title">{role.title}</span>
                  <span className="access-form__role-copy">{role.description}</span>
                </label>
              ))}
            </fieldset>
            {selectedRole === 'supplier' && (
              <p className="access-form__eligibility type-body">
                Your contractor must be enrolled and nominate your company. If they haven’t joined yet, <a href={contractorInvitation}>invite your contractor</a>.
              </p>
            )}
            <div className="access-form__fields">
              <label>Full name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
              <label>Company<input name="company" autoComplete="organization" placeholder="Company name" required /></label>
              <label>Work email<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
              <label>Phone<span className="access-form__phone"><span aria-hidden="true">+966</span><input name="phone" type="tel" autoComplete="tel-national" inputMode="tel" placeholder="5X XXX XXXX" required /></span></label>
              <label className="access-form__wide">Commercial registration (CR)<input name="cr" inputMode="numeric" placeholder="10XXXXXXXX" required /></label>
            </div>
            <label className="contact-page__consent"><input name="consent" type="checkbox" required /><span>I have read and agree to the <a href="https://siola.co/terms" target="_blank" rel="noreferrer">Terms of Use</a> and the <a href="https://siola.co/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>.</span></label>
            <LeadHoneypot />
            <LeadSubmit status={status} label="Send application" className="contact-page__submit access-form__submit" />
            {status === 'failed' && <LeadFailure fallbackHref={fallbackHref} />}
          </form>
          )}
          <p className="access-page__contact type-body text-graphite">Prefer to talk first? <a href="/contact">Contact the team</a></p>
        </section>
      </main>
    </>
  );
}
