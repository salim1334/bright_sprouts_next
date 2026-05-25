'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import type { MediaLibraryItem } from '@/types/media-library';

interface MediaPickerModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  user: User;
  folder?: string;
  title?: string;
}

export default function MediaPickerModal({
  open,
  onClose,
  onSelect,
  user,
  folder = 'uploads',
  title = 'Choose an image',
}: MediaPickerModalProps) {
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [selectedUrl, setSelectedUrl] = useState('');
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
    if (open) {
      loadLibrary();
      setSelectedUrl('');
      setError('');
    }
  }, [open, loadLibrary]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const token = await user.getIdToken();
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const response = await fetch('/api/media', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Upload failed');

      const newItem = result.item as MediaLibraryItem;
      setItems((prev) => [newItem, ...prev]);
      setSelectedUrl(newItem.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleConfirm = () => {
    if (selectedUrl) {
      onSelect(selectedUrl);
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      className="media-picker-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="media-picker-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="media-picker-title"
      >
        <div className="media-picker-header">
          <h5 id="media-picker-title" className="mb-0">
            {title}
          </h5>
          <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
        </div>

        <div className="media-picker-body">
          <div className="media-picker-upload">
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
              {uploading ? 'Uploading...' : 'Upload from device'}
            </button>
            <span className="text-muted ms-2">New uploads are saved to your media library.</span>
          </div>

          {error && <div className="alert alert-danger mt-3 mb-0">{error}</div>}

          {loading ? (
            <p className="text-muted mt-4">Loading library...</p>
          ) : items.length === 0 ? (
            <p className="text-muted mt-4">
              No images yet. Upload one from your device to get started.
            </p>
          ) : (
            <div className="media-picker-grid">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`media-picker-item ${selectedUrl === item.url ? 'selected' : ''}`}
                  onClick={() => setSelectedUrl(item.url)}
                  title={item.fileName}
                >
                  <img src={item.url} alt={item.fileName} />
                  <span className="media-picker-item-name">{item.fileName}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="media-picker-footer">
          <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-success"
            onClick={handleConfirm}
            disabled={!selectedUrl}
          >
            Use selected image
          </button>
        </div>
      </div>

      <style jsx>{`
        .media-picker-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.55);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .media-picker-dialog {
          background: #fff;
          border-radius: 12px;
          width: min(920px, 100%);
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
        }
        .media-picker-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          border-bottom: 1px solid #eee;
        }
        .media-picker-body {
          padding: 1.25rem;
          overflow-y: auto;
        }
        .media-picker-upload {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .media-picker-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 1rem;
          margin-top: 1.25rem;
        }
        .media-picker-item {
          border: 2px solid transparent;
          border-radius: 10px;
          padding: 0.5rem;
          background: #f8f9fa;
          cursor: pointer;
          text-align: left;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .media-picker-item:hover {
          border-color: #adb5bd;
        }
        .media-picker-item.selected {
          border-color: #34327c;
          box-shadow: 0 0 0 2px rgba(52, 50, 124, 0.2);
        }
        .media-picker-item img {
          width: 100%;
          height: 110px;
          object-fit: cover;
          border-radius: 6px;
          display: block;
        }
        .media-picker-item-name {
          display: block;
          font-size: 0.75rem;
          color: #666;
          margin-top: 0.35rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .media-picker-footer {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          padding: 1rem 1.25rem;
          border-top: 1px solid #eee;
        }
      `}</style>
    </div>
  );
}
