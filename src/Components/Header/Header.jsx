import React from "react";
import HeaderLocationIcon from "../../assets/icons/HeaderLocationIcon";
import HeaderDropdownIcon from "../../assets/icons/HeaderDropdownIcon";
import HeaderSolarDashboardIcon from "../../assets/icons/HeaderSolarDashboardIcon";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleSignIn = () => {
    navigate("/login");
  };

  const handleSignUp = () => {
    navigate("/register");
  };

  return (
    <>
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="header-top__wrap">
              <div className="header-location">
                <span>
                  <HeaderLocationIcon />
                </span>
                <p className="location-text">
                  Pakhtakor village, Dehkanabad, Mirzabad district, Syrdarya
                  region
                </p>
              </div>
              <div className="header-login-logout">
                <button onClick={() => handleSignIn()}>Sign In</button> /{" "}
                <button onClick={() => handleSignUp()}>Sign Up</button>
              </div>
            </div>
          </div>
        </div>
        <div className="header-center">
          <div className="container">
            <div className="header-center__wrap">
              <Link to="/" className="header-logo">
                <img className="logo-img" src="/Logo.png" alt="LOGO" />
              </Link>
              <div className="header-nav__wrap">
                <nav className="header-nav__item">
                  <Link to="/" className="nav-links home-link">
                    Home
                  </Link>
                  <a className="nav-links" href="#">
                    Our consulting
                    <span>
                      <HeaderDropdownIcon />
                    </span>
                  </a>
                  <a className="nav-links" href="#">
                    Online shop
                  </a>
                  <a className="nav-links" href="#">
                    Our Farm
                    <HeaderDropdownIcon />
                  </a>
                  <a className="nav-links" href="#">
                    Sustainability
                    <HeaderDropdownIcon />
                  </a>
                  <a className="nav-links" href="#">
                    Blogs
                  </a>
                  <a className="nav-links" href="#">
                    About Us
                  </a>
                  <Link to="/contact-us" className="nav-links" href="#">
                    Contact Us
                  </Link>
                </nav>
              </div>
              <div className="header-right">
                <select className="select">
                  <option>Eng</option>
                  <option>Uz</option>
                  <option>Ru</option>
                </select>
                <span> | </span>
                <span>
                  <HeaderSolarDashboardIcon color="#666" />
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="header-bottom">
          <div className="backimg-wrap">
            <img className="backimg" src="/backimg.jpg" alt="backimg" />
          </div>
          <div className="container">
            <div className="header-bottom__wrap">
              <span style={{ display: "flex", alignItems: "center" }}>
                <HomeIcon />
              </span>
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
              <p className="show-linkname">Contact Us</p>
            </div>
          </div>
        </div> */}
      </header>
    </>
  );
}

export default Header;
