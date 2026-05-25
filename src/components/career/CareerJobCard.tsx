'use client';

import type { CareerJob } from '@/data/career-jobs';

interface CareerJobCardProps {
  job: CareerJob;
  onApply: (title: string) => void;
}

export default function CareerJobCard({ job, onApply }: CareerJobCardProps) {
  return (
    <div className="col-md-6 col-lg-6 mb-4">
      <div className="card h-100 career-job-card">
        <div className="card-body">
          <h4 className="card-title">{job.title}</h4>
          {job.details && <p className="text-muted small mb-2">{job.details}</p>}
          <p className="mb-1">
            <strong>Type:</strong> {job.type}
          </p>
          <p className="mb-3">
            <strong>Salary:</strong> {job.salary}
          </p>
          <p>{job.overview}</p>
          <h6 className="mt-3">Key responsibilities</h6>
          <ul>
            {job.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h6>Requirements</h6>
          <ul className="mb-4">
            {job.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <button type="button" className="btn" onClick={() => {
            onApply(job.title);
            document.getElementById('career-application-form')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }}>
            Apply Here
          </button>
        </div>
      </div>
    </div>
  );
}
