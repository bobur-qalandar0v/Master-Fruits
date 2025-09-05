import React, { useState } from "react";
import { Link } from "react-router-dom";
import EyeIcon from "../../assets/icons/EyeIcon";

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="wrapper">
      <div className="login_wrap">
        <div className="login">
          <h1>Sign In</h1>
          <form autoComplete="off">
            <input
              className="email"
              type="text"
              placeholder="Email"
              autoComplete="off"
              name="loginField"
            />
            <div className="input_password">
              <input
                className="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                autoComplete="new-password"
                name="secret"
              />
              <div
                className={`icon ${showPassword ? "with-slash" : ""}`}
                onClick={togglePassword}
                style={{ cursor: "pointer" }}
              >
                <EyeIcon />
              </div>
            </div>
          </form>
          <div className="check">
            <div className="check_left">
              <form className="check_form">
                <input id="chek" type="checkbox" />
                <label htmlFor="chek">Remember me</label>
              </form>
            </div>
            <div className="forgot">
              <span>Forget Password</span>
            </div>
          </div>
          <button className="read-more-btn login-btn">Login</button>
          <div className="text">
            <p className="text_item">Don’t have account?</p>
            <Link className="text_color" to={"/register"}>
              <p className="text_cursor"> Register</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
