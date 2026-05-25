'use client';

import Slider, { Settings } from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface SlickSliderProps {
  children: React.ReactNode;
  settings?: Settings;
  className?: string;
  id?: string;
}

const SlickSlider = ({ children, settings, className, id }: SlickSliderProps) => {
  return (
    <div className={className} id={id}>
      <Slider {...settings}>{children}</Slider>
    </div>
  );
};

export const sliderSettings = {
  testimonials: {
    dots: true,
    autoplaySpeed: 2000,
    slidesToShow: 2,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: '0px',
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  },
  blog: {
    dots: true,
    arrows: true,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  },
};

export default SlickSlider;
