'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { TOUR_TIME_SLOTS } from '@/lib/tour/time-slots';

interface TourBookingFormData {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  childAge: string;
  notes: string;
}

function getMinDate(): string {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

function getMaxDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  return d.toISOString().split('T')[0];
}

interface TourBookingFormProps {
  onSuccess?: () => void;
}

export default function TourBookingForm({ onSuccess }: TourBookingFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TourBookingFormData>();

  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  const onSubmit = async (data: TourBookingFormData) => {
    setSubmitMessage('');
    setSubmitError('');

    try {
      const response = await fetch('/api/tour', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error || 'Something went wrong. Please try again.');
        return;
      }

      setSubmitMessage(result.message);
      reset();
      window.setTimeout(() => onSuccess?.(), 2000);
    } catch {
      setSubmitError('Something went wrong. Please try again later.');
    }
  };

  return (
    <div className="tour-booking-form">
      {submitError && (
        <div className="alert alert-danger py-2">{submitError}</div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <input
            type="text"
            className="form-control input-field mb-2"
            placeholder="Your name *"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && (
            <small className="text-danger d-block mb-2">{errors.name.message}</small>
          )}

          <input
            type="email"
            className="form-control input-field mb-2"
            placeholder="Email *"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address',
              },
            })}
          />
          {errors.email && (
            <small className="text-danger d-block mb-2">{errors.email.message}</small>
          )}

          <input
            type="tel"
            className="form-control input-field mb-2"
            placeholder="Phone *"
            {...register('phone', { required: 'Phone is required' })}
          />
          {errors.phone && (
            <small className="text-danger d-block mb-2">{errors.phone.message}</small>
          )}

          <div className="row g-2">
            <div className="col-sm-6">
              <input
                type="date"
                className="form-control input-field"
                min={getMinDate()}
                max={getMaxDate()}
                {...register('preferredDate', { required: 'Date is required' })}
              />
              {errors.preferredDate && (
                <small className="text-danger d-block mt-1">
                  {errors.preferredDate.message}
                </small>
              )}
            </div>
            <div className="col-sm-6">
              <select
                className="form-control input-field"
                defaultValue=""
                {...register('preferredTime', { required: 'Time is required' })}
              >
                <option value="" disabled>
                  Preferred time *
                </option>
                {TOUR_TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.preferredTime && (
                <small className="text-danger d-block mt-1">
                  {errors.preferredTime.message}
                </small>
              )}
            </div>
          </div>

          <input
            type="text"
            className="form-control input-field mt-2"
            placeholder="Child's age (optional)"
            {...register('childAge')}
          />
        </div>

        <textarea
          className="textarea-field form-control mt-2"
          rows={3}
          placeholder="Questions or notes (optional)"
          {...register('notes')}
        />

        <button type="submit" className="btn mx-auto mt-3" disabled={isSubmitting}>
          {isSubmitting ? 'Booking...' : 'Request tour'}
        </button>
      </form>

      {submitMessage && (
        <div className="alert alert-success mt-3 py-2">{submitMessage}</div>
      )}
    </div>
  );
}
