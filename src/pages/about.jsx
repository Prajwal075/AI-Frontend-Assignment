// src/pages/about.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "../about.css";
import sic from "../image/eic.png";   
import lic from "../image/lic.png";   
import eic from "../image/sic.png";   

function About() {
  const navigate = useNavigate();

  return (
    <div className="about-container">
      <div className="Btu">
        <div id="butt1" onClick={() => navigate("/explore")}>
          <img src={lic} alt="Explore Icon" /> Explore
        </div>
        <div id="butt2" onClick={() => navigate("/login")}>
          <img src={eic} alt="Login Icon" /> Log in
        </div>
        <div id="butt3" onClick={() => navigate("/signup")}>
          <img src={sic} alt="Sign Up Icon" /> Sign Up
        </div>
      </div>
 <div class="content">
    <h1>
      <img src="https://img.icons8.com/ios-filled/50/000000/info.png" alt="info" />
      About
    </h1>
    <p>
      NextGen Labs is an independent research collective dedicated to pushing the boundaries of imagination, technology, and human creativity
    </p>

    <div class="section">
      <h2>Executives</h2>
      <p><strong>Prajwal</strong><br/>
       Previously: Founder of NeoVision, Research Scientist at SpaceTech Institute</p>
    </div>

    <div class="section">
      <h2>Advisors</h2>
      <p><strong>Dr. Emily Richards</strong><br/>
      Lead Engineer at Quantum Systems, Coauthor of Neural-X Framework</p>

      <p><strong>Michael Tanaka</strong><br/>
      Former CEO CodeHub, Board Member of OpenSource Global</p>

      <p><strong>Sophia Vega</strong><br/>
      Founder of MetaWorld, Chief Architect at CyberNetworks</p>

      <p><strong>Dr. Aaron Blake</strong><br/>
      Founder of MediaForge, pioneer of real-time content rendering</p>
    </div>

    <div class="section">
      <h2>Research and Engineering</h2>
      <p>
        Jordan · Mia · Ethan · Zoe · Kai · Oliver · Ava · Lucas · Leo · Aria
      </p>
    </div>
  </div>











    </div>
  );
}

export default About;
