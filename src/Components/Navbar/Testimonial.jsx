import React, { useState, useEffect, useRef } from "react";
import "./Testimonial.css";

const testimonials = [
  {
    name: "John Smith",
    title: "Marketing Director",
    lines: [
      "This team completely transformed our",
      "digital presence and helped us reach",
      "a wider audience with measurable",
      "results and consistent growth.",
      "Highly recommended!"
    ]
  },
  {
    name: "Emily Johnson",
    title: "CEO, StartupHub",
    lines: [
      "Their strategic insights and creative",
      "approach boosted our brand visibility",
      "and customer engagement across",
      "multiple digital platforms.",
      "Amazing collaboration!"
    ]
  },
  {
    name: "Michael Brown",
    title: "Business Owner",
    lines: [
      "Professional, responsive and highly",
      "skilled team. They delivered beyond",
      "our expectations with outstanding",
      "design and marketing expertise.",
      "Great experience!"
    ]
  },
  {
    name: "Sophia Davis",
    title: "Founder, BrightTech",
    lines: [
      "Their digital marketing strategies",
      "helped us generate quality leads",
      "and significantly improve conversion",
      "rates across our campaigns.",
      "Excellent results!"
    ]
  },
  {
    name: "Daniel Wilson",
    title: "Entrepreneur",
    lines: [
      "From concept to execution, they",
      "handled everything seamlessly and",
      "helped our business grow faster",
      "than we imagined possible.",
      "Truly impressive!"
    ]
  }
];

const Testimonial = () => {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const startX = useRef(0);

  const getCardsPerView = () => {
    if (window.innerWidth <= 576) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
  };

  const [cardsPerView, setCardsPerView] = useState(getCardsPerView());

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(getCardsPerView());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = testimonials.length - cardsPerView;

  const nextSlide = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  /* Auto Slide */
  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [index, cardsPerView]);

  /* Swipe Support */
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
  };

  return (
    <section className="testimonial-section">
      <h2 className="testimonial-heading">What Our Clients Say</h2>

      <div
        className="testimonial-carousel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="testimonial-track"
          ref={trackRef}
          style={{
            transform: `translateX(-${index * (100 / cardsPerView)}%)`
          }}
        >
          {testimonials.map((item, i) => (
            <div className="testimonial-card" key={i}>
              <div>
                {item.lines.map((line, idx) => (
                  <p className="testimonial-line" key={idx}>
                    {line}
                  </p>
                ))}
              </div>

              <div>
                <div className="testimonial-name">{item.name}</div>
                <div className="testimonial-title">{item.title}</div>

                <div className="stars">
                  {[...Array(5)].map((_, s) => (
                    <span key={s} className="star active">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonial;