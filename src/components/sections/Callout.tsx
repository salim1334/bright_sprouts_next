'use client';

import type { SiteContent } from '@/types/site-content';
import { useTourBooking } from '@/context/TourBookingContext';

interface CalloutProps {
  content: SiteContent['callout'];
}

const Callout = ({ content }: CalloutProps) => {
  const { openTourModal } = useTourBooking();

  return (
    <section id="callout" className="small-section">
      <div className="d-none d-lg-block">
        <div className="cloud x1"></div>
        <div className="cloud x2"></div>
        <div className="cloud x3"></div>
        <div className="cloud x4"></div>
        <div className="cloud x5"></div>
        <div className="cloud x6"></div>
        <div className="cloud x7"></div>
      </div>
      <div className="container">
        <div className="sun d-none d-lg-block">
          <div className="sun-face">
            <div className="sun-hlight"></div>
            <div className="sun-leye"></div>
            <div className="sun-reye"></div>
            <div className="sun-lred"></div>
            <div className="sun-rred"></div>
            <div className="sun-smile"></div>
          </div>
          <div className="sun-anime">
            <div className="sun-ball"></div>
            <div className="sun-light"><b></b><s></s></div>
            <div className="sun-light"><b></b><s></s></div>
            <div className="sun-light"><b></b><s></s></div>
            <div className="sun-light"><b></b><s></s></div>
          </div>
        </div>
        <div className="col-lg-6 d-inline-block p-3">
          <div className="card text-center ">
            <h3>{content.title}</h3>
            <p>{content.description}</p>
            <div className="page-scroll">
              <button type="button" className="btn" onClick={openTourModal}>
                {content.buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Callout;
