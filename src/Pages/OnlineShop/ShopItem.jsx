import React, { useState } from "react";
import ReadMoreIcon from "../../assets/icons/ReadMoreIcon";
import BasketCartIcon from "../../assets/icons/BasketCartIcon";
import { selectimages } from "../../constants/data";
import RelatedProductsSection from "./RelatedProductsSection";
import LatestNewsSection from "./LatestNewsSection";
import CostumerSaysSection from "../Agritourism/CostumerSaysSection";
import { useNavigate } from "react-router-dom";
import HomeIcon from "../../assets/icons/HomeIcon";

function ShopItem() {
  const navigate = useNavigate();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [productinfo, setProductInfo] = useState(1);

  const handleRecipe = () => {
    navigate("/online-shop/recipe");
  };

  const goUp = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? selectimages.length - 1 : prev - 1
    );
  };

  const goDown = () => {
    setSelectedIndex((prev) =>
      prev === selectimages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="shop-item">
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
                <p style={{ color: "#808080" }}>Online Shop</p>
                <p
                  style={{
                    fontSize: "20px",
                    color: "#666666",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {">"}
                </p>
                <p style={{ color: "#808080" }}>Fresh products</p>

                <p
                  style={{
                    fontSize: "20px",
                    color: "#666666",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {">"}
                </p>
                <p className="show-linkname">Raspberry</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="shop-item-description">
          <div className="description-left">
            <div className="select-images">
              <button className="top-btn" onClick={goUp}>
                <ReadMoreIcon />
              </button>
              <div className="images-wrap">
                {selectimages.map((item, index) => (
                  <img
                    key={item.id}
                    src={item.image}
                    alt="img"
                    onClick={() => setSelectedIndex(index)}
                    style={{
                      border:
                        selectedIndex === index ? "1px solid #2da884" : "none",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
              <button className="bottom-btn" onClick={goDown}>
                <ReadMoreIcon />
              </button>
            </div>
            <div className="preview-image">
              <img src={selectimages[selectedIndex].image} alt="img" />
            </div>
          </div>
          <div className="description-right">
            <h1 className="description-title">Rasberry</h1>
            <p className="description-line-long"></p>
            <p className="description-subtitle">
              Class aptent taciti sociosqu ad litora torquent per conubia
              nostra, per inceptos himenaeos. Nulla nibh diam, blandit vel
              consequat nec, ultrices et ipsum. Nulla varius magna a consequat
              pulvinar.
            </p>
            <p className="description-line"></p>
            <button className="order-btn">
              Place Order <BasketCartIcon stroke="#fff" />
            </button>
            <p className="description-line"></p>
            <div className="category">
              <p className="category-text">Category: </p>
              <p className="category-name">Fresh Products</p>
            </div>
          </div>
        </div>
      </div>
      <div className="product-info">
        <div className="container">
          <div className="product-info-title-wrap">
            <button
              className={`product-info-title1 ${
                productinfo === 1 ? "active" : ""
              }`}
              onClick={() => setProductInfo(1)}
            >
              Descriptions
              <p className="bottom-line"></p>
            </button>
            <button
              className={`product-info-title2 ${
                productinfo === 2 ? "active" : ""
              }`}
              onClick={() => setProductInfo(2)}
            >
              Ingredients
              <p className="bottom-line"></p>
            </button>
            <button className="product-info-title3" onClick={handleRecipe}>
              Recipes
            </button>
          </div>
        </div>
        <p className="line-outside"></p>
        <div className="container">
          <div className="product-info-content">
            {productinfo === 1 ? (
              <>
                <p className="content-1">
                  Sed commodo aliquam dui ac porta. Fusce ipsum felis, imperdiet
                  at posuere ac, viverra at mauris. Maecenas tincidunt ligula a
                  sem vestibulum pharetra. Maecenas auctor tortor lacus, nec
                  laoreet nisi porttitor vel. Etiam tincidunt metus vel dui
                  interdum sollicitudin. Mauris sem ante, vestibulum nec orci
                  vitae, aliquam mollis lacus. Sed et condimentum arcu, id
                  molestie tellus. Nulla facilisi. Nam scelerisque vitae justo a
                  convallis. Morbi urna ipsum, placerat quis commodo quis,
                  egestas elementum leo.
                </p>
                <p className="content-2">
                  Nulla mauris tellus, feugiat quis pharetra sed, gravida ac
                  dui. Sed iaculis, metus faucibus elementum tincidunt, turpis
                  mi viverra velit,{" "}
                </p>
                <div className="check-div">
                  <p>
                    {/* <CheckIcon /> */}
                    100 g of fresh leaves provides.
                  </p>
                  <p>
                    {/* <CheckIcon /> */}
                    Aliquam ac est at augue volutpat elementum.
                  </p>
                  <p>
                    {/* <CheckIcon /> */}
                    Quisque nec enim eget sapien molestie.
                  </p>
                  <p>
                    {/* <CheckIcon /> */}
                    Proin convallis odio volutpat finibus posuere.
                  </p>
                </div>
              </>
            ) : productinfo === 2 ? (
              <div className="image-wrap">
                <img
                  height={620}
                  style={{ objectFit: "cover" }}
                  src="/ingredient.png"
                  alt="img"
                />
              </div>
            ) : null}
          </div>

          <RelatedProductsSection />

          <LatestNewsSection />
        </div>
        <div className="costumer-says-section">
          <CostumerSaysSection />
        </div>
      </div>
    </div>
  );
}

export default ShopItem;
