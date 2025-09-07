import React, { useState } from "react";
import { Link } from "react-router-dom";
import EyeIcon from "../../assets/icons/EyeIcon";
import GoogleIcon from "../../assets/icons/GoogleIcon";
import FacebookIcon from "../../assets/icons/Face-BookIcon";
import HomeIcon from "../../assets/icons/HomeIcon";

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <p style={{ display: "flex", alignItems: "center" }}>
                  <HomeIcon />
                </p>
                <p
                  style={{
                    fontSize: "20px",
                    color: "#666666",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {"> "}
                </p>
                <p className="show-linkname">Login</p>
              </div>
            </div>
          </div>
        </div>
      </div>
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
                <Link to="/forgot-password">Forget Password</Link>
              </div>
            </div>
            <button className="read-more-btn login-btn">Login</button>
            <div className="google" style={{ marginTop: "30px" }}>
              <div className="google_wrap">
                <GoogleIcon />
                <p>Sign up with Google</p>
              </div>
              <div className="google_wrap">
                <FacebookIcon />
                <p>Sign up with Facebook</p>
              </div>
              <div className=" hrr" style={{ marginTop: "10px" }}>
                <div className="hr"></div>
                <p>OR</p>
                <div className="hr"></div>
              </div>
            </div>
            <div className="already-text">
              <p className="already-text_item">Don’t have account?</p>
              <Link className="already-text_color" to={"/register"}>
                <p className="already-text_cursor"> Register</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignIn;
