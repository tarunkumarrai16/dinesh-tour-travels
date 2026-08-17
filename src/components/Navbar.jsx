import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo / Business Name */}
        <a href="#home" className="brand" onClick={closeMenu}>
          <div className="brand-icon">
            <img src="/dinesh-tour-car.svg" alt="" />
          </div>

          <div className="brand-text">
            <span>Dinesh Tour &amp;</span>
            <strong>Travels</strong>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#packages" onClick={closeMenu}>Packages</a>
          <a href="#offers" onClick={closeMenu}>Offers</a>
          <a href="#corporate" onClick={closeMenu}>Corporate</a>
          <a href="#reviews" onClick={closeMenu}>Reviews</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/91XXXXXXXXXX"
          className="navbar-whatsapp"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

      </div>
    </header>
  );
}

export default Navbar;