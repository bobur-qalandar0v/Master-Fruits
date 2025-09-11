import React from "react";
import OurPartners from "../../HomePage/OurPartners";

function ConsaltingMarket() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">
                  Market & Industry Research
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="feasa">
          <span>
            A tailored service designed to equip your team with the actionable
            data and strategic insights necessary for confident, high-impact
            decision-making.
          </span>
          <span>
            Most industry reports tend to recycle the same outdated statistics
            and often lack meaningful context around key insights. At Fruit
            Master Consulting, we prioritize original research and direct data
            collection whenever possible. Our internal database includes
            extensive profiles of agricultural businesses, and we routinely
            conduct sector-specific surveys to capture current trends and
            performance benchmarks. When external data is used, we apply a
            customized, client-specific methodology that integrates relevant
            market drivers and context-specific indicators—ensuring your
            insights are accurate, current, and actionable.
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
              <img className="feasa_img" src="/darak.png" alt="img" />
              <div className="feasa_wrap-text">
                <h2> Why do you need it?</h2>
                <span>
                  Our feasibility studies provide clients with a <br />{" "}
                  comprehensive, data-informed assessment of their project's{" "}
                  <br /> potential. Throughout the process, Fruit Master
                  Consulting offers expert guidance to support strategic
                  decisions that enhance commercial success while staying
                  aligned with the client's core mission.
                </span>
              </div>
            </div>
          </div>
          <h1>Our Market & Industry Research services cover:</h1>
          <div className="feasa_wrap">
            <div className="feasa_wrap-item-industry">
              <img src="/blaaa.png" alt="img" />
              <h2>Industry Research</h2>
              <div className="feasa_wrap-text">
                <div>
                  We assist clients with a wide range of industry research
                  needs, including but not limited to: · Estimating market size
                  and forecasting growth trends · Identifying primary growth
                  drivers and emerging opportunities · Developing detailed
                  market landscape overviews · Creating evaluation frameworks
                  and scoring tools for technologies or operations We also
                  accommodate customized research requests tailored to specific
                  business objectives.
                </div>
              </div>
            </div>
            <div className="feasa_wrap-item-market">
              <img className="feasa_img" src="/staLumpa.png" alt="img" />
              <h2>Market Research</h2>
              <div className="feasa_wrap-text">
                <div className="feasa_wrap-nav-text">
                  <p className="ul-top">
                    Market research projects often yield deliverables similar to
                    our broader industry studies, but with a sharper focus on
                    specific market segments. These may include analyses based
                    on:
                  </p>
                  <ul className="ul-list">
                    <li> Geographic region</li>
                    <li>Specific crop types</li>
                    <li>Environmental safeguarding</li>
                    <li>Levels of technology adoption</li>
                    <li>Chosen cultivation methods</li>
                  </ul>
                  <p className="ul-bottom">
                    Each project is tailored to address the unique context and
                    strategic goals of the client.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="investment">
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
            Analysis of the company’s track record, past performance, and
            growth trajectory to understand operational strengths and
            weaknesses.
            </span>
            </div>
            </div>
            <div className="investment_item">
            <HourIcon />
            <div className="investment_item-item">
                <h3>Operational History Review</h3>
                <span>
                Analysis of the company’s track record, past performance, and
                growth trajectory to understand operational strengths and
                weaknesses.
                </span>
                </div>
                </div>
                <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                <h3>Operational History Review</h3>
                <span>
                Analysis of the company’s track record, past performance, and
                growth trajectory to understand operational strengths and
                weaknesses.
                </span>
                </div>
                </div>
                <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                <h3>Operational History Review</h3>
                <span>
                Analysis of the company’s track record, past performance, and
                growth trajectory to understand operational strengths and
                weaknesses.
                </span>
                </div>
                </div>
                <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                <h3>Operational History Review</h3>
                <span>
                Analysis of the company’s track record, past performance, and
                growth trajectory to understand operational strengths and
                weaknesses.
                </span>
                </div>
                
                </div>
                <div className="investment_item">
                <HourIcon />
                <div className="investment_item-item">
                <h3>Operational History Review</h3>
                <span>
                  Analysis of the company’s track record, past performance, and
                  growth trajectory to understand operational strengths and
                  weaknesses.
                  </span>
                  </div>
                  </div>
                  <div className="investment_item">
                  <HourIcon />
                  <div className="investment_item-item">
                  <h3>Operational History Review</h3>
                  <span>
                  Analysis of the company’s track record, past performance, and
                  growth trajectory to understand operational strengths and
                  weaknesses.
                  </span>
                  </div>
                  </div>
                  </div>
                  </div> */}
        </div>
        <div className="bottom">
          <button>REQUEST OUR SERVICES</button>
        </div>
      </div>
      <div style={{ marginTop: "100px" }}>
        <OurPartners />
      </div>
    </>
  );
}

export default ConsaltingMarket;
