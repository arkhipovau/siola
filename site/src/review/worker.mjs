import { MAX_COMMENT_LENGTH, reviewPage } from './limits.mjs';

const API = '/api/review/';
const COOKIE = 'siola_review';
const SESSION_SECONDS = 7 * 24 * 60 * 60;
const PAGES = new Set(['/', '/concept-01b', '/cepp', '/about', '/contact', '/request-access']);
const ANCHOR = /^[a-z][a-z0-9-]{0,79}$/;
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const encoder = new TextEncoder();

function json(data, status = 200, headers) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  });
}

function failure(error, status) {
  return json({ error }, status);
}

function toHex(bytes) {
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function signature(secret, value) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return toHex(await crypto.subtle.sign('HMAC', key, encoder.encode(value)));
}

function equalDigests(first, second) {
  if (first.length !== second.length) return false;
  let difference = 0;
  for (let i = 0; i < first.length; i++) difference |= first.charCodeAt(i) ^ second.charCodeAt(i);
  return difference === 0;
}

async function getRole(request, codes) {
  const cookie = (request.headers.get('Cookie') || '').split(/;\s*/).find(part => part.startsWith(COOKIE + '='));
  const [role, expires, signed] = cookie?.slice(COOKIE.length + 1).split('.') || [];
  if (!Object.hasOwn(codes, role) || !/^\d{10}$/.test(expires) || !/^[0-9a-f]{64}$/.test(signed)) return null;
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return null;
  return equalDigests(await signature(codes[role], role + '.' + expires), signed) ? role : null;
}

function sessionCookie(value, maxAge, url) {
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  return COOKIE + '=' + value + '; Path=/api/review; HttpOnly; SameSite=Strict; Max-Age=' + maxAge
    + (local && url.protocol === 'http:' ? '' : '; Secure');
}

async function readJson(request) {
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json' || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let length = 0;
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      length += value.byteLength;
      if (length > 16384) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
  } catch {
    return null;
  }
}

async function login(credentials, codes, url) {
  const code = credentials?.code;
  if (typeof code !== 'string' || code.length > 128) return failure('Invalid review code.', 401);
  const candidate = toHex(await crypto.subtle.digest('SHA-256', encoder.encode(code)));
  let role;
  for (const [name, secret] of Object.entries(codes)) {
    const expected = toHex(await crypto.subtle.digest('SHA-256', encoder.encode(secret)));
    if (equalDigests(candidate, expected)) role = name;
  }
  if (!role) return failure('Invalid review code.', 401);
  const payload = role + '.' + (Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  const signed = await signature(codes[role], payload);
  return json({ role }, 200, { 'Set-Cookie': sessionCookie(payload + '.' + signed, SESSION_SECONDS, url) });
}

async function getComments(db, page) {
  const { results } = await db.prepare(
    'SELECT id, anchor, parent_id, author, body, created_at, resolved_at FROM review_comments WHERE page = ? ORDER BY created_at, id'
  ).bind(page).all();
  return json({ comments: results });
}

async function addComment(db, input, page, role) {
  const { id, anchor, parentId, body } = input;
  if (typeof id !== 'string' || !ID.test(id) || typeof anchor !== 'string' || !ANCHOR.test(anchor)
    || typeof body !== 'string' || !body.trim() || body.trim().length > MAX_COMMENT_LENGTH
    || (parentId !== null && (typeof parentId !== 'string' || !ID.test(parentId)))) {
    return failure('Check the comment text and try again.', 400);
  }

  const message = body.trim();
  const createdAt = new Date().toISOString();
  const query = parentId === null
    ? db.prepare('INSERT INTO review_comments (id, page, anchor, author, body, created_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING')
      .bind(id, page, anchor, role, message, createdAt)
    : db.prepare(`INSERT INTO review_comments (id, page, anchor, parent_id, author, body, created_at)
      SELECT ?, page, anchor, id, ?, ?, ? FROM review_comments
      WHERE id = ? AND page = ? AND anchor = ? AND parent_id IS NULL AND resolved_at IS NULL
      ON CONFLICT(id) DO NOTHING`).bind(id, role, message, createdAt, parentId, page, anchor);

  const { meta } = await query.run();
  if (meta.changes) return json({ id }, 201);

  const saved = await db.prepare('SELECT id FROM review_comments WHERE id = ? AND page = ? AND anchor = ? AND parent_id IS ? AND author = ? AND body = ?')
    .bind(id, page, anchor, parentId, role, message).first();
  return saved ? json({ id }) : failure('This thread has changed. Refresh the comments and try again.', 409);
}

async function updateThread(db, input, page) {
  if (typeof input.id !== 'string' || !ID.test(input.id) || typeof input.resolved !== 'boolean') {
    return failure('Invalid thread update.', 400);
  }
  const { meta } = await db.prepare(`UPDATE review_comments SET resolved_at = CASE WHEN ? THEN coalesce(resolved_at, ?) ELSE NULL END
    WHERE id = ? AND page = ? AND parent_id IS NULL`)
    .bind(Number(input.resolved), new Date().toISOString(), input.id, page).run();
  return meta.changes ? json({ id: input.id }) : failure('Thread not found.', 404);
}

async function review(request, env, url) {
  if (request.method !== 'GET' && request.method !== 'POST') return failure('Method not allowed.', 405);
  if (request.method === 'POST' && request.headers.get('Origin') !== url.origin) return failure('Invalid request origin.', 403);
  const codes = { designer: env.SIOLA_REVIEW_DESIGNER_CODE, client: env.SIOLA_REVIEW_CLIENT_CODE };
  if (!env.SIOLA_REVIEW_DB || Object.values(codes).some(code => typeof code !== 'string' || code.length < 24 || code.length > 128)
    || codes.designer === codes.client) return failure('Review is unavailable until it is configured.', 503);

  const route = url.pathname.slice(API.length);
  if (route === 'session') {
    if (request.method === 'GET') return json({ role: await getRole(request, codes) });
    const data = await readJson(request);
    if (data?.action === 'logout') return json({ role: null }, 200, { 'Set-Cookie': sessionCookie('', 0, url) });
    return login(data, codes, url);
  }

  if (route !== 'comments') return failure('Not found.', 404);
  const role = await getRole(request, codes);
  if (!role) return failure('Enter your review code to continue.', 401);

  const page = reviewPage(url.searchParams.get('page') || '/');
  if (!PAGES.has(page)) return failure('Unknown review page.', 400);

  if (request.method === 'GET') return getComments(env.SIOLA_REVIEW_DB, page);
  const input = await readJson(request);
  if (input?.action === 'add') return addComment(env.SIOLA_REVIEW_DB, input, page, role);
  if (input?.action === 'resolve') return updateThread(env.SIOLA_REVIEW_DB, input, page);
  return failure('Invalid comment action.', 400);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith(API)) return env.ASSETS.fetch(request);
    try {
      return await review(request, env, url);
    } catch (error) {
      console.error('Siola review request failed:', error.name);
      return failure('The comments service is temporarily unavailable.', 503);
    }
  },
};
