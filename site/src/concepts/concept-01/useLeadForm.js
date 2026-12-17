'use client';

import { useState } from 'react';
import { LEAD_ENDPOINT, mailtoLink, submitLead } from './submitLead';

/**
 * Form state for a lead form: idle → sending → sent | failed.
 * @param {(data: FormData) => { subject: string, fields: Record<string, string>, body: string }} buildLead
 */
export default function useLeadForm(buildLead) {
  const [status, setStatus] = useState('idle');
  const [fallbackHref, setFallbackHref] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get('_gotcha')) return; // honeypot filled: a bot

    const { subject, fields, body } = buildLead(data);
    const mailto = mailtoLink(subject, body);
    if (!LEAD_ENDPOINT) {
      window.location.href = mailto;
      setStatus('draft');
      return;
    }
    setFallbackHref(mailto);
    setStatus('sending');
    const result = await submitLead({ _subject: subject, ...fields });
    setStatus(result.ok ? 'sent' : 'failed');
  }

  return { status, fallbackHref, handleSubmit };
}
