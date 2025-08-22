import "./explore.css";
import React, { useState } from "react";
import img1 from "../image/img1.jpg";
import img2 from "../image/img2.jpg";
import img3 from "../image/img3.jpg";
import img4 from "../image/img4.jpg";
import img5 from "../image/img5.jpg";
import img6 from "../image/img6.jpg";
import img7 from "../image/img7.jpg";
import img8 from "../image/img8.jpg";
import img9 from "../image/img9.jpg";
import img10 from "../image/img10.jpg";
import img11 from "../image/img11.jpg";
import img12 from "../image/img12.jpg";
import img13 from "../image/img13.jpg";
import img14 from "../image/img14.jpg";
import img15 from "../image/img15.jpg";
import img16 from "../image/img16.jpg";
import img17 from "../image/img17.jpg";
import img18 from "../image/img18.jpg";
import img19 from "../image/img19.jpg";
import img20 from "../image/img20.jpg";
import ee from "../image/ee.png";
import ec from "../image/ec.png";
import eo from "../image/eo.png";
import ep from "../image/ep.png";
import eed from "../image/eed.png";
import es from "../image/es.png";

const images = [img1, img2, img3, img4, img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20]

const HomePage = () => {
    const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div className="page-container">
    
      <div
            className={`sidebar ${isExpanded ? "expanded" : ""}`}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}>
            <div className="menu-item">
              <img src={ee} alt="Explore" />
              {isExpanded && <span>Explore</span>}
            </div>
            <div className="menu-item">
              <img src={ec} alt="Create" />
              {isExpanded && <span>Create</span>}
            </div>
            <div className="menu-item">
              <img src={eo} alt="Organize" />
              {isExpanded && <span>Organize</span>}
            </div>
            <div className="menu-item">
              <img src={ep} alt="Personalize" />
              {isExpanded && <span>Personalize</span>}
            </div>
            <div className="menu-item">
              <img src={eed} alt="Edit" />
              {isExpanded && <span>Edit</span>}
            </div>
            <div className="menu-item">
              <img src={es} alt="Surveys" />
              {isExpanded && <span>Surveys</span>}
            </div>
          </div>

      <div className="main-content">
        <div className="top-bar">
          <input type="text" placeholder="Log in to start creating" />
        </div>

        <div className="image-grid">
          {images.map((src, index) => (
            <div className="image-item" key={index}>
              <img src={src} alt={`img-${index}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
