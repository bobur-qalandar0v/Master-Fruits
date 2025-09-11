import React, { useContext, useState } from "react";
import HeaderLocationIcon from "../../assets/icons/HeaderLocationIcon";
import HeaderDropdownIcon from "../../assets/icons/HeaderDropdownIcon";
import HeaderSolarDashboardIcon from "../../assets/icons/HeaderSolarDashboardIcon";
import { Link, useNavigate } from "react-router-dom";
import FavoriteIcon from "../../assets/icons/FavoriteIcon";
import BasketCartHeaderIcon from "../../assets/icons/BasketCartHeaderIcon";
import ProfileIcon from "../../assets/icons/ProfileIcon";
import Xicon from "../../assets/icons/Xicon";
import Removeicon from "../../assets/icons/RemoveIcon";
import { ModalContext } from "../../constants/ModalContext";

function Header() {
  const navigate = useNavigate();

  const { isDrawer, setIsDrawer } = useContext(ModalContext);

  const [activeDropdown, setActiveDropdown] = useState(null);

  const openDrawer = () => {
    setIsDrawer(true);
  };

  const closeDrawer = () => {
    setIsDrawer(false);
  };

  const handleSignIn = () => {
    navigate("/login");
  };

  const handleSignUp = () => {
    navigate("/register");
  };

  const handleToCart = () => {
    setIsDrawer(false);
    navigate("/shopping-cart");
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
              {/* <div className="header-login-logout">
                <button onClick={() => handleSignIn()}>Sign In</button> /{" "}
                <button onClick={() => handleSignUp()}>Sign Up</button>
              </div> */}
              <select className="select">
                <option>Eng</option>
                <option>Uz</option>
                <option>Ru</option>
              </select>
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
                      {/* Our consulting */}
                      Services
                      <span>
                        <HeaderDropdownIcon />
                      </span>
                    </Link>
                    <div
                      className={`our-consulting-dropdown ${
                        activeDropdown === "consulting" ? "show" : ""
                      }`}
                    >
                      <Link
                        to="/consulting/feasibility-assessments"
                        className="dropdown-links"
                      >
                        Feasibility Assessments
                      </Link>
                      <Link
                        to="/consulting/farm-facility-design"
                        className="dropdown-links"
                      >
                        Farm & Facility Design
                      </Link>
                      <Link
                        to="/consulting/investment-due-diligence"
                        className="dropdown-links"
                      >
                        Investment Due Diligence
                      </Link>
                      <Link
                        to="/consulting/market-industry-research"
                        className="dropdown-links"
                      >
                        Market & Industry Research
                      </Link>
                      <Link
                        to="/consulting/local-food-system-planning"
                        className="dropdown-links"
                      >
                        Local Food System planning
                      </Link>
                      <Link
                        to="/consulting/agroturizm"
                        className="dropdown-links"
                      >
                        Agritourism
                      </Link>
                      <Link
                        to="/consulting/environmental-safeguarding-strategies"
                        className="dropdown-links"
                      >
                        Environmental Safeguarding Strategies
                      </Link>
                      <Link
                        to="/consulting/educational-programs-workshops"
                        className="dropdown-links"
                      >
                        Educational Programs & Workshops
                      </Link>
                      <p className="line"></p>
                      <Link to="/portfolio" className="dropdown-links">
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
                      <Link
                        to="/sustainability/our-code"
                        className="dropdown-links"
                      >
                        Our Code of Conduct
                      </Link>
                    </div>
                  </div>
                  <Link to="/blog" className="nav-links">
                    Blogs
                  </Link>
                  <Link to="/contact-us" className="nav-links">
                    Contact Us
                  </Link>
                </nav>
              </div>
              <div className="header-right">
                <Link to="#" className="favorite-link">
                  <FavoriteIcon />
                  <span className="favorite-count">3</span>
                </Link>
                <span> | </span>
                <button className="basketcart-btn-header" onClick={openDrawer}>
                  <BasketCartHeaderIcon />
                  <span className="basketcart-count">2</span>
                </button>
                <span> | </span>
                <Link to="#" className="profile-header">
                  <ProfileIcon />
                </Link>
                {/* <select className="select">
                  <option>Eng</option>
                  <option>Uz</option>
                  <option>Ru</option>
                </select> */}
                {/* <span> | </span> */}
                {/* <span>
                  <HeaderSolarDashboardIcon color="#666" />
                </span> */}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className={`drawer-overlay ${isDrawer ? "show" : ""}`}>
        <div
          className={`drawer ${isDrawer ? "open" : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="drawer-header">
              <h2 className="drawer-title">Shopping Card (2)</h2>
              <button className="close-drawer" onClick={closeDrawer}>
                <Removeicon width="30px" height="30px" />
              </button>
            </div>
            <div className="drawer-main">
              <div className="product-list-drawer">
                <div className="img-name-wrap">
                  <img className="drawer-img" src="/Limanade.png" alt="img" />
                  <div className="product-name-wrapper">
                    <p className="product__name">Raspberry</p>
                    <p className="kg-count-price">
                      <span>1 kg</span>x
                      <span className="product-uzs">UZS 12 000</span>
                    </p>
                  </div>
                </div>
                <button className="remove-product">
                  <Removeicon width="20px" height="22px" />
                </button>
              </div>
              <p className="line"></p>
              <div className="product-list-drawer">
                <div className="img-name-wrap">
                  <img className="drawer-img" src="/grape.png" alt="img" />
                  <div className="product-name-wrapper">
                    <p className="product__name">Grape</p>
                    <p className="kg-count-price">
                      <span>1 kg</span>x
                      <span className="product-uzs">UZS 12 000</span>
                    </p>
                  </div>
                </div>
                <button className="remove-product">
                  <Removeicon width="20px" height="22px" />
                </button>
              </div>
            </div>
          </div>
          <div className="drawer-footer">
            <div className="footer-uzs-wrap">
              <p className="footer-product-count">2 Product</p>
              <p className="footer-price">UZS 24 000</p>
            </div>
            <button className="footer-checkout-btn">Checkout</button>
            <button className="tocart-btn" onClick={handleToCart}>
              Go To Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
