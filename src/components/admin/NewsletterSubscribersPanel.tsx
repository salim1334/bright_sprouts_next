'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import type { NewsletterSubscriber } from '@/types/newsletter-subscriber';
import type { SmtpConfigStatus } from '@/lib/email/send-mail';

interface NewsletterSubscribersPanelProps {
  user: User;
}

export default function NewsletterSubscribersPanel({
  user,
}: NewsletterSubscribersPanelProps) {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copyMessage, setCopyMessage] = useState('');
  const [sendSubject, setSendSubject] = useState('');
  const [sendMessage, setSendMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState('');
  const [smtpStatus, setSmtpStatus] = useState<SmtpConfigStatus | null>(null);
  const [testEmail, setTestEmail] = useState('');
  const [testingSmtp, setTestingSmtp] = useState(false);
  const [smtpTestMessage, setSmtpTestMessage] = useState('');

  const loadSmtpStatus = useCallback(async () => {
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/email/test', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok) {
        setSmtpStatus(data.status);
      }
    } catch {
      setSmtpStatus(null);
    }
  }, [user]);

  const loadSubscribers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/newsletter', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to load subscribers');
      setSubscribers(data.subscribers ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load subscribers');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadSubscribers();
    loadSmtpStatus();
    setTestEmail(user.email ?? '');
  }, [loadSubscribers, loadSmtpStatus, user.email]);

  const sendTestEmail = async () => {
    setSmtpTestMessage('');
    setError('');
    setTestingSmtp(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/email/test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ to: testEmail }),
      });
      const data = await response.json();
      if (data.status) setSmtpStatus(data.status);
      if (!response.ok) throw new Error(data.error || 'SMTP test failed');
      setSmtpTestMessage(data.message);
    } catch (err) {
      setSmtpTestMessage(err instanceof Error ? err.message : 'SMTP test failed');
    } finally {
      setTestingSmtp(false);
    }
  };

  const updateStatus = async (id: string, status: NewsletterSubscriber['status']) => {
    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/newsletter/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Update failed');
      setSubscribers((prev) =>
        prev.map((sub) => (sub.id === id ? { ...sub, status } : sub)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  const copyActiveEmails = async () => {
    const emails = subscribers
      .filter((sub) => sub.status === 'active')
      .map((sub) => sub.email)
      .join(', ');

    if (!emails) {
      setCopyMessage('No active subscribers to copy.');
      return;
    }

    await navigator.clipboard.writeText(emails);
    setCopyMessage('Active emails copied to clipboard.');
    window.setTimeout(() => setCopyMessage(''), 3000);
  };

  const sendToAllSubscribers = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendResult('');
    setError('');

    const subject = sendSubject.trim();
    const message = sendMessage.trim();

    if (!subject || !message) {
      setError('Subject and message are required.');
      return;
    }

    const activeCount = subscribers.filter((sub) => sub.status === 'active').length;
    if (activeCount === 0) {
      setError('No active subscribers to email.');
      return;
    }

    const confirmed = window.confirm(
      `Send this message to ${activeCount} active subscriber${activeCount === 1 ? '' : 's'}?`,
    );
    if (!confirmed) return;

    setSending(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/newsletter/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ subject, message }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to send newsletter');

      setSendResult(data.message);
      if (data.failed > 0 && Array.isArray(data.failures)) {
        setSendResult(`${data.message}\n${data.failures.join('\n')}`);
      }
      setSendSubject('');
      setSendMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send newsletter');
    } finally {
      setSending(false);
    }
  };

  const activeCount = subscribers.filter((sub) => sub.status === 'active').length;

  if (loading) {
    return <p className="text-muted">Loading newsletter subscribers...</p>;
  }

  return (
    <>
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Email (SMTP) setup</h5>
          {smtpStatus?.configured ? (
            <p className="text-success small mb-2">
              Configured: {smtpStatus.host}:{smtpStatus.port} as {smtpStatus.user}
            </p>
          ) : (
            <p className="text-danger small mb-2">
              SMTP not fully configured
              {smtpStatus?.missing?.length
                ? ` — missing: ${smtpStatus.missing.join(', ')}`
                : ''}
              . Add values to <code>.env.local</code>, then restart <code>npm run dev</code>.
            </p>
          )}
          <p className="text-muted small mb-2">
            Gmail: create an{' '}
            <a
              href="https://myaccount.google.com/apppasswords"
              target="_blank"
              rel="noreferrer"
            >
              App Password
            </a>
            . Use <code>SMTP_HOST=smtp.gmail.com</code> and set <code>SMTP_FROM</code> to the
            same address as <code>SMTP_USER</code>.
          </p>
          <label className="form-label">Send test email to</label>
          <div className="input-group mb-2">
            <input
              type="email"
              className="form-control"
              value={testEmail}
              onChange={(e) => setTestEmail(e.target.value)}
              placeholder="your@email.com"
              disabled={testingSmtp}
            />
            <button
              type="button"
              className="btn btn-outline-primary"
              onClick={sendTestEmail}
              disabled={testingSmtp || !testEmail.trim()}
            >
              {testingSmtp ? 'Sending...' : 'Test SMTP'}
            </button>
          </div>
          {smtpTestMessage && (
            <div
              className={`alert py-2 small mb-0 ${smtpTestMessage.toLowerCase().includes('sent') ? 'alert-success' : 'alert-warning'}`}
              style={{ whiteSpace: 'pre-wrap' }}
            >
              {smtpTestMessage}
            </div>
          )}
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Send newsletter message</h5>
          <p className="text-muted small">
            Sends to <strong>{activeCount}</strong> active subscriber
            {activeCount === 1 ? '' : 's'} only — not your inbox unless that email is subscribed.
          </p>
          <form onSubmit={sendToAllSubscribers}>
            <label className="form-label">Subject</label>
            <input
              className="form-control mb-2"
              value={sendSubject}
              onChange={(e) => setSendSubject(e.target.value)}
              placeholder="e.g. March tour dates now open"
              disabled={sending || activeCount === 0}
            />
            <label className="form-label">Message</label>
            <textarea
              className="form-control mb-3"
              rows={6}
              value={sendMessage}
              onChange={(e) => setSendMessage(e.target.value)}
              placeholder="Write your message to subscribers..."
              disabled={sending || activeCount === 0}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={sending || activeCount === 0}
            >
              {sending ? 'Sending...' : `Send to ${activeCount} subscriber${activeCount === 1 ? '' : 's'}`}
            </button>
          </form>
          {sendResult && (
            <div
              className={`alert mt-3 mb-0 py-2 small ${sendResult.includes('failed') ? 'alert-warning' : 'alert-success'}`}
              style={{ whiteSpace: 'pre-wrap' }}
            >
              {sendResult}
            </div>
          )}
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <p className="text-muted mb-0">
          {activeCount} active · {subscribers.length} total
        </p>
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={copyActiveEmails}
            disabled={activeCount === 0}
          >
            Copy active emails
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={loadSubscribers}
          >
            Refresh
          </button>
        </div>
      </div>

      {copyMessage && <div className="alert alert-success py-2">{copyMessage}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {subscribers.length === 0 ? (
        <p className="text-muted">No newsletter signups yet.</p>
      ) : (
        <div className="list-group">
          {subscribers.map((subscriber) => (
            <div key={subscriber.id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                <div>
                  <h6 className="mb-1">
                    <a href={`mailto:${subscriber.email}`}>{subscriber.email}</a>
                  </h6>
                  <p className="mb-0 small text-muted">
                    Source: {subscriber.source} ·{' '}
                    {new Date(subscriber.createdAt).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`badge ${subscriber.status === 'active' ? 'bg-success' : 'bg-secondary'}`}
                >
                  {subscriber.status}
                </span>
              </div>
              <div className="btn-group btn-group-sm mt-2">
                {subscriber.status !== 'active' && (
                  <button
                    type="button"
                    className="btn btn-outline-success"
                    onClick={() => updateStatus(subscriber.id, 'active')}
                  >
                    Mark active
                  </button>
                )}
                {subscriber.status !== 'unsubscribed' && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => updateStatus(subscriber.id, 'unsubscribed')}
                  >
                    Unsubscribe
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
