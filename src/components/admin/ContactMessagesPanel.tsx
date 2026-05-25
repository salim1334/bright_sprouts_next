'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import type { ContactMessage } from '@/types/contact-message';

interface ContactMessagesPanelProps {
  user: User;
}

export default function ContactMessagesPanel({ user }: ContactMessagesPanelProps) {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/contact', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to load messages');
      setMessages(data.messages ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const markReviewed = async (id: string) => {
    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/contact/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: 'reviewed' }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Update failed');
      setMessages((prev) =>
        prev.map((msg) => (msg.id === id ? { ...msg, status: 'reviewed' } : msg)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  if (loading) {
    return <p className="text-muted">Loading contact messages...</p>;
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <p className="text-muted mb-0">
          {messages.length} message{messages.length === 1 ? '' : 's'}
        </p>
        <button type="button" className="btn btn-sm btn-outline-primary" onClick={loadMessages}>
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {messages.length === 0 ? (
        <p className="text-muted">No contact messages yet.</p>
      ) : (
        <div className="list-group">
          {messages.map((message) => (
            <div key={message.id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                <div>
                  <h6 className="mb-1">{message.name}</h6>
                  <p className="mb-1 small">
                    <strong>{message.subject}</strong>
                  </p>
                  <p className="mb-1 small text-muted">
                    <a href={`mailto:${message.email}`}>{message.email}</a>
                  </p>
                  <p className="mb-0 small text-muted">
                    {new Date(message.createdAt).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`badge ${message.status === 'new' ? 'bg-warning text-dark' : 'bg-success'}`}
                >
                  {message.status === 'new' ? 'New' : 'Reviewed'}
                </span>
              </div>
              <p className="small mt-3 mb-0">{message.message}</p>
              {message.status === 'new' && (
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary mt-3"
                  onClick={() => markReviewed(message.id)}
                >
                  Mark as reviewed
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
