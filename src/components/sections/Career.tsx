'use client';

import React from 'react';
import type { SiteContent } from '@/types/site-content';

interface CareerProps {
  content: SiteContent['career'];
}

const Career: React.FC<CareerProps> = ({ content }) => {
  return (
    <section id="career" className="small-section">
      <div className="container">
        <div className="col-lg-8 offset-lg-2">
          <div className="section-heading">
            <h2>{content.title}</h2>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <p>{content.description}</p>
            <div className="page-scroll mt-4">
              <a className="btn" href="/career">
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;
