import React from "react";
import "./Contact.css";
import star2 from "../../assets/star2.png";

const Contact = () => {
  return (
    <section className="contact-container">
      <div className="contact-wrapper">
        {/* Left Side */}
        <div className="contact-left">
          <h2 className="contact-title">Contact Us</h2>
          <p className="contact-paragraph">
            Connect with Us: <br />
            Let's Discuss Your Digital Marketing Needs
          </p>

          <div className="contact-options">
            <label className="option">
              <input type="checkbox" defaultChecked /> <span>Say Hi</span>
            </label>
            <label className="option">
              <input type="checkbox" /> <span>Get a Quote</span>
            </label>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <textarea placeholder="Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Right Side */}
        <div className="contact-right">
          <img src={star2} alt="Contact Illustration" />
        </div>
      </div>
    </section>
  );
};

export default Contact;