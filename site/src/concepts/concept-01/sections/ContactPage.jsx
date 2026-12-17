'use client';

import { useEffect, useState } from 'react';
import useLeadForm from '../useLeadForm';
import { LeadFailure, LeadHoneypot, LeadSubmit } from '../components/LeadFormStatus';

function buildEnquiry(data) {
  const fields = {
    name: data.get('name'), email: data.get('email'), message: data.get('message'),
    company: data.get('company'), role: data.get('role'),
  };
  const body = [fields.message, '', 'Name: ' + fields.name, 'Work email: ' + fields.email,
    'Company: ' + fields.company, 'Role: ' + fields.role].join('\n');
  return { subject: data.get('topic') === 'demo' ? 'CEPP demo request' : 'Enquiry from Siola website', fields, body };
}

export default function ContactPage() {
  const [demo, setDemo] = useState(false);
  const [role, setRole] = useState('');
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setDemo(query.get('topic') === 'demo');
    if (query.get('role') === 'funder') setRole('Funder');
  }, []);
  const { status, fallbackHref, handleSubmit } = useLeadForm(buildEnquiry);

  return (
    <section className="contact-page bg-paper" aria-labelledby="contact-heading">
      <div className="container-site contact-page__layout">
        <div className="contact-page__intro">
          <p className="c01-eyebrow">Contact</p>
          <h1 id="contact-heading" className="type-section">{demo ? 'Request a CEPP demo.' : 'Get in touch.'}</h1>
          <p className="type-body text-graphite">We reply within two business days.</p>
        </div>
        {status === 'sent' ? (
          <div className="contact-page__form lead-form__sent" role="status">
            <h2 className="type-ui-title">Message sent.</h2>
            <p className="type-body text-graphite">Thank you. We’ll reply within two business days.</p>
          </div>
        ) : (
        <form className="contact-page__form" onSubmit={handleSubmit}>
          <label className="contact-page__field" htmlFor="contact-name">Name<input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label className="contact-page__field" htmlFor="contact-email">Work email<input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
          <input type="hidden" name="topic" value={demo ? 'demo' : 'contact'} />
          <label className="contact-page__field">Company<input name="company" autoComplete="organization" placeholder="Company name" required={demo} /></label>
          <label className="contact-page__field">Your role
            <select name="role" value={role} onChange={event => setRole(event.target.value)} required={demo}>
              <option value="">Choose a role</option>
              <option>Main contractor</option>
              <option>Supplier</option>
              <option>Licensed agent</option>
              <option>Funder</option>
              <option>Other</option>
            </select>
          </label>
          <label className="contact-page__field contact-page__field--wide" htmlFor="contact-message">{demo ? 'What would you like to see? (optional)' : 'Message'}<textarea id="contact-message" name="message" rows={4} required={!demo} /></label>
          <label className="contact-page__consent"><input type="checkbox" name="consent" required /><span>I agree to the <a href="https://siola.co/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>.</span></label>
          <LeadHoneypot />
          <LeadSubmit status={status} label={demo ? 'Request a demo' : 'Send message'} />
          {status === 'failed' && <LeadFailure fallbackHref={fallbackHref} />}
        </form>
        )}
        <div className="contact-page__details type-body">
          <a className="contact-page__email" href="mailto:hello@siola.co">hello@siola.co</a>
          <p className="text-graphite">Riyadh, Saudi Arabia</p>
        </div>
      </div>
    </section>
  );
}
