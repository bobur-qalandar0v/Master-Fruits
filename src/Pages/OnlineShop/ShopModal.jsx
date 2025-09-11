import React, { useContext, useState } from "react";
import BasketCartIcon from "../../assets/icons/BasketCartIcon";
import { selectimages } from "../../constants/data";
import ReadMoreIcon from "../../assets/icons/ReadMoreIcon";
import Xicon from "../../assets/icons/Xicon";
import { ModalContext } from "../../constants/ModalContext";

function ShopModal() {
  const { openShopModal, setOpenShopModal } = useContext(ModalContext);

  const [selectedIndex, setSelectedIndex] = useState(0);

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

  if (!openShopModal) {
    return null;
  }

  return (
    <div className="shop-modal-overlay">
      <div className="shop-modal-wrap">
        <div className="shop-modal-content">
          <div className="shop-modal-description">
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
                          selectedIndex === index
                            ? "1px solid #2da884"
                            : "none",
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
                Add to Cart <BasketCartIcon stroke="#fff" />
              </button>
              <p className="description-line"></p>
              <div className="category">
                <p className="category-text">Category: </p>
                <p className="category-name">Fresh Products</p>
              </div>
            </div>
          </div>
          <button className="close-btn" onClick={() => setOpenShopModal(false)}>
            <Xicon />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShopModal;
