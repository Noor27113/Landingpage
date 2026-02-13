import React, { useState } from "react";
import "./Working.css";

const data = [
  {
    id: "01",
    title: "Consultation",
    content:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
  },
  {
    id: "02",
    title: "Research and Strategy Development",
    content:
      "We conduct thorough research to understand your market, competitors, and audience. Based on insights, we develop a strategic plan to achieve your business objectives efficiently."
  },
  {
    id: "03",
    title: "Implementation",
    content:
      "Our team executes the strategy with precision, deploying campaigns, designing content, and ensuring that all processes align with your business goals."
  },
  {
    id: "04",
    title: "Monitoring and Optimization",
    content:
      "We continuously monitor performance metrics and optimize campaigns to maximize results and ensure you get the best return on investment."
  },
  {
    id: "05",
    title: "Reporting and Communication",
    content:
      "Regular reports and updates keep you informed about progress. We ensure transparent communication and collaborate on necessary adjustments."
  },
  {
    id: "06",
    title: "Continual Improvement",
    content:
      "We analyze outcomes, learn from successes and challenges, and refine strategies to continually improve your business growth over time."
  }
];

const Working = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="accordion-container">
      <h2 className="accordion-heading">Our Working Process</h2>
      <p className="accordion-subtitle">Step-by-Step Guide to Achieving Your Business Goals</p>
      {data.map((item, index) => (
        <div
          key={item.id}
          className={`accordion-card ${activeIndex === index ? "active" : ""}`}
        >
          <div className="accordion-header" onClick={() => toggleAccordion(index)}>
            <div className="accordion-number">{item.id}</div>
            <div className="accordion-title">{item.title}</div>
            <div className="accordion-icon">{activeIndex === index ? "−" : "+"}</div>
          </div>
          <div className="accordion-content">
            {item.content.split(". ").map((line, i) => (
              <p key={i}>{line.trim()}.</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Working;