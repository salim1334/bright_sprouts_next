'use client';

import { useEffect } from 'react';
import TourBookingForm from '@/components/sections/TourBookingForm';

interface TourBookingModalProps {
  open: boolean;
  onClose: () => void;
}

export default function TourBookingModal({ open, onClose }: TourBookingModalProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="tour-booking-backdrop" onClick={onClose} role="presentation">
      <div
        className="tour-booking-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-booking-title"
      >
        <div className="tour-booking-header">
          <h4 id="tour-booking-title" className="mb-0">
            Schedule a Tour
          </h4>
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={onClose}
          />
        </div>
        <div className="tour-booking-body">
          <p className="small text-muted mb-3">
            Pick a weekday and time. We&apos;ll confirm your visit by email or phone.
          </p>
          <TourBookingForm onSuccess={onClose} />
        </div>
      </div>
    </div>
  );
}
