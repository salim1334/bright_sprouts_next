'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { SiteContent } from '@/types/site-content';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

const mapMarker = '/images/mapmarker.png';

interface ContactProps {
  content: SiteContent['contact'];
}

const Contact: React.FC<ContactProps> = ({ content }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<{ remove: () => void } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!mapRef.current) return;

    let mounted = true;

    const initMap = async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');

      if (!mounted || !mapRef.current) return;

      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;

      const mapCoords: [number, number] = [content.mapLat, content.mapLng];
      const map = L.map(mapRef.current, { scrollWheelZoom: false }).setView(
        mapCoords,
        16,
      );

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 22,
        attribution:
          '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      const customIcon = L.icon({
        iconUrl: mapMarker,
        iconSize: [80, 95],
        iconAnchor: [40, 94],
      });

      const marker = L.marker(mapCoords, { icon: customIcon }).addTo(map);
      if (content.mapsUrl) {
        marker.bindPopup(
          `<a href="${content.mapsUrl}" target="_blank" rel="noreferrer">Bright Sprouts Learning</a>`,
        );
      }

      mapInstanceRef.current = map;
    };

    initMap();

    return () => {
      mounted = false;
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
    };
  }, [content.mapLat, content.mapLng, content.mapsUrl]);

  const onSubmit = async (data: ContactFormData) => {
    setSubmitMessage('');
    setSubmitError('');

    // Honeypot check
    if (data.website) {
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitError(
          result.error || 'Something went wrong. Please try again.',
        );
        return;
      }

      setSubmitMessage(result.message);
      reset();
    } catch {
      setSubmitError('Something went wrong. Please try again later.');
    }
  };;

  return (
    <>
      <section id="call-to-action" className="small-section">
        <div className="container text-center ">
          <div className="col-lg-6 offset-lg-6 p-3">
            <div className="card">
              <h3>{content.ctaTitle}</h3>
              <p>{content.ctaDescription}</p>
              <div className="page-scroll">
                <a className="btn" href="#about">
                  About Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="color-section">
        <div className="container pb-5 pb-lg-3">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="section-heading">
                <h2>Contact us</h2>
              </div>
            </div>
            <div className="col-lg-4 text-center">
              <h4>Information</h4>
              <div className="contact-info">
                <p>
                  <i className="flaticon-back"></i>
                  <a href={`mailto:${content.email}`}>{content.email}</a>
                </p>
                <p>
                  <i className="fa fa-phone margin-icon"></i>Call us{' '}
                  {content.phone}
                </p>
              </div>
              <p>{content.address}</p>
              {content.mapsUrl && (
                <p className="small mb-2">
                  <a href={content.mapsUrl} target="_blank" rel="noreferrer">
                    Open in Google Maps
                  </a>
                </p>
              )}
              <div
                id="map-canvas"
                ref={mapRef}
                style={{ height: '250px', width: '100%' }}
              />
            </div>
            <div className="col-lg-7 offset-lg-1">
              <h4>Write us</h4>
              {submitError && (
                <div id="error-message" className="alert alert-danger">
                  {submitError}
                </div>
              )}
              <form id="contact_form" onSubmit={handleSubmit(onSubmit)}>
                <div className="form-group">
                  <input
                    type="text"
                    className="d-none"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register('website')}
                  />
                  <input
                    type="text"
                    className="form-control input-field"
                    placeholder="Name"
                    {...register('name', { required: 'Name is required' })}
                  />
                  {errors.name && (
                    <small className="text-danger">{errors.name.message}</small>
                  )}
                  <input
                    type="email"
                    className="form-control input-field"
                    placeholder="Email ID"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Invalid email address',
                      },
                    })}
                  />
                  {errors.email && (
                    <small className="text-danger">
                      {errors.email.message}
                    </small>
                  )}
                  <input
                    type="text"
                    className="form-control input-field"
                    placeholder="Subject"
                    {...register('subject', {
                      required: 'Subject is required',
                    })}
                  />
                  {errors.subject && (
                    <small className="text-danger">
                      {errors.subject.message}
                    </small>
                  )}
                </div>
                <textarea
                  className="textarea-field form-control"
                  rows={4}
                  placeholder="Enter your message"
                  {...register('message', { required: 'Message is required' })}
                />
                {errors.message && (
                  <small className="text-danger d-block mb-2">
                    {errors.message.message}
                  </small>
                )}
                <button
                  type="submit"
                  id="submit_btn"
                  className="btn mx-auto"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </button>
              </form>
              {submitMessage && (
                <div id="contact_results" className="alert alert-success mt-3">
                  {submitMessage}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
