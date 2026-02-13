import React from "react";
import "./Brand.css";
import amazon from "../../assets/amazon.png";
import drillible from "../../assets/drillible.png";
import hubspot from "../../assets/hubspot.png";
import notion from "../../assets/notion.png";
import netflix from "../../assets/netflix.png";
import zoom from "../../assets/zoom.png";

const Brand = () => {
  return (
    <div className="logos-inline">
      <div className="logo-item"><img src={amazon} alt="Amazon" /></div>
      <div className="logo-item"><img src={drillible} alt="Dribbble" /></div>
      <div className="logo-item"><img src={hubspot} alt="HubSpot" /></div>
      <div className="logo-item"><img src={notion} alt="Notion" /></div>
      <div className="logo-item"><img src={netflix} alt="Netflix" /></div>
      <div className="logo-item"><img src={zoom} alt="Zoom" /></div>
    </div>
  );
};

export default Brand;
