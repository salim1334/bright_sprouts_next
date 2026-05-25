'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import type { CareerApplication } from '@/types/career-application';

interface CareerApplicationsPanelProps {
  user: User;
}

function FieldRow({ label, value }: { label: string; value?: string }) {
  if (!value?.trim()) return null;
  return (
    <p className="mb-1 small">
      <strong>{label}:</strong> {value}
    </p>
  );
}

export default function CareerApplicationsPanel({ user }: CareerApplicationsPanelProps) {
  const [applications, setApplications] = useState<CareerApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/career', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to load applications');
      setApplications(data.applications ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const markReviewed = async (id: string) => {
    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/career/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: 'reviewed' }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Update failed');
      setApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: 'reviewed' } : app)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  if (loading) {
    return <p className="text-muted">Loading applications...</p>;
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <p className="text-muted mb-0">
          {applications.length} application{applications.length === 1 ? '' : 's'}
        </p>
        <button type="button" className="btn btn-sm btn-outline-primary" onClick={loadApplications}>
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {applications.length === 0 ? (
        <p className="text-muted">No applications yet.</p>
      ) : (
        <div className="list-group">
          {applications.map((application) => {
            const d = application.data;
            return (
              <div key={application.id} className="list-group-item">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                  <div>
                    <h6 className="mb-1">{d.fullName}</h6>
                    <p className="mb-1 small">
                      <strong>{application.positionLabel}</strong>
                    </p>
                    <p className="mb-1 small text-muted">
                      <a href={`mailto:${d.email}`}>{d.email}</a>
                      {' · '}
                      <a href={`tel:${d.phone}`}>{d.phone}</a>
                    </p>
                    <p className="mb-0 small text-muted">
                      {new Date(application.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`badge ${application.status === 'new' ? 'bg-warning text-dark' : 'bg-success'}`}
                  >
                    {application.status === 'new' ? 'New' : 'Reviewed'}
                  </span>
                </div>

                <details className="mt-3">
                  <summary className="small">View full application</summary>
                  <div className="mt-2">
                    <FieldRow label="Address" value={d.address} />
                    <FieldRow label="Eligible to work in U.S." value={d.eligible_to_work} />
                    <FieldRow label="Requires sponsorship" value={d.sponsorship} />
                    <FieldRow label="Education" value={d.education} />
                    <FieldRow label="ECE credits (30+)" value={d.ece_credits} />
                    <FieldRow label="Experience years" value={d.experience_years} />
                    <FieldRow
                      label="Licensed care settings"
                      value={d.licensed_child_care_type?.join(', ')}
                    />
                    <FieldRow label="Director experience" value={d.director_experience} />
                    <FieldRow label="Colorado Shines familiar" value={d.shines_certified} />
                    <FieldRow label="ECT/Director qualified" value={d.ect_or_director_qualified} />
                    <FieldRow label="PDIS credential" value={d.pdis_credential} />
                    <FieldRow label="CPR certified" value={d.infant_cpr_certified} />
                    <FieldRow label="Availability" value={d.availability} />
                    <FieldRow label="Start date" value={d.start_date} />
                    <FieldRow label="Salary expectations" value={d.salary_expectations} />
                    <FieldRow label="How did you hear" value={d.how_did_you_hear} />
                    {d.philosophy && (
                      <p className="small mb-1">
                        <strong>Philosophy:</strong> {d.philosophy}
                      </p>
                    )}
                    {d.additional_comments && (
                      <p className="small mb-1">
                        <strong>Additional comments:</strong> {d.additional_comments}
                      </p>
                    )}
                    {d.resume_url?.startsWith('http') && (
                      <p className="small mb-1">
                        <a href={d.resume_url} target="_blank" rel="noreferrer">
                          View resume
                        </a>
                      </p>
                    )}
                    {d.cover_letter_url?.startsWith('http') && (
                      <p className="small mb-0">
                        <a href={d.cover_letter_url} target="_blank" rel="noreferrer">
                          View cover letter
                        </a>
                      </p>
                    )}
                  </div>
                </details>

                {application.status === 'new' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary mt-3"
                    onClick={() => markReviewed(application.id)}
                  >
                    Mark as reviewed
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
