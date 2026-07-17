import React, { useState, useEffect } from 'react';

const Navbar = ({ cartCount }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar">
        <a href="#" className="logo" onClick={closeMenu}>
          🌍 Tour<span>Escape</span>
        </a>

        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          <a href="#" className="nav-link" onClick={closeMenu}>Home</a>
          <a href="#destinations" className="nav-link" onClick={closeMenu}>Destinations</a>
          <a href="#packages" className="nav-link" onClick={closeMenu}>Packages</a>
          <a href="#services" className="nav-link" onClick={closeMenu}>Services</a>
          <a href="#testimonials" className="nav-link" onClick={closeMenu}>Reviews</a>
          <a href="#footer" className="nav-link" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="nav-actions">
          <div className="cart-icon" title="Booked Packages">
            💼
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>
          <a href="#packages" className="btn btn-primary btn-sm">Book Now</a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
