'use client';

import { useState } from 'react';
import type { User } from 'firebase/auth';
import type { SiteContent } from '@/types/site-content';
import ImageField from './ImageField';
import MediaLibraryPanel from './MediaLibraryPanel';
import CareerApplicationsPanel from './CareerApplicationsPanel';
import ContactMessagesPanel from './ContactMessagesPanel';
import TourBookingsPanel from './TourBookingsPanel';
import NewsletterSubscribersPanel from './NewsletterSubscribersPanel';
import { SITE_THEMES } from '@/lib/content/themes';

interface AdminEditorProps {
  content: SiteContent;
  onChange: (content: SiteContent) => void;
  user: User;
}

const sections = [
  'SEO',
  'Theme',
  'Hero',
  'Programs',
  'Callout',
  'About',
  'Testimonials',
  'Why Choose Us',
  'Activities',
  'Gallery',
  'Contact',
  'Footer',
  'Career',
  'Contact Messages',
  'Newsletter',
  'Tour Bookings',
  'Career Applications',
  'Media Library',
] as const;

export default function AdminEditor({
  content,
  onChange,
  user,
}: AdminEditorProps) {
  const [active, setActive] = useState<(typeof sections)[number]>('Hero');

  const update = <K extends keyof SiteContent>(
    key: K,
    value: SiteContent[K],
  ) => {
    onChange({ ...content, [key]: value });
  };

  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-md-3 col-lg-2">
          <div className="list-group sticky-top" style={{ top: 80 }}>
            {sections.map((section) => (
              <button
                key={section}
                type="button"
                className={`list-group-item list-group-item-action ${active === section ? 'active' : ''}`}
                onClick={() => setActive(section)}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
        <div className="col-md-9 col-lg-10">
          <div className="card p-4">
            {active === 'SEO' && (
              <>
                <h3>SEO & Site Info</h3>
                <label className="form-label">Page Title</label>
                <input
                  className="form-control mb-3"
                  value={content.seo.title}
                  onChange={(e) =>
                    update('seo', { ...content.seo, title: e.target.value })
                  }
                />
                <label className="form-label">Meta Description</label>
                <textarea
                  className="form-control mb-3"
                  rows={3}
                  value={content.seo.description}
                  onChange={(e) =>
                    update('seo', {
                      ...content.seo,
                      description: e.target.value,
                    })
                  }
                />
                <label className="form-label">Site URL (canonical)</label>
                <input
                  className="form-control mb-2"
                  value={content.seo.siteUrl}
                  onChange={(e) =>
                    update('seo', {
                      ...content.seo,
                      siteUrl: e.target.value,
                    })
                  }
                  placeholder="https://www.brightsproutslearning.com"
                />
                <p className="small text-muted mb-0">
                  Used for sitemap, social sharing, and search canonical URLs. Keep www/non-www
                  consistent with your live domain.
                </p>
              </>
            )}

            {active === 'Theme' && (
              <>
                <h3>Color Theme</h3>
                <p className="text-muted small mb-3">
                  Pick a theme to preview it live below and across the admin panel. Click Save
                  Content to publish for all visitors — no redeploy needed. If the live site still
                  shows the old colors, hard-refresh the page (Ctrl+F5).
                </p>
                <label className="form-label">Active theme</label>
                <select
                  className="form-select mb-4"
                  value={content.theme}
                  onChange={(e) =>
                    update('theme', e.target.value as typeof content.theme)
                  }
                >
                  {SITE_THEMES.map((theme) => (
                    <option key={theme.id} value={theme.id}>
                      {theme.label}
                    </option>
                  ))}
                </select>

                <h5 className="mb-3">Live preview</h5>
                <div
                  key={content.theme}
                  className="theme-preview-swatch border rounded p-4 mb-4"
                >
                  <div className="color-section rounded p-4 mb-3">
                    <h3 className="text-center mb-3">Section heading</h3>
                    <p className="text-center mb-3">Sample body text with theme colors.</p>
                    <div className="text-center">
                      <a className="btn btn-secondary me-2" href="#">
                        Primary button
                      </a>
                      <a className="btn" href="#">
                        Accent button
                      </a>
                    </div>
                  </div>
                  <footer className="rounded p-3 text-center text-white">
                    Footer background uses the selected theme
                  </footer>
                </div>

                <h5 className="mb-2">Homepage preview</h5>
                <p className="text-muted small mb-2">
                  This matches what visitors see after you save.
                </p>
                <iframe
                  key={content.theme}
                  title="Homepage theme preview"
                  src={`/?previewTheme=${encodeURIComponent(content.theme)}`}
                  className="w-100 border rounded"
                  style={{ height: 420, background: '#fff' }}
                />
              </>
            )}

            {active === 'Hero' &&
              content.hero.slides.map((slide, index) => (
                <div key={index} className="border rounded p-3 mb-3">
                  <h5>Slide {index + 1}</h5>
                  <input
                    className="form-control mb-2"
                    value={slide.title}
                    onChange={(e) => {
                      const slides = [...content.hero.slides];
                      slides[index] = { ...slide, title: e.target.value };
                      update('hero', { slides });
                    }}
                  />
                  <textarea
                    className="form-control mb-2"
                    rows={2}
                    value={slide.subtitle}
                    onChange={(e) => {
                      const slides = [...content.hero.slides];
                      slides[index] = { ...slide, subtitle: e.target.value };
                      update('hero', { slides });
                    }}
                  />
                  <ImageField
                    label="Background Image"
                    value={slide.backgroundImage}
                    user={user}
                    folder="hero"
                    onChange={(url) => {
                      const slides = [...content.hero.slides];
                      slides[index] = { ...slide, backgroundImage: url };
                      update('hero', { slides });
                    }}
                  />
                </div>
              ))}

            {active === 'Programs' && (
              <>
                <h3>Our Program</h3>
                <label className="form-label">Section title</label>
                <input
                  className="form-control mb-2"
                  value={content.services.title}
                  onChange={(e) =>
                    update('services', {
                      ...content.services,
                      title: e.target.value,
                    })
                  }
                />
                <label className="form-label">Subtitle</label>
                <input
                  className="form-control mb-2"
                  value={content.services.subtitle}
                  onChange={(e) =>
                    update('services', {
                      ...content.services,
                      subtitle: e.target.value,
                    })
                  }
                />
                <label className="form-label">Main text (bold paragraph)</label>
                <textarea
                  className="form-control mb-2"
                  rows={3}
                  value={content.services.mainText}
                  onChange={(e) =>
                    update('services', {
                      ...content.services,
                      mainText: e.target.value,
                    })
                  }
                />
                <label className="form-label">Secondary text</label>
                <textarea
                  className="form-control mb-2"
                  rows={2}
                  value={content.services.description}
                  onChange={(e) =>
                    update('services', {
                      ...content.services,
                      description: e.target.value,
                    })
                  }
                  placeholder="We welcome families from Aurora..."
                />
                <label className="form-label">Button text</label>
                <input
                  className="form-control mb-3"
                  value={content.services.ctaText}
                  onChange={(e) =>
                    update('services', {
                      ...content.services,
                      ctaText: e.target.value,
                    })
                  }
                />
                <ImageField
                  label="Side illustration (services.png)"
                  value={content.services.illustrationImage}
                  user={user}
                  folder="programs"
                  onChange={(url) =>
                    update('services', {
                      ...content.services,
                      illustrationImage: url,
                    })
                  }
                />
                <h5 className="mt-4">Program cards</h5>
                {content.services.programs.map((program, index) => (
                  <div
                    key={program.id}
                    className="border rounded p-3 mb-3 mt-3"
                  >
                    <input
                      className="form-control mb-2"
                      value={program.title}
                      onChange={(e) => {
                        const programs = [...content.services.programs];
                        programs[index] = { ...program, title: e.target.value };
                        update('services', { ...content.services, programs });
                      }}
                    />
                    <textarea
                      className="form-control mb-2"
                      rows={4}
                      value={program.bullets.join('\n')}
                      onChange={(e) => {
                        const programs = [...content.services.programs];
                        programs[index] = {
                          ...program,
                          bullets: e.target.value.split('\n').filter(Boolean),
                        };
                        update('services', { ...content.services, programs });
                      }}
                      placeholder="One bullet per line"
                    />
                    <ImageField
                      label="Program Image"
                      value={program.image}
                      user={user}
                      folder="programs"
                      onChange={(url) => {
                        const programs = [...content.services.programs];
                        programs[index] = { ...program, image: url };
                        update('services', { ...content.services, programs });
                      }}
                    />
                  </div>
                ))}
              </>
            )}

            {active === 'Callout' && (
              <>
                <h3>Schedule a Tour</h3>
                <input
                  className="form-control mb-2"
                  value={content.callout.title}
                  onChange={(e) =>
                    update('callout', {
                      ...content.callout,
                      title: e.target.value,
                    })
                  }
                />
                <textarea
                  className="form-control mb-2"
                  rows={3}
                  value={content.callout.description}
                  onChange={(e) =>
                    update('callout', {
                      ...content.callout,
                      description: e.target.value,
                    })
                  }
                />
                <label className="form-label">Button text</label>
                <input
                  className="form-control mb-2"
                  value={content.callout.buttonText}
                  onChange={(e) =>
                    update('callout', {
                      ...content.callout,
                      buttonText: e.target.value,
                    })
                  }
                />
                <p className="small text-muted mb-0">
                  The button always opens the tour scheduling modal (no page jump).
                </p>
              </>
            )}

            {active === 'About' && (
              <>
                <h3>About Us</h3>
                <label className="form-label">Section title</label>
                <input
                  className="form-control mb-2"
                  value={content.about.title}
                  onChange={(e) =>
                    update('about', { ...content.about, title: e.target.value })
                  }
                />
                <label className="form-label">Philosophy heading</label>
                <input
                  className="form-control mb-2"
                  value={content.about.philosophyTitle}
                  onChange={(e) =>
                    update('about', {
                      ...content.about,
                      philosophyTitle: e.target.value,
                    })
                  }
                />
                <ImageField
                  label="About image"
                  value={content.about.image}
                  user={user}
                  folder="about"
                  onChange={(url) =>
                    update('about', { ...content.about, image: url })
                  }
                />
                <label className="form-label">
                  Philosophy paragraphs (blank line between paragraphs)
                </label>
                <textarea
                  className="form-control mb-3"
                  rows={5}
                  value={content.about.philosophyParagraphs.join('\n\n')}
                  onChange={(e) =>
                    update('about', {
                      ...content.about,
                      philosophyParagraphs: e.target.value
                        .split('\n\n')
                        .filter(Boolean),
                    })
                  }
                />
                <h5>Feature cards</h5>
                {content.about.features.map((feature, index) => (
                  <div key={feature.id} className="border rounded p-3 mb-2">
                    <input
                      className="form-control mb-2"
                      value={feature.title}
                      onChange={(e) => {
                        const features = [...content.about.features];
                        features[index] = { ...feature, title: e.target.value };
                        update('about', { ...content.about, features });
                      }}
                      placeholder="Title"
                    />
                    <textarea
                      className="form-control mb-2"
                      rows={2}
                      value={feature.description}
                      onChange={(e) => {
                        const features = [...content.about.features];
                        features[index] = {
                          ...feature,
                          description: e.target.value,
                        };
                        update('about', { ...content.about, features });
                      }}
                      placeholder="Description"
                    />
                    <input
                      className="form-control"
                      value={feature.iconClass}
                      onChange={(e) => {
                        const features = [...content.about.features];
                        features[index] = {
                          ...feature,
                          iconClass: e.target.value,
                        };
                        update('about', { ...content.about, features });
                      }}
                      placeholder="Icon class e.g. flaticon-school"
                    />
                  </div>
                ))}
              </>
            )}

            {active === 'Testimonials' && (
              <>
                <h3>Testimonials</h3>
                <p className="text-muted small mb-3">
                  Parent quotes shown at the bottom of the About section on the homepage.
                </p>
                <div className="form-check mb-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="testimonials-enabled"
                    checked={content.about.testimonialsEnabled ?? true}
                    onChange={(e) =>
                      update('about', {
                        ...content.about,
                        testimonialsEnabled: e.target.checked,
                      })
                    }
                  />
                  <label className="form-check-label" htmlFor="testimonials-enabled">
                    Show testimonials on homepage
                  </label>
                </div>
                <label className="form-label">Section heading</label>
                <input
                  className="form-control mb-4"
                  value={content.about.testimonialsTitle ?? ''}
                  onChange={(e) =>
                    update('about', {
                      ...content.about,
                      testimonialsTitle: e.target.value,
                    })
                  }
                  placeholder="What Parents Think"
                />
                {(content.about.testimonials ?? []).map((testimonial, index) => (
                  <div key={testimonial.id} className="border rounded p-3 mb-3">
                    <h5 className="mb-3">Testimonial {index + 1}</h5>
                    <label className="form-label">Quote</label>
                    <textarea
                      className="form-control mb-2"
                      rows={3}
                      value={testimonial.quote}
                      onChange={(e) => {
                        const testimonials = [...(content.about.testimonials ?? [])];
                        testimonials[index] = {
                          ...testimonial,
                          quote: e.target.value,
                        };
                        update('about', { ...content.about, testimonials });
                      }}
                    />
                    <label className="form-label">Author</label>
                    <input
                      className="form-control mb-2"
                      value={testimonial.author}
                      onChange={(e) => {
                        const testimonials = [...(content.about.testimonials ?? [])];
                        testimonials[index] = {
                          ...testimonial,
                          author: e.target.value,
                        };
                        update('about', { ...content.about, testimonials });
                      }}
                      placeholder="Parent, Aurora"
                    />
                    <ImageField
                      label="Avatar image"
                      value={testimonial.image}
                      user={user}
                      folder="testimonials"
                      onChange={(url) => {
                        const testimonials = [...(content.about.testimonials ?? [])];
                        testimonials[index] = { ...testimonial, image: url };
                        update('about', { ...content.about, testimonials });
                      }}
                    />
                  </div>
                ))}
              </>
            )}

            {active === 'Why Choose Us' && (
              <>
                <h3>Why Choose Us</h3>
                <label className="form-label">Section title</label>
                <input
                  className="form-control mb-2"
                  value={content.team.title}
                  onChange={(e) =>
                    update('team', { ...content.team, title: e.target.value })
                  }
                />
                <label className="form-label">Intro heading</label>
                <input
                  className="form-control mb-2"
                  value={content.team.heading}
                  onChange={(e) =>
                    update('team', { ...content.team, heading: e.target.value })
                  }
                />
                <label className="form-label">Intro text</label>
                <textarea
                  className="form-control mb-3"
                  rows={3}
                  value={content.team.description}
                  onChange={(e) =>
                    update('team', {
                      ...content.team,
                      description: e.target.value,
                    })
                  }
                />
                <ImageField
                  label="Intro image"
                  value={content.team.mainImage}
                  user={user}
                  folder="why-choose-us"
                  onChange={(url) =>
                    update('team', { ...content.team, mainImage: url })
                  }
                />
                <h5 className="mt-4">Highlights</h5>
                {content.team.highlights.map((item, index) => (
                  <div key={item.id} className="border rounded p-3 mb-2">
                    <input
                      className="form-control mb-2"
                      value={item.title}
                      onChange={(e) => {
                        const highlights = [...content.team.highlights];
                        highlights[index] = { ...item, title: e.target.value };
                        update('team', { ...content.team, highlights });
                      }}
                    />
                    <textarea
                      className="form-control mb-2"
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const highlights = [...content.team.highlights];
                        highlights[index] = {
                          ...item,
                          description: e.target.value,
                        };
                        update('team', { ...content.team, highlights });
                      }}
                    />
                    <input
                      className="form-control"
                      value={item.iconClass}
                      onChange={(e) => {
                        const highlights = [...content.team.highlights];
                        highlights[index] = {
                          ...item,
                          iconClass: e.target.value,
                        };
                        update('team', { ...content.team, highlights });
                      }}
                      placeholder="Icon class e.g. flaticon-school"
                    />
                  </div>
                ))}
              </>
            )}

            {active === 'Activities' && (
              <>
                <h3>Activities</h3>
                <label className="form-label">Section title</label>
                <input
                  className="form-control mb-3"
                  value={content.activities.title}
                  onChange={(e) =>
                    update('activities', {
                      ...content.activities,
                      title: e.target.value,
                    })
                  }
                />
                {content.activities.categories.map((category, index) => (
                  <div key={category.id} className="border rounded p-3 mb-3">
                    <h5>Category {index + 1}</h5>
                    <label className="form-label">Tab title</label>
                    <input
                      className="form-control mb-2"
                      value={category.title}
                      onChange={(e) => {
                        const categories = [...content.activities.categories];
                        categories[index] = { ...category, title: e.target.value };
                        update('activities', { ...content.activities, categories });
                      }}
                    />
                    <label className="form-label">Activity list (one per line)</label>
                    <textarea
                      className="form-control mb-2"
                      rows={5}
                      value={category.items.join('\n')}
                      onChange={(e) => {
                        const categories = [...content.activities.categories];
                        categories[index] = {
                          ...category,
                          items: e.target.value.split('\n').filter(Boolean),
                        };
                        update('activities', { ...content.activities, categories });
                      }}
                    />
                    <ImageField
                      label="Category image"
                      value={category.image}
                      user={user}
                      folder="activities"
                      onChange={(url) => {
                        const categories = [...content.activities.categories];
                        categories[index] = { ...category, image: url };
                        update('activities', { ...content.activities, categories });
                      }}
                    />
                  </div>
                ))}
              </>
            )}

            {active === 'Gallery' && (
              <>
                <h3>Gallery</h3>
                <label className="form-label">Section title</label>
                <input
                  className="form-control mb-3"
                  value={content.gallery.title}
                  onChange={(e) =>
                    update('gallery', { ...content.gallery, title: e.target.value })
                  }
                />
                {content.gallery.items.map((item, index) => (
                  <div key={item.id} className="border rounded p-3 mb-2">
                    <h6>Image {index + 1}</h6>
                    <label className="form-label">Title</label>
                    <input
                      className="form-control mb-2"
                      value={item.title}
                      onChange={(e) => {
                        const items = [...content.gallery.items];
                        items[index] = { ...item, title: e.target.value };
                        update('gallery', { ...content.gallery, items });
                      }}
                    />
                    <label className="form-label">Alt text</label>
                    <input
                      className="form-control mb-2"
                      value={item.alt}
                      onChange={(e) => {
                        const items = [...content.gallery.items];
                        items[index] = { ...item, alt: e.target.value };
                        update('gallery', { ...content.gallery, items });
                      }}
                    />
                    <label className="form-label">Category</label>
                    <select
                      className="form-select mb-2"
                      value={item.category}
                      onChange={(e) => {
                        const items = [...content.gallery.items];
                        items[index] = {
                          ...item,
                          category: e.target.value as 'events' | 'facilities',
                        };
                        update('gallery', { ...content.gallery, items });
                      }}
                    >
                      <option value="events">Events</option>
                      <option value="facilities">Our Facilities</option>
                    </select>
                    <ImageField
                      label="Gallery image"
                      value={item.image}
                      user={user}
                      folder="gallery"
                      onChange={(url) => {
                        const items = [...content.gallery.items];
                        items[index] = { ...item, image: url };
                        update('gallery', { ...content.gallery, items });
                      }}
                    />
                  </div>
                ))}
              </>
            )}

            {active === 'Contact' && (
              <>
                <h3>Contact</h3>
                <label className="form-label">Phone</label>
                <input
                  className="form-control mb-2"
                  value={content.contact.phone}
                  onChange={(e) =>
                    update('contact', {
                      ...content.contact,
                      phone: e.target.value,
                    })
                  }
                />
                <label className="form-label">Email (also used for career application alerts)</label>
                <input
                  className="form-control mb-2"
                  value={content.contact.email}
                  onChange={(e) =>
                    update('contact', {
                      ...content.contact,
                      email: e.target.value,
                    })
                  }
                />
                <label className="form-label">Address</label>
                <textarea
                  className="form-control mb-2"
                  rows={2}
                  value={content.contact.address}
                  onChange={(e) =>
                    update('contact', {
                      ...content.contact,
                      address: e.target.value,
                    })
                  }
                />
                <label className="form-label">Google Maps link</label>
                <input
                  className="form-control mb-2"
                  value={content.contact.mapsUrl}
                  onChange={(e) =>
                    update('contact', {
                      ...content.contact,
                      mapsUrl: e.target.value,
                    })
                  }
                  placeholder="https://maps.app.goo.gl/..."
                />
                <div className="row g-2 mb-2">
                  <div className="col-sm-6">
                    <label className="form-label">Map latitude</label>
                    <input
                      type="number"
                      step="any"
                      className="form-control"
                      value={content.contact.mapLat}
                      onChange={(e) =>
                        update('contact', {
                          ...content.contact,
                          mapLat: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">Map longitude</label>
                    <input
                      type="number"
                      step="any"
                      className="form-control"
                      value={content.contact.mapLng}
                      onChange={(e) =>
                        update('contact', {
                          ...content.contact,
                          mapLng: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>
                <p className="small text-muted mb-0">
                  Pin matches{' '}
                  <a href={content.contact.mapsUrl} target="_blank" rel="noreferrer">
                    your Google Maps location
                  </a>
                  . Save after changing coordinates.
                </p>
              </>
            )}

            {active === 'Footer' && (
              <>
                <h3>Footer</h3>
                <input
                  className="form-control mb-2"
                  value={content.footer.weekdayHours}
                  onChange={(e) =>
                    update('footer', {
                      ...content.footer,
                      weekdayHours: e.target.value,
                    })
                  }
                />
                <input
                  className="form-control mb-2"
                  value={content.footer.copyright}
                  onChange={(e) =>
                    update('footer', {
                      ...content.footer,
                      copyright: e.target.value,
                    })
                  }
                />
              </>
            )}

            {active === 'Career' && (
              <>
                <h3>Career</h3>
                <div className="form-check mb-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={content.career.enabled}
                    onChange={(e) =>
                      update('career', {
                        ...content.career,
                        enabled: e.target.checked,
                      })
                    }
                  />
                  <label className="form-check-label">Show on homepage</label>
                </div>
                <label className="form-label">Section title</label>
                <input
                  className="form-control mb-2"
                  value={content.career.title}
                  onChange={(e) =>
                    update('career', { ...content.career, title: e.target.value })
                  }
                />
                <label className="form-label">Description</label>
                <textarea
                  className="form-control mb-2"
                  rows={3}
                  value={content.career.description}
                  onChange={(e) =>
                    update('career', {
                      ...content.career,
                      description: e.target.value,
                    })
                  }
                />
                <p className="small text-muted mb-0">
                  Applicants use the form at{' '}
                  <a href="/career" target="_blank" rel="noreferrer">
                    /career
                  </a>
                  . View submissions under Career Applications.
                </p>
              </>
            )}

            {active === 'Contact Messages' && (
              <>
                <h3>Contact messages</h3>
                <p className="text-muted small mb-3">
                  Messages from the homepage contact form.
                </p>
                <ContactMessagesPanel user={user} />
              </>
            )}

            {active === 'Newsletter' && (
              <>
                <h3>Newsletter subscribers</h3>
                <p className="text-muted small mb-3">
                  View signups from the footer form and send a message to all active subscribers.
                </p>
                <NewsletterSubscribersPanel user={user} />
              </>
            )}

            {active === 'Tour Bookings' && (
              <>
                <h3>Tour bookings</h3>
                <p className="text-muted small mb-3">
                  Tour requests from the Schedule a Tour form on the homepage.
                </p>
                <TourBookingsPanel user={user} />
              </>
            )}

            {active === 'Career Applications' && (
              <>
                <h3>Career applications</h3>
                <p className="text-muted small mb-3">
                  Submissions from the public apply page at{' '}
                  <a href="/career" target="_blank" rel="noreferrer">
                    /career
                  </a>
                  .
                </p>
                <CareerApplicationsPanel user={user} />
              </>
            )}

            {active === 'Media Library' && <MediaLibraryPanel user={user} />}
          </div>
        </div>
      </div>
    </div>
  );
}
