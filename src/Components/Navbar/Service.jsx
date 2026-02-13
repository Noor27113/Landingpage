import React from "react";
import "./Service.css";

import seo from "../../assets/seo.png";
import pay from "../../assets/pay.png";
import social from "../../assets/social.png";
import email from "../../assets/email.png";
import content from "../../assets/content.png";
import analytics from "../../assets/analytics.png";
import star1 from "../../assets/star1.png";
import go from "../../assets/go.png";

const services = [
  seo,
  pay,
  social,
  email,
  content,
  analytics,
];


const Service = () => {
  return (
    <>
      {/* SERVICES */}
      <section className="services">
        <div className="services-header">
          <h2 className="services-title">Services</h2>
          <p className="services-subtitle">
            Help businesses grow online. Our services include:
          </p>
        </div>
<div className="services-grid">
  {services.map((image, index) => (
    <img
      key={index}
      src={image}
      alt={`service-card-${index + 1}`}
      className="service-card-img"
    />
  ))}
</div>

      </section>
      

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-left">
            <h2 className="cta-title">Let’s make things happen</h2>

            <p className="cta-text">
              Contact us today to learn more about how our digital
              marketing services can help your business grow and
              succeed online.
            </p>

            <button className="cta-btn">Get your free proposal</button>
          </div>

          <div className="cta-right">
            <img src={star1} alt="illustration" className="cta-image" />
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="case-studies">
        <div className="case-header">
          <h2 className="case-title">Case Studies</h2>
          <p className="case-desc">
            Explore Real-Life Examples of Our Proven Digital Marketing
            Success through Our Case Studies
          </p>
        </div>

        <div className="case-card-wrapper">
          <div className="case-card">
            <p>
              For a local restaurant, we implemented a targeted PPC
              campaign that resulted in a 50% increase in website
              traffic and a 25% increase in sales.
            </p>
            <a href="#">
              Learn more <img src={go} alt="arrow" />
            </a>
          </div>

          <div className="case-card">
            <p>
              For a B2B software company, we developed an SEO strategy
              that resulted in a first page ranking and a 200% increase
              in organic traffic.
            </p>
            <a href="#">
              Learn more <img src={go} alt="arrow" />
            </a>
          </div>

          <div className="case-card">
            <p>
              For a national retail chain, we created a social media
              campaign that increased followers by 25% and boosted
              online sales by 20%.
            </p>
            <a href="#">
              Learn more <img src={go} alt="arrow" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Service;
