import React, { useContext } from "react";
import { relatedproducts } from "../../constants/data";
import BasketCartIcon from "../../assets/icons/BasketCartIcon";
import EyeIcon from "../../assets/icons/EyeIcon";
import { useNavigate } from "react-router-dom";
import { ModalContext } from "../../constants/ModalContext";

function RelatedProductsSection() {
  const navigate = useNavigate();

  const { openShopModal, setOpenShopModal } = useContext(ModalContext);
  console.log(openShopModal);

  const handleDescription = () => {
    navigate("/online-shop/description");
  };

  return (
    <div className="related-products">
      <div className="container">
        <h1 className="related-products-title">Related Products</h1>
        <div className="products-wrap">
          {relatedproducts.map((item) => (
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
      </div>
    </div>
  );
}

export default RelatedProductsSection;
