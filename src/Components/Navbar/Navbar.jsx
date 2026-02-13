import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import mike from "../../assets/mike.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div className="page-container navbar-inner">

          {/* Logo */}
          <div className="navbar-logo">
            <img src={logo} alt="Logo" />
            <span>Positivus</span>
          </div>

          {/* Desktop Links */}
          <ul className="navbar-links desktop">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Use Cases</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Blog</a></li>
          </ul>

          <button className="quote-btn desktop">
            Request a Quote
          </button>

          {/* Hamburger */}
          <div
            className={`hamburger ${isOpen ? "active" : ""}`}
            onClick={() => setIsOpen(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`overlay ${isOpen ? "show" : ""}`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <ul>
          <li><a href="#" onClick={() => setIsOpen(false)}>About Us</a></li>
          <li><a href="#" onClick={() => setIsOpen(false)}>Services</a></li>
          <li><a href="#" onClick={() => setIsOpen(false)}>Use Cases</a></li>
          <li><a href="#" onClick={() => setIsOpen(false)}>Pricing</a></li>
          <li><a href="#" onClick={() => setIsOpen(false)}>Blog</a></li>
        </ul>

        <button className="quote-btn mobile-quote">
          Request a Quote
        </button>
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="hero">
        <div className="page-container hero-inner">

          {/* LEFT CONTENT */}
          <div className="hero-text">
            <h1>
              Navigating the<br />
              digital landscape<br />
              for success
            </h1>
            <p>
              Our digital marketing agency
              helps businesses grow and succeed
              online through a range of services
              including SEO, PPC, social media marketing, and content creation.
            </p>
            <button className="hero-btn">
              Book a Consultation
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hero-image">
            <img src={mike} alt="Hero Illustration" />
          </div>

        </div>
      </section>
    </>
  );
};

export default Navbar;
