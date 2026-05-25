'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import Image from 'next/image';
import type { SiteContent } from '@/types/site-content';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const decoImages = [
  { left: '/images/sun.png', right: '/images/flower.png' },
  { left: '/images/bee.png', right: '/images/star.png' },
  { left: '/images/sun.png', right: '/images/flower.png' },
  { left: '/images/bee.png', right: '/images/star.png' },
];

const decoPositions = [
  { left: { top: '70px', left: '35%' }, right: { top: '380px', left: '7%' } },
  { left: { top: '70px', left: '8%' }, right: { top: '380px', left: '42%' } },
  { left: { top: '70px', left: '8%' }, right: { top: '380px', left: '42%' } },
  { left: { top: '70px', left: '8%' }, right: { top: '380px', left: '42%' } },
];

interface HeroSliderProps {
  content: SiteContent['hero'];
}

const HeroSlider = ({ content }: HeroSliderProps) => {
  return (
    <>
      <div id="layerslider" className="hero-swiper-wrapper">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          speed={1000}
          className="hero-swiper"
        >
          {content.slides.map((slide, index) => {
            const deco = decoImages[index % decoImages.length];
            const pos = decoPositions[index % decoPositions.length];
            return (
              <SwiperSlide key={index}>
                <div className="hero-slide">
                  <Image
                    src={slide.backgroundImage}
                    className="hero-slide-bg"
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="hero-slide-foreground">
                    <img
                      src={deco.left}
                      style={pos.left}
                      className="hero-deco hero-deco-left img-fluid parallax1"
                      alt=""
                    />
                    <div className="hero-slide-content">
                      <div className="header-text col-lg-5 col-xl-5 hero-header-text">
                        {index === 0 ? <h1>{slide.title}</h1> : <h2>{slide.title}</h2>}
                        <p className="subtitle">{slide.subtitle}</p>
                        <div className="page-scroll">
                          <a className="btn" href={slide.ctaLink}>
                            {slide.ctaText}
                          </a>
                        </div>
                      </div>
                    </div>
                    <img
                      src={deco.right}
                      style={pos.right}
                      className="hero-deco hero-deco-right img-fluid parallax2"
                      alt=""
                    />
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
      <div id="cloud-home" className="container-fluid cloud-divider">
        <svg
          id="deco-clouds1"
          className="head"
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          width="100%"
          height="100"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M-5 100 Q 0 20 5 100 Z
               M0 100 Q 5 0 10 100
               M5 100 Q 10 30 15 100
               M10 100 Q 15 10 20 100
               M15 100 Q 20 30 25 100
               M20 100 Q 25 -10 30 100
               M25 100 Q 30 10 35 100
               M30 100 Q 35 30 40 100
               M35 100 Q 40 10 45 100
               M40 100 Q 45 50 50 100
               M45 100 Q 50 20 55 100
               M50 100 Q 55 40 60 100
               M55 100 Q 60 60 65 100
               M60 100 Q 65 50 70 100
               M65 100 Q 70 20 75 100
               M70 100 Q 75 45 80 100
               M75 100 Q 80 30 85 100
               M80 100 Q 85 20 90 100
               M85 100 Q 90 50 95 100
               M90 100 Q 95 25 100 100
               M95 100 Q 100 15 105 100 Z"
          />
        </svg>
      </div>
    </>
  );
};

export default HeroSlider;
