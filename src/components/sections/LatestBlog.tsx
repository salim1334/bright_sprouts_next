'use client';

import React from 'react';
import SlickSlider, { sliderSettings } from '../ui/SlickSlider';
import ScrollParallaxDecor from '../ui/ScrollParallaxDecor';
import type { SiteContent } from '@/types/site-content';

const parallaxObject = '/images/parallaxobject3.png';

interface LatestBlogProps {
  content: SiteContent['blog'];
}

const LatestBlog: React.FC<LatestBlogProps> = ({ content }) => {
  if (!content.posts.length) return null;

  return (
    <>
      <section id="latestblog">
        <div className="container">
          <div className="section-heading">
            <h2>{content.title}</h2>
          </div>
          <div className="col-lg-12 color_block">
            <SlickSlider className="slider-3" settings={sliderSettings.blog}>
              {content.posts.map((post) => (
                <div className="blog-preview col-md-12" key={post.id}>
                  <img src={post.image} className="img-fluid" alt={post.title} />
                  <div className="latest-caption text-center">
                    <a href={post.link}>
                      <h4>{post.title}</h4>
                    </a>
                    <div className="post-info">
                      <p>
                        <i className="fa-regular fa-clock"></i>
                        {post.date}
                      </p>
                      <p>
                        <i className="fa fa-user"></i>by {post.author}
                      </p>
                    </div>
                    <p>{post.excerpt}</p>
                    <a className="btn" href={post.link}>
                      Read More
                    </a>
                  </div>
                </div>
              ))}
            </SlickSlider>
          </div>
        </div>
      </section>

      <ScrollParallaxDecor
        className="parallax-object3 d-none d-lg-block"
        scrollAnchor="#latestblog"
        data-0="opacity:1;transform:translatex(100px);"
        data-100="transform:translatex(0px);"
      >
        <img src={parallaxObject} alt="" />
      </ScrollParallaxDecor>
    </>
  );
};

export default LatestBlog;
