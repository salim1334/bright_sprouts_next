'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import type { TourBooking } from '@/types/tour-booking';

interface TourBookingsPanelProps {
  user: User;
}

const statusBadge: Record<TourBooking['status'], string> = {
  new: 'bg-warning text-dark',
  confirmed: 'bg-success',
  cancelled: 'bg-secondary',
};

export default function TourBookingsPanel({ user }: TourBookingsPanelProps) {
  const [bookings, setBookings] = useState<TourBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/tour', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to load bookings');
      setBookings(data.bookings ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const updateStatus = async (id: string, status: TourBooking['status']) => {
    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/tour/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Update failed');
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  if (loading) {
    return <p className="text-muted">Loading tour bookings...</p>;
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <p className="text-muted mb-0">
          {bookings.length} booking{bookings.length === 1 ? '' : 's'}
        </p>
        <button type="button" className="btn btn-sm btn-outline-primary" onClick={loadBookings}>
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {bookings.length === 0 ? (
        <p className="text-muted">No tour bookings yet.</p>
      ) : (
        <div className="list-group">
          {bookings.map((booking) => (
            <div key={booking.id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                <div>
                  <h6 className="mb-1">{booking.name}</h6>
                  <p className="mb-1 small">
                    <strong>
                      {booking.preferredDate} at {booking.preferredTime}
                    </strong>
                  </p>
                  <p className="mb-1 small text-muted">
                    <a href={`mailto:${booking.email}`}>{booking.email}</a>
                    {' · '}
                    <a href={`tel:${booking.phone}`}>{booking.phone}</a>
                  </p>
                  {booking.childAge && (
                    <p className="mb-1 small">Child age: {booking.childAge}</p>
                  )}
                  <p className="mb-0 small text-muted">
                    {new Date(booking.createdAt).toLocaleString()}
                  </p>
                </div>
                <span className={`badge ${statusBadge[booking.status]}`}>
                  {booking.status}
                </span>
              </div>
              {booking.notes && <p className="small mt-3 mb-2">{booking.notes}</p>}
              <div className="btn-group btn-group-sm mt-2">
                {booking.status !== 'confirmed' && (
                  <button
                    type="button"
                    className="btn btn-outline-success"
                    onClick={() => updateStatus(booking.id, 'confirmed')}
                  >
                    Confirm
                  </button>
                )}
                {booking.status !== 'cancelled' && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => updateStatus(booking.id, 'cancelled')}
                  >
                    Cancel
                  </button>
                )}
                {booking.status !== 'new' && (
                  <button
                    type="button"
                    className="btn btn-outline-warning"
                    onClick={() => updateStatus(booking.id, 'new')}
                  >
                    Mark new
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
