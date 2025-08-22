import "./signup.css";
import x from "../image/x.png";
import eml from "../image/eml.png";
import gol from "../image/gol.png";
import apl from "../image/apl.png";
import { useNavigate } from "react-router-dom";

function Login() { 
 const navigate = useNavigate();
 
  return (
   <div className="sing-back"> 
    <div className="sing-container">
      <div id="s1">
        <h1>Create your account</h1>
      </div>

      <div id="s2"onClick={() => navigate("/home")}>
        <img src={x} alt="x" /> Sign Up with X
      </div>

      <div id="s3"onClick={() => navigate("/home")}>
        <img src={eml} alt="eml" /> Sign Up with Email
      </div>

      <div id="s4"onClick={() => navigate("/home")}>
        <img src={gol} alt="gol" /> Sign Up with Google
      </div>

      <div id="s5"onClick={() => navigate("/home")}>
        <img src={apl} alt="apl" /> Sign Up with Apple
      </div>

       <div id="s6">
        <p>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/login")}>Log in 
          </span>
        </p>
      </div>
    </div>
  </div>
  );
}

export default Login;
