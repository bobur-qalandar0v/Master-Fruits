import React from "react";
import QuotationIcon from "../../assets/icons/QuotationIcon";
import StarsIcon from "../../assets/icons/StarIcon";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";

function CostumerSaysSection() {
  return (
    <div className="costumer-says">
      <div className="container">
        <div className="costumer-says-wrap">
          <div className="costumer-says-title">
            <h1>What Our Customer Says</h1>
            <div className="btns">
              <button className="left">
                <FooterArrowIcon color="black" />
              </button>
              <button className="right">
                <FooterArrowIcon color="white" />
              </button>
            </div>
          </div>
          <div className="costumer-says-cards">
            <div className="card-item">
              <p className="quotation-icon">
                <QuotationIcon />
              </p>
              <p className="subtitle">
                Pellentesque eu nibh eget mauris congue mattis mattis nec
                tellus. Phasellus imperdiet elit eu magna dictum, bibendum
                cursus
              </p>
              <div className="card-costumer">
                <div className="left">
                  <img className="costumer-img" src="/customer.jpg" alt="img" />
                  <div className="content-wrap">
                    <h3 className="costumer-title">Robert Fox</h3>
                    <p className="costumer-subtitle">Customer</p>
                  </div>
                </div>
                <div className="right">
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                </div>
              </div>
            </div>
            <div className="card-item">
              <p className="quotation-icon">
                <QuotationIcon />
              </p>
              <p className="subtitle">
                Pellentesque eu nibh eget mauris congue mattis mattis nec
                tellus. Phasellus imperdiet elit eu magna dictum, bibendum
                cursus
              </p>
              <div className="card-costumer">
                <div className="left">
                  <img className="costumer-img" src="/customer.jpg" alt="img" />
                  <div className="content-wrap">
                    <h3 className="costumer-title">Robert Fox</h3>
                    <p className="costumer-subtitle">Customer</p>
                  </div>
                </div>
                <div className="right">
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                </div>
              </div>
            </div>
            <div className="card-item">
              <p className="quotation-icon">
                <QuotationIcon />
              </p>
              <p className="subtitle">
                Pellentesque eu nibh eget mauris congue mattis mattis nec
                tellus. Phasellus imperdiet elit eu magna dictum, bibendum
                cursus
              </p>
              <div className="card-costumer">
                <div className="left">
                  <img className="costumer-img" src="/customer.jpg" alt="img" />
                  <div className="content-wrap">
                    <h3 className="costumer-title">Robert Fox</h3>
                    <p className="costumer-subtitle">Customer</p>
                  </div>
                </div>
                <div className="right">
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                  <p>
                    <StarsIcon />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CostumerSaysSection;
