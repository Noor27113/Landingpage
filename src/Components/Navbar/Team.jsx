import React from "react";
import "./Team.css";

import john from "../../assets/john.png";
import jane from "../../assets/jane.png";
import michael from "../../assets/michael.png";
import emili from "../../assets/emili.png";
import brian from "../../assets/brian.png";
import sarah from "../../assets/sarah.png";
import linkedin from "../../assets/linkedin.png";

const teamData = [
  {
    img: john,
    name: "John Smith",
    role: "CEO and Founder",
    desc: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy."
  },
  {
    img: jane,
    name: "Jane Doe",
    role: "Director of Operations",
    desc: "7+ years of experience in project management and team leadership. Strong organizational and communication skills."
  },
  {
    img: michael,
    name: "Michael Brown",
    role: "Senior SEO Specialist",
    desc: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization."
  },
  {
    img: emili,
    name: "Emily Johnson",
    role: "PPC Manager",
    desc: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis."
  },
  {
    img: brian,
    name: "Brian Williams",
    role: "Social Media Specialist",
    desc: "4+ years of experience in social media marketing. Proficient in content creation, analytics, and engagement."
  },
  {
    img: sarah,
    name: "Sarah Kim",
    role: "Content Creator",
    desc: "2+ years of experience in writing and editing. Skilled in creating SEO-optimized content."
  }
];

const Team = () => {
  return (
    <section className="team-section">
      <div className="team-header">
        <span className="team-badge">Team</span>
        <p className="team-subtitle">
          Meet the skilled and experienced team behind our
          successful digital marketing strategies
        </p>
      </div>

      <div className="team-grid">
        {teamData.map((member, index) => (
          <div className="team-card" key={index}>
            <div className="team-top">
              <img src={member.img} alt={member.name} className="team-img" />
              <a href="#" className="team-link">
                <img src={linkedin} alt="LinkedIn" />
              </a>
            </div>

            <h3>{member.name}</h3>
            <span className="team-role">{member.role}</span>

            <div className="team-divider"></div>

            <p className="team-desc">{member.desc}</p>
          </div>
        ))}
      </div>

      <div className="team-btn-wrap">
        <button className="team-btn">See all team</button>
      </div>
    </section>
  );
};

export default Team;
