import "../styles/register.css"
import logo from "../assets/image.webp"
import { Link } from "react-router-dom"

function Register(){

return(

<div className="register-page">

    {/* GRID BACKGROUND */}
    <div className="grid-bg"></div>

    <div className="register-container">

        <img src={logo} alt="logo" className="register-logo"/>

        <h1>Create your account</h1>

        <p className="subtitle">
            Join us today! Fill in your details to get started.
        </p>

        <div className="register-card">

            <form>

                <label>Name</label>
                <input
                    type="text"
                    placeholder="Enter your name"
                />

                <label>Email address</label>
                <input
                    type="email"
                    placeholder="Enter your email address"
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter a new password"
                />

                <button className="register-btn">
                    Submit details
                </button>

            </form>

            <p className="terms">
                By signing up you agree to the <span>Terms of Service</span>
            </p>

            <p className="login-link">
                Already have an account? <Link to="/login">Sign in here</Link>
            </p>

        </div>

    </div>

</div>

)

}

export default Register