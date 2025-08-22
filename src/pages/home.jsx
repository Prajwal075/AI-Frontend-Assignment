import React from "react";
import Sidebar from "../components/Sidebar";
import home from "../image/home.jpg";
import cs from "../image/cs.png";
import ca from "../image/ca.png";
import cc from "../image/cc.png";
import cd from "../image/cd.png";
import cav from "../image/cav.png";
import cm from "../image/cm.png";
import cse from "../image/cse.png";
import "./home.css";

const HomePage = () => {
  return (
    <div className="home-container" style={{ backgroundImage: `url(${home})` }}>
      <Sidebar /> 
      <div class="text-container">
        <div class="line">Meet NextGen Lab’s</div>
        <div class="line">your personal AI assistant</div>
      </div>

     <div class="chat-box">
       <input type="text" placeholder="Ask anything or @mention a Space" />
       <div className="icon-row">
        <div class="chat-icons">
          <img src={cs} alt="AI" />
          <img src={ca} alt="Graph" />
          <img src={cc} alt="Search" />
        </div>
        <div class="right-icons">
          <img src={cd} alt="Clip" />
          <img src={cav} alt="AI Mode" />
          <img src={cm} alt="Mic" />
           <div class="send-icon">
            <img src={cse} alt="Send" />
          </div>
        </div>
        </div>
     </div>
   </div>
  );
};

export default HomePage;
