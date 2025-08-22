import "./login.css";
import x from "../image/x.png";
import eml from "../image/eml.png";
import gol from "../image/gol.png";
import apl from "../image/apl.png";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate(); 

  return (
  
   <div className="login-back">

   <div className="login-cent">
     <div className="login-container">
      <div id="l1">
        <h1>Log into your account</h1>
      </div>

      <div id="l2" onClick={() => navigate("/home")}>
        <img src={x} alt="x" /> Login with X
      </div>

      <div id="l3" onClick={() => navigate("/home")}>
        <img src={eml} alt="eml" /> Login with Email
      </div>

      <div id="l4" onClick={() => navigate("/home")}>
        <img src={gol} alt="gol" /> Login with Google
      </div>

      <div id="l5" onClick={() => navigate("/home")}>
        <img src={apl} alt="apl" /> Login with Apple
      </div>

      <div id="l6">
        <p>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}>Sign Up
          </span>
        </p>
      </div>
    </div>
   </div>

   </div>

  );
}

export default Login;

