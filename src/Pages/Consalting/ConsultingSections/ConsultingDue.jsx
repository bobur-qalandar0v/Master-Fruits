import React from "react";
import HourIcon from "../../../assets/icons/HourIcon";
import OurPartners from "../../HomePage/OurPartners";

function ConsaltingDue() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">
                  Investment Due Diligence
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="feasa">
          <span>
            The expert team at Fruit Master Consulting evaluates the financial
            health and operational efficiency of agricultural enterprises,
            greenhouses, and agri-tech solutions.
          </span>
          <span>
            With over 20 years of combined experience, our consultants offer the
            insight and assurance investors need to make well-informed decisions
            with confidence.
          </span>
          <div className="hr"></div>
          <div className="feasa_wrap">
            <div className="feasa_wrap-item-left">
              <img src="/person.png" alt="img" />
              <div className="feasa_wrap-text">
                <h2>Who is this service for?</h2>
                <span>
                  Feasibility studies are offered to any client seeking to
                  analyze the viability of a commercial and small scale
                  agricultural project.
                </span>
              </div>
            </div>
            <div className="feasa_wrap-item-right">
              <img className="feasa_img" src="/handStar.png" alt="img" />
              <div className="feasa_wrap-text">
                <h2> Why do you need it?</h2>
                <span>
                  Fruit Master Consulting’s due diligence service <br /> equips
                  investors with the insights needed to minimize risk and
                  identify{" "}
                </span>
              </div>
            </div>
          </div>

          <div className="investment">
            <div className="investment_text-wrap">
              <h1>Our Investment Due Diligence services cover</h1>
              <span>
                We conduct a thorough, multi-dimensional evaluation of
                agricultural ventures and technologies to help investors make
                confident, well-informed decisions. Our due diligence process
                includes:
              </span>
            </div>
            <div className="investment_wrap">
              <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                  <h3>Operational History Review</h3>
                  <span>
                    Analysis of the company’s track record, past performance,
                    and growth trajectory to understand operational strengths
                    and weaknesses.
                  </span>
                </div>
              </div>
              <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                  <h3>Operational History Review</h3>
                  <span>
                    Analysis of the company’s track record, past performance,
                    and growth trajectory to understand operational strengths
                    and weaknesses.
                  </span>
                </div>
              </div>
              <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                  <h3>Operational History Review</h3>
                  <span>
                    Analysis of the company’s track record, past performance,
                    and growth trajectory to understand operational strengths
                    and weaknesses.
                  </span>
                </div>
              </div>
              <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                  <h3>Operational History Review</h3>
                  <span>
                    Analysis of the company’s track record, past performance,
                    and growth trajectory to understand operational strengths
                    and weaknesses.
                  </span>
                </div>
              </div>
              <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                  <h3>Operational History Review</h3>
                  <span>
                    Analysis of the company’s track record, past performance,
                    and growth trajectory to understand operational strengths
                    and weaknesses.
                  </span>
                </div>
              </div>
              <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                  <h3>Operational History Review</h3>
                  <span>
                    Analysis of the company’s track record, past performance,
                    and growth trajectory to understand operational strengths
                    and weaknesses.
                  </span>
                </div>
              </div>
              <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                  <h3>Operational History Review</h3>
                  <span>
                    Analysis of the company’s track record, past performance,
                    and growth trajectory to understand operational strengths
                    and weaknesses.
                  </span>
                </div>
              </div>
            </div>
            <div className="bottom">
              <button>REQUEST OUR SERVICES</button>
            </div>
          </div>
        </div>
      </div>
       <div style={{marginTop: "100px"}}>
        <OurPartners />
      </div>
    </>
  );
}

export default ConsaltingDue;
