'use client';

import { useState, useEffect, type ReactNode } from 'react';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { getClientAuth, isFirebaseConfigured } from '@/lib/firebase/client';
import {
  DEFAULT_SITE_CONTENT,
  mergeWithDefaults,
} from '@/lib/content/default-content';
import type { SiteContent } from '@/types/site-content';
import AdminEditor from '@/components/admin/AdminEditor';
import SiteThemeStyles from '@/components/SiteThemeStyles';

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      setLoading(false);
      return;
    }

    const auth = getClientAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => setContent(mergeWithDefaults(data)))
      .catch(() => setContent(DEFAULT_SITE_CONTENT));
  }, [user]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(getClientAuth(), email, password);
    } catch {
      setError('Invalid email or password.');
    }
  };

  const handleLogout = async () => {
    if (isFirebaseConfigured()) {
      await signOut(getClientAuth());
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setMessage('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(content),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Save failed');

      const refreshed = await fetch('/api/content').then((res) => res.json());
      setContent(mergeWithDefaults(refreshed));
      setMessage('Content saved successfully!');
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : 'Failed to save content.',
      );
    } finally {
      setSaving(false);
    }
  };

  const withTheme = (children: ReactNode) => (
    <>
      <SiteThemeStyles
        key={content.theme}
        theme={content.theme}
        previewTheme={content.theme}
      />
      {children}
    </>
  );

  if (!isFirebaseConfigured()) {
    return withTheme(
      <div className="container py-5">
        <h1>Admin Panel</h1>
        <p className="alert alert-warning">
          Firebase is not configured. Copy <code>.env.example</code> to{' '}
          <code>.env.local</code> and add your Firebase credentials.
        </p>
      </div>,
    );
  }

  if (loading) {
    return withTheme(
      <div className="container py-5 text-center">
        <p>Loading...</p>
      </div>,
    );
  }

  if (!user) {
    return withTheme(
      <div className="container py-5" style={{ maxWidth: 420 }}>
        <h1 className="mb-4">Bright Sprouts Admin</h1>
        <p className="text-muted mb-4">
          Sign in to update website text and images without editing code.
        </p>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <div className="alert alert-danger">{error}</div>}
          <button type="submit" className="btn btn-secondary w-100">
            Sign In
          </button>
        </form>
      </div>,
    );
  }

  return withTheme(
    <div className="admin-panel">
      <div
        className="admin-toolbar d-flex justify-content-between align-items-center px-4 py-3 text-white"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 9999,

          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',

          background: 'rgba(255, 255, 255, 0.7)',

          border: '1px solid rgba(255, 255, 255, 0.4)',

          boxShadow: '0 8px 32px rgba(0,0,0,0.08)',

          borderRadius: '18px',
        }}
      >
        <div>
          <strong className="text-dark">Bright Sprouts Content Editor</strong>
          <span className="ms-3 small text-dark">{user.email}</span>
        </div>
        <div>
          <a
            href={`/?previewTheme=${encodeURIComponent(content.theme)}`}
            className="btn btn-sm btn-light me-2"
            target="_blank"
            rel="noreferrer"
          >
            View Site
          </a>
          <button
            className="btn btn-sm btn-warning me-2"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            className="btn btn-sm btn-outline-light"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
      {message && (
        <div
          className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} m-3`}
        >
          {message}
        </div>
      )}
      <AdminEditor content={content} onChange={setContent} user={user} />
    </div>,
  );
}
