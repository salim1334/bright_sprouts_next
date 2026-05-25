'use client';

import React from 'react';
import type { SiteContent } from '@/types/site-content';

interface TeamProps {
  content: SiteContent['team'];
}

const Team: React.FC<TeamProps> = ({ content }) => {
  return (
    <section id="team" className="color-section">
      <svg
        className="triangleShadow"
        xmlns="http://www.w3.org/2000/svg"
        version="1.1"
        width="100%"
        height="100"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path className="trianglePath1" d="M0 0 L50 100 L100 0 Z" />
      </svg>
      <div className="container">
        <div className="col-lg-8 offset-lg-2">
          <div className="section-heading">
            <h2>{content.title}</h2>
          </div>
        </div>
        <div className="row why-choose-intro align-items-center">
          <div className="col-lg-5 col-xl-4 res-margin">
            <div className="about-carousel-frame why-choose-image-frame">
              <div className="about-carousel-image-wrap">
                <img src={content.mainImage} alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-7 col-xl-6 offset-xl-1 p-2 ps-xl-4">
            <h3>{content.heading}</h3>
            <p>{content.description}</p>
          </div>
        </div>

        <div className="row why-choose-highlights g-4 mt-4">
          {content.highlights.map((item) => (
            <div className="col-md-6 col-lg-3" key={item.id}>
              <div className="why-choose-card text-center h-100">
                <i className={item.iconClass}></i>
                <h5>{item.title}</h5>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
