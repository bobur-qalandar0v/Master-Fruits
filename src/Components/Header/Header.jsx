import React, { useState } from "react";
import HeaderLocationIcon from "../../assets/icons/HeaderLocationIcon";
import HeaderDropdownIcon from "../../assets/icons/HeaderDropdownIcon";
import HeaderSolarDashboardIcon from "../../assets/icons/HeaderSolarDashboardIcon";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const [activeDropdown, setActiveDropdown] = useState(null);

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
                  <Link to="/" className="nav-links">
                    Home
                  </Link>
                  <div
                    className="dropdown-wrapper"
                    onMouseEnter={() => setActiveDropdown("consulting")}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      to="/consulting"
                      className="nav-links"
                      onClick={() => setActiveDropdown(null)}
                    >
                      Our consulting
                      <span>
                        <HeaderDropdownIcon />
                      </span>
                    </Link>
                    <div
                      className={`our-consulting-dropdown ${
                        activeDropdown === "consulting" ? "show" : ""
                      }`}
                    >
                      <Link to="/consulting" className="dropdown-links">
                        Feasibility Assessments
                      </Link>
                      <Link to="/consulting" className="dropdown-links">
                        Farm & Facility Design
                      </Link>
                      <Link to="/consulting" className="dropdown-links">
                        Investment Due Diligence
                      </Link>
                      <Link to="/consulting" className="dropdown-links">
                        Market & Industry Research
                      </Link>
                      <Link to="/consulting" className="dropdown-links">
                        Local Food System planning
                      </Link>
                      <Link to="/consulting" className="dropdown-links">
                        Agritourism
                      </Link>
                      <Link to="/consulting" className="dropdown-links">
                        Environmental Safeguarding Strategies
                      </Link>
                      <Link to="/consulting" className="dropdown-links">
                        Educational Programs & Workshops
                      </Link>
                      <p className="line"></p>
                      <Link to="/online-shop" className="dropdown-links">
                        Portfolio
                      </Link>
                      <Link to="/library" className="dropdown-links">
                        Library
                      </Link>
                    </div>
                  </div>
                  <Link to="/online-shop" className="nav-links">
                    Online shop
                  </Link>
                  <div
                    className="dropdown-wrapper"
                    onMouseEnter={() => setActiveDropdown("our-farm")}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link to="/our-farm" className="nav-links">
                      Our Farm
                      <HeaderDropdownIcon />
                    </Link>
                    <div
                      className={`our-farm-dropdown ${
                        activeDropdown === "our-farm" ? "show" : ""
                      }`}
                    >
                      <Link to="/agritourism" className="dropdown-links">
                        Agritourism
                      </Link>
                      <Link to="/our-story" className="dropdown-links">
                        Our Story
                      </Link>
                    </div>
                  </div>
                  <div
                    className="dropdown-wrapper"
                    onMouseEnter={() => setActiveDropdown("sustainability")}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link to="/sustainability" className="nav-links">
                      Sustainability
                      <HeaderDropdownIcon />
                    </Link>
                    <div
                      className={`sustainability-dropdown ${
                        activeDropdown === "sustainability" ? "show" : ""
                      }`}
                    >
                      <Link
                        to="/sustainability/water-usage"
                        className="dropdown-links"
                      >
                        Water Usage
                      </Link>
                      <Link
                        to="/sustainability/solar-energy"
                        className="dropdown-links"
                      >
                        Solar Energy
                      </Link>
                      <Link
                        to="/sustainability/technology"
                        className="dropdown-links"
                      >
                        Precision Technology
                      </Link>
                      <Link
                        to="/sustainability/climate"
                        className="dropdown-links"
                      >
                        Climate Change
                      </Link>
                      <Link
                        to="/sustainability/accountability"
                        className="dropdown-links"
                      >
                        Accountability
                      </Link>
                      <Link
                        to="/sustainability/soil-health"
                        className="dropdown-links"
                      >
                        Soil Health
                      </Link>
                      <Link to="/sustainability" className="dropdown-links">
                        Our Code of Conduct
                      </Link>
                    </div>
                  </div>
                  <Link to="/blog" className="nav-links">
                    Blogs
                  </Link>
                  <Link to="#" className="nav-links">
                    About Us
                  </Link>
                  <Link to="/contact-us" className="nav-links">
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
      </header>
    </>
  );
}

export default Header;
