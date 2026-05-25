'use client';

import type { SiteContent } from '@/types/site-content';

interface ServicesProps {
  content: SiteContent['services'];
}

const Services = ({ content }: ServicesProps) => {
  return (
    <section id="services" className="color-section">
      <div className="container">
        <div className="col-lg-8 offset-lg-2">
          <div className="section-heading">
            <h2>{content.title}</h2>
          </div>
        </div>

        <div className="row align-items-center">
          <div className="col-md-12 col-lg-6 text-center">
            <h3 className="text-center">{content.subtitle}</h3>
            <p className="fw-bold">{content.mainText}</p>
            <p>{content.description}</p>
            <a className="btn" href="#contact">
              {content.ctaText}
            </a>
          </div>
          <div className="col-md-12 col-lg-5 offset-lg-1">
            <img
              src={content.illustrationImage}
              alt="Programs illustration"
              className="img-fluid mx-auto"
              loading="lazy"
            />
          </div>
        </div>

        <div className="row mt-5 g-lg-5">
          {content.programs.map((program) => (
            <div key={program.id} className="col-lg-4">
              <div className="service float">
                <img
                  src={program.image}
                  alt={program.title}
                  className="rounded-circle mx-auto img-fluid"
                  loading="lazy"
                />
                <h4>{program.title}</h4>
                <ul className="text-start mt-3">
                  {program.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
