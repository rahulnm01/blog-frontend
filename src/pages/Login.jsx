import "../styles/login.css"
import logo from "../assets/image.webp"
import { Link, useNavigate } from "react-router-dom";

function Login() {

  return (

    <div className="login-container">

      <div className="login-card">

        <img src={logo} alt="logo" className="login-logo" />

        <h2>Sign in to proceed</h2>

        <p className="login-sub">
          Welcome back! Please enter your details to continue.
        </p>

        {/* <button className="google-btn">
          <img 
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            width="20"
          />
          Sign in with Google
        </button> */}

        {/* <div className="divider">
          <span>or continue with</span>
        </div> */}

        <input
          type="text"
          placeholder="Email address / Username"
          className="input-field"
        />

        <input
          type="password"
          placeholder="Password"
          className="input-field"
        />

        <div className="login-options">
          <label>
            <input type="checkbox"/> Remember me
          </label>

          <a href="#">Forgot your password?</a>
        </div>

        <button className="signin-btn">
          Sign in
        </button>

        <p className="signup-text">
          Don't have an account? <Link to="/register"><span>Create one now</span> </Link> 
        </p>

      </div>

    </div>

  )
}

export default Login