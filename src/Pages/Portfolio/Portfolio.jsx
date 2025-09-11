import React from "react";
import PortfolioLocationIcon from "../../assets/icons/PortfolioLocationIcon";
import { Link } from "react-router-dom";
import { portfolio } from "../../constants/data";
import OurPartners from "../HomePage/OurPartners";

function Portifolio() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Portfolio</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="portifolio">
          <p className="portifolio-title">
            Our portfolio reflects a diverse range of projects at the
            intersection of agriculture, sustainability, and innovation. From
            feasibility studies and agrivoltaic solutions to policy advisory,
            research cooperation, and agritourism development, Fruit Master
            Consulting partners with governments, businesses, and communities to
            deliver practical, lasting impact. Each project demonstrates our
            commitment to smarter, more resilient agriculture and sustainable
            growth.
          </p>
          <div className="portifolio_wrap">
            {/*  */}
            {portfolio.map((item) => (
              <div className="portifolio_wrap-item" key={item.id}>
                <img src="/nalcha.png" alt="img" />
                <div className="portifolio_item">
                  <div className="location_wrap">
                    <PortfolioLocationIcon />
                    <span>{item.location}</span>
                  </div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <div style={{ color: "#666666" }}>
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        color: "#666666",
                        marginRight: "4px",
                      }}
                    >
                      {item.renderedtext}:
                    </span>
                    {item.renderedcontent}
                  </div>
                  <Link to="/request" className="request">
                    Request report
                  </Link>
                </div>
              </div>
            ))}
            {/*  */}
          </div>
        </div>
      </div>
      <div style={{ marginTop: "100px" }}>
        <OurPartners />
      </div>
    </>
  );
}

export default Portifolio;
