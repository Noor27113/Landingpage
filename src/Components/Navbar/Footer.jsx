import React from "react";
import "./Footer.css";
import linkedin1 from "../../assets/linkedin1.png";
import face1 from "../../assets/face1.png";
import twitter from "../../assets/twitter.png";
import logo1 from "../../assets/logo1.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          {/* Logo + brand name left */}
          <div className="footer-brand">
            <img src={logo1} alt="Positivus Logo" className="footer-logo" />
            <h1>Positivus</h1>
          </div>

          {/* Nav links center */}
          <nav className="footer-nav">
            <a href="#about">About us</a>
            <a href="#services">Services</a>
            <a href="#usecases">Use Cases</a>
            <a href="#pricing">Pricing</a>
            <a href="#blog">Blog</a>
          </nav>

          {/* Social links right */}
          <div className="footer-social">
            <a href="https://linkedin.com">
              <img src={linkedin1} alt="LinkedIn" />
            </a>
            <a href="https://facebook.com">
              <img src={face1} alt="Facebook" />
            </a>
            <a href="https://twitter.com">
              <img src={twitter} alt="Twitter" />
            </a>
          </div>
        </div>

        {/* Contact + Newsletter */}
        <div className="footer-middle">
          <div className="footer-contact">
            <h4 className="contact-title1">Contact us:</h4>
            <p className="contact-item">Email: info@positivus.com</p>
            <p className="contact-item">Phone: 555-567-8901</p>
            <p className="contact-item">
              Address: 1234 Main St <br />
              Moonstone City, Stardust State 12345
            </p>
          </div>

          <div className="footer-newsletter">
            <form>
              <input type="email" placeholder="Email" required />
              <button type="submit">Subscribe to news</button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <hr className="footer-divider" />
          <div className="footer-legal">
            <p>© 2026 Positivus. All Rights Reserved.</p>
            <a href="#privacy">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;