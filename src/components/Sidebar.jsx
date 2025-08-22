import React, { useState } from "react";
import hp from "../image/hp.png";
import hn from "../image/hn.png";
import hs from "../image/hs.png";
import hm from "../image/hm.png";
import hpr from "../image/hpr.png";
import hsu from "../image/hsu.png";
import hst from "../image/hst.png";
import "./Sidebar.css"; 

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={`sidebar ${isExpanded ? "expanded" : ""}`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}>
      <div className="menu-item">
        <img src={hp} alt="Profile" />
        {isExpanded && <span>Profile</span>}
      </div>
      <div className="menu-item">
        <img src={hn} alt="New" />
        {isExpanded && <span>New</span>}
      </div>
      <div className="menu-item">
        <img src={hs} alt="Search" />
        {isExpanded && <span>Search</span>}
      </div>
      <div className="menu-item">
        <img src={hm} alt="More" />
        {isExpanded && <span>More</span>}
      </div>
      <div className="menu-item">
        <img src={hpr} alt="Products" />
        {isExpanded && <span>Products</span>}
      </div>
      <div className="menu-item">
        <img src={hsu} alt="Subscription" />
        {isExpanded && <span>Subscription</span>}
      </div>
      <div className="menu-item" id="last-item">
        <img src={hst} alt="Settings" />
        {isExpanded && <span>Setting</span>}
      </div>
    </div>
  );
};

export default Sidebar;
