import React, { useState } from "react";
import "./Signup.css";
import { Link, useNavigate } from "react-router-dom";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { auth } from "./Firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = (e) => {
    e.preventDefault();

    createUserWithEmailAndPassword(auth, email, password)
      .then((authUser) => {
        if (authUser) {
          navigate("/");
        }
      })
      .catch((error) => alert(error.message));
  };

  return (
    <div className="signup">
      <Link to="/" style={{ textDecoration: "none" }}>
        <div className="signup__logo">
          <StorefrontIcon fontSize="large" className="signup__logoImage" />
          <h2 className="signup__logoTitle">Amazon Clone</h2>
        </div>
      </Link>

      <div className="signup__container">
        <h1>Create Account</h1>

        <form>
          <h5>E-mail</h5>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <h5>Password</h5>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={register} className="signup__registerButton">
            Create Your Account
          </button>
        </form>

        <p>
          By creating your account, you agree to the Amazon Clone Conditions of Use.
        </p>

        <Link to="/login">
          <button className="signup__loginRedirect">
            Already have an account? Sign In
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Signup;
