// The site is a static export (Cloudflare assets), so forms post straight to a
// hosted form endpoint such as Formspree. Set NEXT_PUBLIC_LEAD_ENDPOINT at build time.
export const LEAD_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || '';
export const SIOLA_EMAIL = 'hello@siola.co';

const REQUEST_TIMEOUT_MS = 15000;

export function mailtoLink(subject, body) {
  return `mailto:${SIOLA_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Sends a lead to the form endpoint.
 * Resolves to { ok: true } or { ok: false, reason } and never throws.
 */
export async function submitLead(fields, { endpoint = LEAD_ENDPOINT, fetchImpl = globalThis.fetch } = {}) {
  if (!endpoint) return { ok: false, reason: 'not-configured' };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(fields),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.error('Lead submission failed', response.status);
      return { ok: false, reason: 'http-error' };
    }
    return { ok: true };
  } catch (error) {
    console.error('Lead submission failed', error);
    return { ok: false, reason: error.name === 'AbortError' ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
  }
}
