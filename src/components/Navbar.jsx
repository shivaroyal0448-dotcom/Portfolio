import React, { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        SIVA<span style={{ color: '#0d9488' }}>  </span>ROYAL
      </div>

      {/* HAMBURGER BUTTON — visible only on mobile */}
      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>

      {/* NAV LINKS */}
      <div className={`navbar-links ${menuOpen ? 'mobile-open' : ''}`}>
        <a href="#about"      className="nav-link" onClick={closeMenu}>About</a>
        <a href="#skills"     className="nav-link" onClick={closeMenu}>Skills</a>
        <a href="#projects"   className="nav-link" onClick={closeMenu}>Projects</a>
        <a href="#experience" className="nav-link" onClick={closeMenu}>Experience</a>
        <a href="#contact"    className="nav-link" onClick={closeMenu}>Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
