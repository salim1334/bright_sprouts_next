'use client';

import React from 'react';
import SlickSlider, { sliderSettings } from '../ui/SlickSlider';
import ScrollParallaxDecor from '../ui/ScrollParallaxDecor';
import type { SiteContent } from '@/types/site-content';

const parallaxObject1 = '/images/parallaxobject1.png';

interface AboutProps {
  content: SiteContent['about'];
}

const About: React.FC<AboutProps> = ({ content }) => {
  const featureRows = [];
  for (let i = 0; i < content.features.length; i += 3) {
    featureRows.push(content.features.slice(i, i + 3));
  }

  return (
    <>
      <section id="about">
        <div className="container">
          <div className="col-lg-8 offset-lg-2">
            <div className="section-heading">
              <h2>{content.title}</h2>
            </div>
          </div>
          <div className="row align-items-center justify-content-center">
            <div className="col-sm-12 col-lg-4 about-carousel-col">
              <div className="about-carousel-frame" id="carousel-about">
                <div className="about-carousel-image-wrap">
                  <img src={content.image} alt="" />
                </div>
              </div>
            </div>
            <div className="col-lg-7 col-sm-12">
              <h3>{content.philosophyTitle}</h3>
              {content.philosophyParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="row features">
            {featureRows.map((row, rowIndex) => (
              <div className="row" key={rowIndex}>
                {row.map((feature) => (
                  <div className="col-md-4 media text-center p-5" key={feature.id}>
                    <i className={feature.iconClass}></i>
                    <div className="feature-body">
                      <h5 className="feature-heading">{feature.title}</h5>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {(content.testimonialsEnabled ?? true) &&
            (content.testimonials?.length ?? 0) > 0 && (
            <div className="col-lg-12 col-sm-12 paper_block mt-5">
              <h3 className="text-center">{content.testimonialsTitle}</h3>
              <SlickSlider
                className="slider-2 testimonials-slider"
                settings={sliderSettings.testimonials}
              >
                {(content.testimonials ?? []).map((testimonial) => (
                  <div key={testimonial.id} className="testimonial-slide">
                    <blockquote>
                      <div className="testimonial-avatar">
                        <img src={testimonial.image} alt="" className="rounded-circle" />
                      </div>
                      <div className="quote-test text-center">
                        <p>{testimonial.quote}</p>
                        <small>
                          <i className="fa fa-user"></i>
                          {testimonial.author}
                        </small>
                      </div>
                    </blockquote>
                  </div>
                ))}
              </SlickSlider>
            </div>
          )}
        </div>
      </section>
      <ScrollParallaxDecor
        className="parallax-object1 d-none d-lg-block"
        scrollAnchor="#about"
        data-0="opacity:1;"
        data-100="transform:translatey(20%);"
        data-center-bottom="transform:translatey(-60%);"
      >
        <img src={parallaxObject1} alt="" />
      </ScrollParallaxDecor>
    </>
  );
};

export default About;
