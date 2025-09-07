import React, { useState } from "react";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";
import OurFarm3Icon from "../../assets/icons/OurFarm3Icon";
import NaushnikIcon from "../../assets/icons/NaushnikIcon";
import BasketIcon from "../../assets/icons/BasketIcon";
import BoxIcon from "../../assets/icons/BoxIcon";
import BasketCartIcon from "../../assets/icons/BasketCartIcon";
import { ourproducts } from "../../constants/data";
import EyeIcon from "../../assets/icons/EyeIcon";
import LatestNewsSection from "./LatestNewsSection";
import { Link, useNavigate } from "react-router-dom";
import CostumerSaysSection from "../Agritourism/CostumerSaysSection";
import HomeIcon from "../../assets/icons/HomeIcon";
import ShopModal from "./ShopModal";

function OnlineShop() {
  const navigate = useNavigate();

  const [openShopModal, setOpenShopModal] = useState(false);

  let localNav = localStorage.getItem("selected")
    ? localStorage.getItem("selected")
    : "all";

  const [activeNav, setActiveNav] = useState(localNav);

  const filteredFruits =
    activeNav === "all"
      ? ourproducts
      : ourproducts.filter((fruit) => fruit.type === activeNav);

  const handleDescription = () => {
    navigate("/online-shop/description");
  };

  const handleClickNav1 = () => {
    localStorage.setItem("selected", "all");
    setActiveNav("all");
  };

  const handleClickNav2 = () => {
    localStorage.setItem("selected", "Fresh products");
    setActiveNav("Fresh products");
  };

  const handleClickNav3 = () => {
    localStorage.setItem("selected", "Processed products");
    setActiveNav("Processed products");
  };

  const handleClickNav4 = () => {
    localStorage.setItem("selected", "Plant protection");
    setActiveNav("Plant protection");
  };

  const handleClickNav5 = () => {
    localStorage.setItem("selected", "Plant nutrition");
    setActiveNav("Plant nutrition");
  };

  const handleClickNav6 = () => {
    localStorage.setItem("selected", "Other");
    setActiveNav("Other");
  };

  const handleUs = () => {
    navigate("/contact-us");
  };

  return (
    <div className="online-shop">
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
                <p className="show-linkname">Online Shop</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="online-shop-header">
          <div className="shop-header-top">
            <div className="shop-header-left">
              <img className="left-img" src="/OtherFruits.jpg" alt="img" />
            </div>
            <div className="shop-header-right">
              <h1 className="shop-right-title">
                Farm-fresh and processed fruits & berries
              </h1>
              <p className="shop-right-subtitle">
                Explore our full product range and place your order through our
                online store
              </p>
              <button onClick={handleUs} className="shopnow-btn">
                Shop Now
                <p className="shopnow-icon">
                  <FooterArrowIcon color="white" />
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="our-products">
        <div className="container">
          <div className="shop-header-bottom">
            <div className="bottom-cards">
              <div className="bottom-icon">
                <OurFarm3Icon />
              </div>
              <h2 className="bottom-title">
                Naturally
                <br /> Grown with Care
              </h2>
              <p className="bottom-subtitle">
                We prioritize the environment and biodiversity by using minimal
                pesticides only when absolutely necessary
              </p>
            </div>
            <div
              className="bottom-cards"
              style={{
                borderLeft: "1px solid #DAE5DA",
                borderRight: "1px solid #DAE5DA",
              }}
            >
              <div className="bottom-icon">
                <NaushnikIcon />
              </div>
              <h2 className="bottom-title">
                Powered
                <br /> by the Sun
              </h2>
              <p className="bottom-subtitle">
                Every fruit and berry is cultivated using 100% solar energy,
                making your choice greener
              </p>
            </div>
            <div className="bottom-cards">
              <div className="bottom-icon">
                <BasketIcon />
              </div>
              <h2 className="bottom-title">
                Guaranteed
                <br /> Freshness & Quality
              </h2>
              <p className="bottom-subtitle">
                Farm-fresh, we promise top-tier freshness and total customer
                satisfaction
              </p>
            </div>
            <div
              className="bottom-cards"
              style={{ borderLeft: "1px solid #DAE5DA" }}
            >
              <div className="bottom-icon">
                <BoxIcon />
              </div>
              <h2 className="bottom-title">
                Safe & Hygienic
                <br /> Handling
              </h2>
              <p className="bottom-subtitle">
                Our produce is carefully hand-picked and packaged under strict
                hygiene standards
              </p>
            </div>
          </div>
          <div className="our-products-section">
            <div className="our-products-header">
              <h1 className="our-products-title">Our Products</h1>
              <div className="navigations">
                <div
                  className={`bottom-line ${
                    activeNav === "all" ? "active" : ""
                  }`}
                >
                  <button className="nav-buttons" onClick={handleClickNav1}>
                    All
                  </button>
                </div>
                <p className="line"></p>
                <div
                  className={`bottom-line ${
                    activeNav === "Fresh products" ? "active" : ""
                  }`}
                >
                  <button className="nav-buttons" onClick={handleClickNav2}>
                    Fresh products
                  </button>
                </div>
                <p className="line"></p>
                <div
                  className={`bottom-line ${
                    activeNav === "Processed products" ? "active" : ""
                  }`}
                >
                  <button className="nav-buttons" onClick={handleClickNav3}>
                    Processed products
                  </button>
                </div>
                <p className="line"></p>
                <div
                  className={`bottom-line ${
                    activeNav === "Plant protection" ? "active" : ""
                  }`}
                >
                  <button className="nav-buttons" onClick={handleClickNav4}>
                    Plant protection
                  </button>
                </div>
                <p className="line"></p>
                <div
                  className={`bottom-line ${
                    activeNav === "Plant nutrition" ? "active" : ""
                  }`}
                >
                  <button className="nav-buttons" onClick={handleClickNav5}>
                    Plant nutrition
                  </button>
                </div>
                <p className="line"></p>
                <div
                  className={`bottom-line ${
                    activeNav === "Other" ? "active" : ""
                  }`}
                >
                  <button className="nav-buttons" onClick={handleClickNav6}>
                    Other
                  </button>
                </div>
              </div>
            </div>
            <div className="products-wrap">
              {filteredFruits.map((item) => (
                <div className="products-item-wrap">
                  <div
                    className="products-item"
                    key={item.id}
                    onClick={handleDescription}
                  >
                    <div className="item-img-wrap">
                      <img className="product-img" src={item.image} alt="img" />
                    </div>
                    <div className="product-content">
                      <div className="product-info">
                        <p className="product-type">{item.type}</p>
                        <p className="product-price">UZS {item.price}</p>
                      </div>
                      <button className="add-basket-btn">
                        <BasketCartIcon
                          stroke="#1a1a1a"
                          className="basketcard-icon"
                        />
                      </button>
                    </div>
                  </div>
                  <button
                    className="eye-btn"
                    onClick={() => setOpenShopModal(true)}
                  >
                    <EyeIcon />
                  </button>
                </div>
              ))}
            </div>
            <div className="pagination-numbers">
              <button className="prev">{"<"}</button>
              <div className="numbers">
                <span>1</span>
                <p>2</p>
                <p>3</p>
                <p>4</p>
                <p>5</p>
                <p>...</p>
                <p>21</p>
              </div>
              <button className="next">{">"}</button>
            </div>
          </div>
        </div>
      </div>

      <LatestNewsSection />

      <div className="costumer-says-section">
        <CostumerSaysSection />
      </div>
      <ShopModal
        openShopModal={openShopModal}
        setOpenShopModal={setOpenShopModal}
      />
    </div>
  );
}

export default OnlineShop;
