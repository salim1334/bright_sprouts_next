'use client';

import Link from 'next/link';
const logo = '/images/logo.png';
import { useState, useEffect } from 'react';
import type { SiteContent } from '@/types/site-content';
import { useRouter } from 'next/navigation';

interface FooterProps {
  content: SiteContent['footer'];
}

const Footer = ({ content }: FooterProps) => {
  const router = useRouter();
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Secret admin redirect state
  const [adminKeyPresses, setAdminKeyPresses] = useState<string[]>([]);
  const [adminTapCount, setAdminTapCount] = useState(0);
  let tapTimer: NodeJS.Timeout;

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Secret keyboard combination for admin (press 'a', 'd', 'm', 'i', 'n' in sequence)
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const secretCode = ['a', 'd', 'm', 'i', 'n'];
      const newKeyPresses = [...adminKeyPresses, e.key.toLowerCase()];

      // Keep only last 5 keys
      while (newKeyPresses.length > secretCode.length) {
        newKeyPresses.shift();
      }

      setAdminKeyPresses(newKeyPresses);

      // Check if sequence matches
      if (newKeyPresses.join('') === secretCode.join('')) {
        router.push('/admin');
        setAdminKeyPresses([]);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [adminKeyPresses, router]);

  // Secret tap combination for mobile (triple tap on the logo area)
  const handleSecretTap = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    clearTimeout(tapTimer);
    setAdminTapCount((prev) => prev + 1);

    tapTimer = setTimeout(() => {
      if (adminTapCount + 1 >= 3) {
        router.push('/admin');
      }
      setAdminTapCount(0);
    }, 500);
  };

  // Newsletter form state
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle email input change
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    // Clear messages when user starts typing
    setErrorMessage('');
    setSuccessMessage('');
  };

  // Validate email format
  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return re.test(email);
  };

  // Handle newsletter subscription
  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Clear previous messages
    setErrorMessage('');
    setSuccessMessage('');

    // Validate email
    if (!email) {
      setErrorMessage('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setErrorMessage('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'footer' }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(
          result.error || 'Something went wrong. Please try again.'
        );
        return;
      }

      setSuccessMessage(
        result.message || 'Thank you for subscribing to our newsletter!'
      );
      setEmail('');
    } catch (error) {
      setErrorMessage('Something went wrong. Please try again later.');
      console.error('Newsletter subscription error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle smooth scroll to top
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Handle social media click (you can customize this)
  const handleSocialClick = (platform: string) => {
    // Add your analytics or social sharing logic here
    console.log(`Social media clicked: ${platform}`);
  };

  const isCurrentlyOpen = (hours) => {
    const match = hours.match(
      /(\d+)\s*(a\.m\.|p\.m\.)\s*to\s*(\d+)\s*(a\.m\.|p\.m\.)/i
    );

    if (!match) return false;

    const [, startHour, startPeriod, endHour, endPeriod] = match;

    const convertTo24Hour = (hour, period) => {
      let h = parseInt(hour);

      if (period.toLowerCase().includes('p') && h !== 12) h += 12;
      if (period.toLowerCase().includes('a') && h === 12) h = 0;

      return h;
    };

    const opening = convertTo24Hour(startHour, startPeriod);
    const closing = convertTo24Hour(endHour, endPeriod);

    const now = new Date();
    const currentTime = now.getHours() + now.getMinutes() / 60;

    return currentTime >= opening && currentTime < closing;
  };

  return (
    <>
      {/* Clouds SVG Divider */}
      <div id="footer-divider" className="container-fluid cloud-divider">
        <svg
          id="deco-clouds"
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
          ></path>
        </svg>
      </div>

      <footer>
        <div className="container">
          <div className="row">
            {/* Newsletter Section */}
            <div className="col-lg-3 text-center res-margin my-auto">
              <h6 className="text-light">{content.newsletterTitle}</h6>

              {/* Newsletter Form */}
              <div id="mc_embed_signup">
                <form
                  onSubmit={handleSubscribe}
                  id="newsletter-form"
                  name="newsletter-form"
                  className="validate"
                  noValidate
                >
                  <div id="mc_embed_signup_scroll">
                    <div className="mc-field-group">
                      <input
                        type="email"
                        value={email}
                        onChange={handleEmailChange}
                        name="EMAIL"
                        placeholder="Email address"
                        className="form-control required email"
                        id="mce-EMAIL"
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="optionalParent">
                      <div className="clear foot">
                        <input
                          type="submit"
                          className="btn btn-primary"
                          value={isSubmitting ? 'Subscribing...' : 'Subscribe'}
                          name="subscribe"
                          id="newsletter-subscribe-btn"
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div
                      id="newsletter-feedback"
                      className="newsletter-feedback"
                      aria-live="polite"
                    >
                      {errorMessage && (
                        <div
                          className="newsletter-feedback__error"
                          role="alert"
                        >
                          {errorMessage}
                        </div>
                      )}
                      {successMessage && (
                        <div
                          className="newsletter-feedback__success"
                          role="status"
                        >
                          {successMessage}
                        </div>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Bottom Credits & Social Media */}
            <div className="col-lg-6 res-margin my-auto">
              <Link
                href="/"
                className="d-block mx-auto"
                style={{ width: 'fit-content' }}
                onClick={handleSecretTap}
              >
                <img src={logo} alt="Logo" />
              </Link>

              {/* Social Media Icons */}
              <div className="social-media text-center mt-3">
                <Link
                  href="#"
                  title="Twitter"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSocialClick('twitter');
                  }}
                >
                  <i className="fa-brands fa-twitter"></i>
                </Link>
                <Link
                  href="#"
                  title="Facebook"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSocialClick('facebook');
                  }}
                >
                  <i className="fa-brands fa-facebook-f"></i>
                </Link>
                <Link
                  href="#"
                  title="LinkedIn"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSocialClick('linkedin');
                  }}
                >
                  <i className="fa-brands fa-linkedin"></i>
                </Link>
                <Link
                  href="#"
                  title="Pinterest"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSocialClick('pinterest');
                  }}
                >
                  <i className="fa-brands fa-pinterest"></i>
                </Link>
                <Link
                  href="#"
                  title="Instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSocialClick('instagram');
                  }}
                >
                  <i className="fa-brands fa-instagram"></i>
                </Link>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="col-lg-3 my-auto text-center">
              <h6 className="text-light">{content.openingHoursTitle}</h6>
              <table className="table">
                <tbody>
                  <tr className="text-light">
                    <td>{content.weekdayLabel}</td>
                    <td>{content.weekdayHours}</td>
                  </tr>
                  <tr className="text-light">
                    <td>Now</td>
                    <td>
                      {isCurrentlyOpen(content.weekdayHours) ? (
                        <span className="badge bg-success m-0">Open</span>
                      ) : (
                        <span className="badge bg-danger m-0">Closed</span>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <hr />

        {/* Credits */}
        <p className="credits">
          {content.copyright} &mdash; Copyright &copy;{' '}
          {new Date().getFullYear()}
        </p>

        {/* Go To Top Link */}
        <div className="page-scroll d-none d-lg-block">
          <Link
            href="#page-top"
            className="back-to-top"
            onClick={scrollToTop}
            style={{ display: showBackToTop ? 'block' : 'none' }}
          >
            <i className="fa fa-angle-up"></i>
          </Link>
        </div>
      </footer>
    </>
  );
};

export default Footer;
