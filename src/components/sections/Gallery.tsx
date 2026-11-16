'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { GalleryItem, SiteContent } from '@/types/site-content';

interface LightboxState {
  isOpen: boolean;
  currentImage: GalleryItem | null;
  currentIndex: number;
}

interface GalleryProps {
  content: SiteContent['gallery'];
}

const Gallery: React.FC<GalleryProps> = ({ content }) => {
  const [activeFilter, setActiveFilter] = useState<string>('*');
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    currentImage: null,
    currentIndex: 0,
  });
  const [isAnimating, setIsAnimating] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  const filteredImages =
    activeFilter === '*'
      ? content.items
      : content.items.filter((img) => img.category === activeFilter);

  useEffect(() => {
    if (!lightbox.isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox.isOpen]);

  const openLightbox = (image: GalleryItem, index: number) => {
    setLightbox({ isOpen: true, currentImage: image, currentIndex: index });
  };

  const closeLightbox = () => {
    setLightbox({ isOpen: false, currentImage: null, currentIndex: 0 });
  };

  const nextImage = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    const nextIndex = (lightbox.currentIndex + 1) % filteredImages.length;
    setLightbox({
      isOpen: true,
      currentImage: filteredImages[nextIndex],
      currentIndex: nextIndex,
    });
    setTimeout(() => setIsAnimating(false), 300);
  }, [filteredImages, isAnimating, lightbox.currentIndex]);

  const prevImage = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    const prevIndex =
      (lightbox.currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setLightbox({
      isOpen: true,
      currentImage: filteredImages[prevIndex],
      currentIndex: prevIndex,
    });
    setTimeout(() => setIsAnimating(false), 300);
  }, [filteredImages, isAnimating, lightbox.currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox.isOpen) return;
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'Escape') closeLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.isOpen, nextImage, prevImage]);

  return (
    <>
      <section id="gallery" className="color-section">
        <svg
          className="triangleShadow"
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          width="100%"
          height="100"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ display: 'block' }}
        >
          <path className="trianglePath1" d="M0 0 L50 100 L100 0 Z" />
        </svg>

        <div className="container">
          <div className="section-heading">
            <h2>{content.title}</h2>
          </div>

          <div className="text-center col-md-12">
            <ul className="nav nav-pills justify-content-center cat mb-5" id="gallerytab">
              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link ${activeFilter === '*' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('*')}
                >
                  All
                </button>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link ${activeFilter === 'events' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('events')}
                >
                  Events
                </button>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link ${activeFilter === 'facilities' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('facilities')}
                >
                  Our Facilities
                </button>
              </li>
            </ul>
          </div>

          <div className="row" ref={galleryRef}>
            <div className="col-md-12">
              <div id="lightbox" className="row">
                {filteredImages.map((image, index) => (
                  <div
                    key={image.id}
                    className={`col-sm-6 col-md-6 col-lg-4 ${image.category}`}
                  >
                    <div className="portfolio-item">
                      <div className="gallery-thumb">
                        <img
                          className="img-fluid w-100"
                          src={image.image}
                          alt={image.alt}
                          style={{ cursor: 'pointer' }}
                          onClick={() => openLightbox(image, index)}
                        />
                        <span className="overlay-mask"></span>
                        <a
                          href="#"
                          className="link centered"
                          title={image.title}
                          onClick={(e) => {
                            e.preventDefault();
                            openLightbox(image, index);
                          }}
                        >
                          <i className="fa fa-expand"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {lightbox.isOpen && lightbox.currentImage && (
        <div
          className="lightbox-modal"
          onClick={closeLightbox}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.currentImage.image}
              alt={lightbox.currentImage.alt}
              style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }}
            />
            <p className="text-center text-light mt-3">
              {lightbox.currentImage.title} ({lightbox.currentIndex + 1} /{' '}
              {filteredImages.length})
            </p>
            <button type="button" className="btn btn-light mt-2" onClick={closeLightbox}>
              Close
            </button>
            {filteredImages.length > 1 && (
              <div className="d-flex justify-content-center gap-3 mt-2">
                <button type="button" className="btn btn-secondary" onClick={prevImage}>
                  Previous
                </button>
                <button type="button" className="btn btn-secondary" onClick={nextImage}>
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
