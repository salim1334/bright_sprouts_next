'use client';

import { useState } from 'react';
import { careerJobs } from '@/data/career-jobs';
import CareerJobCard from './CareerJobCard';
import CareerApplicationWizard from './CareerApplicationWizard';

export default function CareerJobOpportunities() {
  const [selectedJob, setSelectedJob] = useState(careerJobs[0]?.title ?? '');

  return (
    <section id="careers-content" className="py-4">
      <div className="section-heading text-center mb-4">
        <h2>Current Opportunities</h2>
        <p className="lead">
          We&apos;re always looking for passionate individuals who share our commitment to
          nurturing young minds through play-based learning.
        </p>
      </div>

      <div className="row mb-5">
        {careerJobs.map((job) => (
          <CareerJobCard key={job.title} job={job} onApply={setSelectedJob} />
        ))}
      </div>

      <div id="career-application-form">
        <CareerApplicationWizard jobTitle={selectedJob} />
      </div>
    </section>
  );
}
