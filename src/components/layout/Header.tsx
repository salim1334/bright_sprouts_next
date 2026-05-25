'use client';

import { useEffect, useState } from 'react';

const logo = '/images/logo.png';

const Header = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleNavClick = () => {
      const collapse = document.getElementById('nav-alphabet');
      if (collapse?.classList.contains('show')) {
        collapse.classList.remove('show');
      }
    };

    const links = document.querySelectorAll('.navbar-nav>li:not(.dropdown) .nav-link');
    links.forEach((link) => link.addEventListener('click', handleNavClick));
    return () => {
      links.forEach((link) => link.removeEventListener('click', handleNavClick));
    };
  }, []);

  return (
    <>
      <div id="preloader" style={{ display: loading ? 'flex' : 'none' }}>
        <div className="preloader">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <nav className="navbar navbar-expand-xl fixed-top">
        <div className="container">
          <a
            className="navbar-brand-small page-scroll my-auto d-xl-none"
            href="#page-top"
          >
            <img src={logo} alt="Bright Sprouts Learning" />
          </a>

          <div className="justify-content-lg-end">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#nav-alphabet"
              aria-controls="nav-alphabet"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <i className="fa fa-bars" aria-hidden="true"></i>
            </button>
          </div>

          <div className="collapse navbar-collapse" id="nav-alphabet">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item home">
                <a className="nav-link active" href="#layerslider">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#services">
                  Services
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#team">
                  Why Choose Us
                </a>
              </li>
              <li className="nav-item d-none d-xl-block navbar-brand-centered">
                <a href="#page-top">
                  <img src={logo} alt="Bright Sprouts Learning" />
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#activities">
                  Activities
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#gallery">
                  Gallery
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/career">
                  Career
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
