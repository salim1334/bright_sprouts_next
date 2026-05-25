'use client';

import { useState } from 'react';
import type { User } from 'firebase/auth';
import MediaPickerModal from './MediaPickerModal';

interface ImageFieldProps {
  label: string;
  value: string;
  folder: string;
  user: User;
  onChange: (url: string) => void;
}

export default function ImageField({ label, value, folder, user, onChange }: ImageFieldProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <div className="d-flex align-items-center gap-3 flex-wrap">
        {value ? (
          <img
            src={value}
            alt=""
            style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #dee2e6' }}
          />
        ) : (
          <div
            className="text-muted small"
            style={{
              width: 120,
              height: 80,
              border: '1px dashed #ccc',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            No image
          </div>
        )}
        <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => setModalOpen(true)}>
          Choose image
        </button>
      </div>
      {value && (
        <small className="text-muted d-block mt-2 text-truncate" style={{ maxWidth: 420 }}>
          {value}
        </small>
      )}

      <MediaPickerModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelect={onChange}
        user={user}
        folder={folder}
        title={`Choose ${label.toLowerCase()}`}
      />
    </div>
  );
}
