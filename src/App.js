import './App.css';
import nyan from "./image/nyan.gif";
import eic from "./image/eic.png";
import lic from "./image/lic.png";
import sic from "./image/sic.png";
import doar from "./image/doar.png";
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Explore from './pages/explore';
import Login from './pages/login';
import Signup from './pages/signup';
import About from './pages/about'; 
import Home from './pages/home'; 

function Land() {
  const navigate = useNavigate();

  return (
    <div className="bg" style={{ backgroundImage: `url(${nyan})` }}>

        <div class="sentence">
          <span>N</span>
          <span>E</span>
          <span>X</span>
          <span>T</span>
          <span>G</span>
          <span>E</span>
          <span>N</span>
          <span>&nbsp;</span>
          <span>L</span>
          <span>A</span>
          <span>B</span>
          <span>'</span>
          <span>S</span>
        </div>


      <div className="butcont">
        <div id="but1" onClick={() => navigate("/signup")}>
          <img src={sic} alt="sic" /> Sign Up
        </div>
        <div id="but2" onClick={() => navigate("/login")}>
          <img src={lic} alt="lic" /> Log in
        </div>
        <div id="but3" onClick={() => navigate("/explore")}>
          <img src={eic} alt="eic" /> Explore
        </div>
      </div>
      <div className="botbox">
        <div id="cirbut" onClick={() => navigate("/about")}>
          <img src={doar} alt="door" />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Land />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/about" element={<About />} /> 
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;

