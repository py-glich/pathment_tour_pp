import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      alert('Thank you for subscribing to our newsletter!');
      setSubscribed(false);
    }, 1000);
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer-grid">
        <div className="footer-info">
          <a href="#" className="logo">
            🌍 Tour<span>Escape</span>
          </a>
          <p className="footer-desc">
            We are dedicated to crafting unforgettable journeys and custom-tailored travel experiences that inspire and excite.
          </p>
          <div className="social-links">
            <span className="social-icon" title="Facebook">📘</span>
            <span className="social-icon" title="Instagram">📸</span>
            <span className="social-icon" title="Twitter">🐦</span>
            <span className="social-icon" title="Pinterest">📌</span>
          </div>
        </div>

        <div>
          <h4 className="footer-column-title">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#" className="footer-link">Home</a></li>
            <li><a href="#destinations" className="footer-link">Destinations</a></li>
            <li><a href="#packages" className="footer-link">Packages</a></li>
            <li><a href="#services" className="footer-link">Services</a></li>
            <li><a href="#testimonials" className="footer-link">Reviews</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-column-title">Help & Support</h4>
          <ul className="footer-links">
            <li><a href="#" className="footer-link">Contact Us</a></li>
            <li><a href="#" className="footer-link">FAQs</a></li>
            <li><a href="#" className="footer-link">Terms & Conditions</a></li>
            <li><a href="#" className="footer-link">Privacy Policy</a></li>
            <li><a href="#" className="footer-link">Refund Policy</a></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h4 className="footer-column-title">Newsletter</h4>
          <p>Subscribe to our newsletter to receive the latest travel deals, tips, and inspiration.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">
              {subscribed ? 'Done' : 'Join'}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} TourEscape. All rights reserved. Made for learning.
        </p>
        <div className="footer-bottom-links">
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Terms</a>
          <a href="#" className="footer-link">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
