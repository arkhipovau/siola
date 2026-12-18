'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { MAX_COMMENT_LENGTH, reviewPage } from './limits.mjs';
import './review.css';

const sessionUrl = '/api/review/session';
const names = { designer: 'Designer', client: 'Client' };

async function request(url, data, signal) {
  const options = data ? {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  } : {};
  const response = await fetch(url, { ...options, signal, cache: 'no-store' });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    const error = new Error(result?.error || 'The comments service is unavailable. Try again.');
    error.status = response.status;
    throw error;
  }
  return result;
}

function Message({ comment }) {
  const date = new Date(comment.created_at);
  return (
    <div className="review-message">
      <div className="review-meta"><strong>{names[comment.author]}</strong><time dateTime={comment.created_at}>{date.toLocaleString()}</time></div>
      <p>{comment.body}</p>
    </div>
  );
}

function Composer({ label, button, onSave }) {
  const [body, setBody] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const attempt = useRef(null);

  async function submit(event) {
    event.preventDefault();
    const text = body.trim();
    if (!text || saving) return;
    if (attempt.current?.body !== text) attempt.current = { id: crypto.randomUUID(), body: text };

    setSaving(true);
    setMessage('');
    try {
      await onSave(attempt.current);
      attempt.current = null;
      setBody('');
      setMessage('Saved.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="review-form" onSubmit={submit}>
      <label>{label}<textarea value={body} onChange={event => setBody(event.target.value)} maxLength={MAX_COMMENT_LENGTH} required rows={2} disabled={saving} /></label>
      <div className="review-actions">
        <button className="review-primary" type="submit" disabled={saving || !body.trim()}>{saving ? 'Saving…' : button}</button>
        <span role="status">{message}</span>
      </div>
    </form>
  );
}

function Thread({ thread, replies, title, onJump, onSave, onResolve }) {
  const [message, setMessage] = useState('');
  const [updating, setUpdating] = useState(false);
  const [replying, setReplying] = useState(false);
  const resolved = Boolean(thread.resolved_at);

  async function toggleResolved() {
    setUpdating(true);
    setMessage('');
    try {
      await onResolve(thread.id, !resolved);
      setReplying(false);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUpdating(false);
    }
  }

  return (
    <article className="review-thread">
      <div className="review-thread-heading">
        {onJump ? <button className="review-link" type="button" onClick={onJump}>{title}</button> : <strong>{title}</strong>}
        {resolved && <span>Resolved</span>}
      </div>
      <Message comment={thread} />
      {replies.map(reply => <Message key={reply.id} comment={reply} />)}
      <div className="review-actions">
        {!resolved && <button className="review-link" type="button" aria-expanded={replying} onClick={() => setReplying(!replying)}>Reply</button>}
        <button className="review-link" type="button" onClick={toggleResolved} disabled={updating}>{resolved ? 'Reopen' : 'Resolve'}</button>
        {message && <span role="alert">{message}</span>}
      </div>
      {replying && !resolved && <Composer label="Reply to this thread" button="Send reply" onSave={onSave} />}
    </article>
  );
}

function ReviewPanel({ page }) {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(undefined);
  const [sections, setSections] = useState([]);
  const [selected, setSelected] = useState('');
  const [comments, setComments] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [sessionError, setSessionError] = useState('');
  const [commentsError, setCommentsError] = useState('');
  const [authPending, setAuthPending] = useState(false);
  const [revision, setRevision] = useState(0);
  const toggleButton = useRef(null);
  const titleRef = useRef(null);
  const commentsUrl = '/api/review/comments?' + new URLSearchParams({ page });

  useEffect(() => {
    const linked = new URLSearchParams(window.location.search).get('review') === '1';
    if (linked) sessionStorage.setItem('siola-review', '1');
    setEnabled(linked || sessionStorage.getItem('siola-review') === '1');
    setOpen(linked);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    request(sessionUrl, null, controller.signal).then(result => setRole(result.role)).catch(error => {
      if (!controller.signal.aborted) {
        setRole(null);
        setSessionError(error.message);
      }
    });
    return () => controller.abort();
  }, [enabled]);

  useEffect(() => {
    if (!role) return;
    const anchors = [...document.querySelectorAll('main > section[aria-labelledby], main > section[data-review-anchor], footer[data-review-anchor]')].map(section => {
      const labelId = section.getAttribute('aria-labelledby');
      const id = section.dataset.reviewAnchor || labelId;
      const title = document.getElementById(labelId)?.textContent || section.getAttribute('aria-label') || 'Footer';
      const host = document.createElement('div');
      host.className = 'review-anchor';
      section.append(host);
      return { id, title: title.trim(), host, section };
    });
    setSections(anchors);
    return () => anchors.forEach(({ host }) => host.remove());
  }, [role]);

  useEffect(() => {
    if (!role) return;
    let controller;
    async function refresh() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const result = await request(commentsUrl, null, signal);
        setComments(result.comments);
        setLoaded(true);
        setCommentsError('');
      } catch (error) {
        if (signal.aborted) return;
        if (error.status === 401) {
          setRole(null);
          setComments([]);
          setSections([]);
          setSelected('');
          setLoaded(false);
          setOpen(true);
          setSessionError(error.message);
          return;
        }
        setCommentsError(error.message);
      }
    }
    refresh();
    const timer = setInterval(refresh, 15000);
    return () => {
      clearInterval(timer);
      controller?.abort();
    };
  }, [commentsUrl, revision, role]);

  useEffect(() => {
    if (open) titleRef.current?.focus();
  }, [open]);

  async function changeSession(event, logout = false) {
    event?.preventDefault();
    const form = event?.currentTarget;
    const data = logout ? { action: 'logout' } : { code: new FormData(form).get('code').trim() };
    setAuthPending(true);
    setSessionError('');
    try {
      const result = await request(sessionUrl, data);
      setRole(result.role);
      if (logout) {
        setComments([]);
        setSections([]);
        setSelected('');
        setLoaded(false);
        setCommentsError('');
      } else {
        form.reset();
      }
    } catch (error) {
      setSessionError(error.message);
    } finally {
      setAuthPending(false);
    }
  }

  async function save(data) {
    try {
      await request(commentsUrl, data);
    } finally {
      setRevision(value => value + 1);
    }
  }

  function closePanel() {
    setOpen(false);
    toggleButton.current?.focus();
  }

  if (!enabled) return null;
  const threads = comments.filter(comment => comment.parent_id === null);
  const activeSection = sections.find(section => section.id === selected);
  const visibleThreads = selected ? threads.filter(thread => thread.anchor === selected) : threads;

  return (
    <>
      {role && sections.map(({ id, host, title }) => {
        const count = threads.filter(thread => thread.anchor === id && !thread.resolved_at).length;
        return createPortal(
          <button type="button" className="review-marker" aria-label={'Comments on ' + title}
            onClick={() => { setSelected(id); setOpen(true); titleRef.current?.focus(); }}>
            {count ? 'Comments (' + count + ')' : 'Add comment'}
          </button>,
          host, id
        );
      })}
      <button ref={toggleButton} className="review-toggle" type="button" aria-controls="siola-review-panel" aria-expanded={open}
        onClick={() => open ? closePanel() : setOpen(true)}>{open ? 'Hide comments' : 'Review comments'}</button>
      <aside className="review-panel" id="siola-review-panel" aria-labelledby="siola-review-title" hidden={!open}
        onKeyDown={event => { if (event.key === 'Escape') closePanel(); }}>
        <div className="review-heading">
          <h2 id="siola-review-title" ref={titleRef} tabIndex={-1}>Review comments</h2>
          <button className="review-link" type="button" onClick={closePanel}>Close</button>
        </div>
        {sessionError && <p role="alert">{sessionError}</p>}
        {role === undefined && <p role="status">Connecting…</p>}
        {role === null && (
          <form className="review-form" onSubmit={changeSession}>
            <label>Review code<input name="code" type="password" autoComplete="current-password" maxLength={128} required /></label>
            <button type="submit" className="review-primary" disabled={authPending}>{authPending ? 'Signing in…' : 'Sign in'}</button>
          </form>
        )}
        {role && (
          <>
            <div className="review-actions"><span>Signed in as {names[role]}</span>
              <button type="button" className="review-link" onClick={() => changeSession(null, true)} disabled={authPending}>Sign out</button>
            </div>
            <label className="review-filter">Section
              <select value={selected} onChange={event => setSelected(event.target.value)}>
                <option value="">All sections</option>
                {sections.map(section => <option value={section.id} key={section.id}>{section.title}</option>)}
              </select>
            </label>
            {activeSection && <Composer key={activeSection.id} label={'Comment on ' + activeSection.title} button="Post comment"
              onSave={draft => save({ action: 'add', ...draft, anchor: activeSection.id, parentId: null })} />}
            {commentsError && <p role="alert">{commentsError} <button type="button" className="review-link" onClick={() => setRevision(value => value + 1)}>Retry</button></p>}
            {!loaded && !commentsError && <p role="status">Loading comments…</p>}
            {loaded && !visibleThreads.length && <p>No comments yet.</p>}
            {visibleThreads.map(thread => {
              const section = sections.find(item => item.id === thread.anchor);
              return <Thread key={thread.id} thread={thread} replies={comments.filter(item => item.parent_id === thread.id)}
                title={section?.title || thread.anchor}
                onJump={section ? () => section.section.scrollIntoView({ block: 'center', behavior: 'instant' }) : undefined}
                onSave={draft => save({ action: 'add', ...draft, anchor: thread.anchor, parentId: thread.id })}
                onResolve={(id, resolved) => save({ action: 'resolve', id, resolved })} />;
            })}
          </>
        )}
      </aside>
    </>
  );
}

export default function Review() {
  const pathname = usePathname();
  return <ReviewPanel key={pathname} page={reviewPage(pathname)} />;
}
