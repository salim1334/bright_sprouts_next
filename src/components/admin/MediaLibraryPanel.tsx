'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import type { MediaLibraryItem } from '@/types/media-library';

interface MediaLibraryPanelProps {
  user: User;
}

export default function MediaLibraryPanel({ user }: MediaLibraryPanelProps) {
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadLibrary = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/media', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Failed to load images');
      setItems(result.items || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load images');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadLibrary();
  }, [loadLibrary]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const token = await user.getIdToken();
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'library');

      const response = await fetch('/api/media', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Upload failed');
      setItems((prev) => [result.item, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this image from the media library?')) return;

    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/media/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Delete failed');
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  return (
    <div>
      <h3>Media Library</h3>
      <p className="text-muted">
        All uploaded images are stored here. Reuse them anywhere on the site without uploading again.
      </p>

      <div className="d-flex align-items-center gap-2 mb-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="d-none"
          onChange={handleUpload}
          disabled={uploading}
        />
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? 'Uploading...' : 'Upload new image'}
        </button>
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={loadLibrary}>
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p className="text-muted">Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-muted">No images yet. Upload your first image above.</p>
      ) : (
        <div className="media-library-grid">
          {items.map((item) => (
            <div key={item.id} className="media-library-card">
              <img src={item.url} alt={item.fileName} />
              <div className="media-library-card-body">
                <strong className="d-block text-truncate">{item.fileName}</strong>
                <small className="text-muted">{new Date(item.uploadedAt).toLocaleDateString()}</small>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger mt-2"
                  onClick={() => handleDelete(item.id)}
                  disabled={item.id.startsWith('static-')}
                  title={
                    item.id.startsWith('static-')
                      ? 'Built-in template images cannot be deleted'
                      : 'Delete from library'
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .media-library-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 1rem;
        }
        .media-library-card {
          border: 1px solid #dee2e6;
          border-radius: 10px;
          overflow: hidden;
          background: #fff;
        }
        .media-library-card img {
          width: 100%;
          height: 140px;
          object-fit: cover;
          display: block;
        }
        .media-library-card-body {
          padding: 0.75rem;
        }
      `}</style>
    </div>
  );
}
