import React, { useState } from "react";
import { Link } from "react-router-dom";
import GoogleIcon from "../../assets/icons/GoogleIcon";
import FacebookIcon from "../../assets/icons/Face-BookIcon";
import EyeIcon from "../../assets/icons/EyeIcon";

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="wrapper">
      <div className="login_wrap">
        <div className="login">
          <h1>Create Account</h1>
          <div className="google">
            <div className="google_wrap">
              <GoogleIcon />
              <p>Sign up with Google</p>
            </div>
            <div className="google_wrap">
              <FacebookIcon />
              <p>Sign up with Facebook</p>
            </div>
            <div className=" hrr">
              <div className="hr"></div>
              <p>OR</p>
              <div className="hr"></div>
            </div>
          </div>

          <form autoComplete="off">
            <input
              className="email"
              type="text"
              placeholder="Email"
              autoComplete="off"
              name="loginField"
            />

            {/* Password */}
            <div className="input_password">
              <input
                className="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                autoComplete="new-password"
                name="secret"
              />
              <div
                className={`icon1 ${showPassword ? "with-slash1" : ""}`}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <EyeIcon />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="input_password">
              <input
                className="password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                autoComplete="new-password"
                name="confirmSecret"
              />
              <div
                className={`icon2 ${showConfirmPassword ? "with-slash2" : ""}`}
                onClick={() => setShowConfirmPassword((prev) => !prev)}
              >
                <EyeIcon />
              </div>
            </div>
          </form>

          <div className="check">
            <div className="check_left">
              <form className="check_form">
                <input id="chek" type="checkbox" />
                <label htmlFor="chek">Accept all terms & Conditions</label>
              </form>
            </div>
          </div>

          <button className="read-more-btn login-btn">Create Account</button>

          <div className="text">
            <p className="text_item">Already have account</p>
            <Link className="text_color" to={"/login"}>
              <p className="text_cursor"> Login</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
