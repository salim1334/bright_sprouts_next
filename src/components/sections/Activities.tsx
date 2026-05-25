'use client';

import React from 'react';
import ScrollParallaxDecor from '../ui/ScrollParallaxDecor';
import type { SiteContent } from '@/types/site-content';

const parallaxObject = '/images/parallaxobject2.png';

interface ActivitiesProps {
  content: SiteContent['activities'];
}

const Activities: React.FC<ActivitiesProps> = ({ content }) => {
  return (
    <>
      <section id="activities">
        <div className="container">
          <div className="section-heading">
            <h2>{content.title}</h2>
          </div>
          <ul
            className="nav nav-tabs justify-content-center"
            id="pills-tab"
            role="tablist"
          >
            {content.categories.map((category, index) => (
              <li className="nav-item" role="presentation" key={category.id}>
                <button
                  className={`nav-link ${index === 0 ? 'active' : ''}`}
                  id={`pills-${category.id}-tab`}
                  data-bs-toggle="pill"
                  data-bs-target={`#pills-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={index === 0}
                >
                  {category.title.split(' ')[0]}
                </button>
              </li>
            ))}
          </ul>
          <div className="tab-content color_block" id="pills-tabContent">
            {content.categories.map((category, index) => (
              <div
                className={`tab-pane ${index === 0 ? 'show active' : ''}`}
                id={`pills-${category.id}`}
                role="tabpanel"
                aria-labelledby={`pills-${category.id}-tab`}
                key={category.id}
              >
                <div className="row g-lg-5 align-items-center">
                  <div className="col-lg-5">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="img-fluid rounded-circle"
                    />
                  </div>
                  <div className="col-lg-7">
                    <h3>{category.title}</h3>
                    <ul className="list-unstyled mt-4">
                      {category.items.map((item) => (
                        <li key={item} className="mb-2">
                          <i className="fa fa-check me-2"></i>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ScrollParallaxDecor
        className="parallax-object2 d-none d-lg-block"
        scrollAnchor="#activities"
        data-0="opacity:1;"
        data-100="transform:translatey(0%);"
        data-center-bottom="transform:translatey(-80%);"
      >
        <img src={parallaxObject} alt="" />
      </ScrollParallaxDecor>
    </>
  );
};

export default Activities;
