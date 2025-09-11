import React from "react";
import OurPartners from "../../HomePage/OurPartners";

function ConsaltingFeasabilty() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">
                  Feasibility Assessments
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="feasa">
          <span>
            <p>
              Agriculture is a high-potential but inherently complex industry.
            </p>{" "}
            While sustainable agribusiness offers exciting opportunities for
            innovation, impact, and profitability, many ventures struggle—or
            fail—due to preventable missteps. Common pitfalls include setting
            unrealistic expectations, investing in equipment or technologies
            without adequate due diligence, and relying on unverified or overly
            optimistic performance claims. <br /> <br />
            At Fruit Master Consulting, we help clients navigate these
            challenges with a grounded, research-driven approach—turning vision
            into viable, sustainable agricultural success. <br /> <br />
            Fruit Master Consulting delivers feasibility services grounded in a
            globally refined methodology—designed to identify risks, validate
            opportunities, and lay the foundation for resilient,
            investment-ready agricultural projects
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
              <img className="feasa_img" src="/fish.png" alt="img" />
              <div className="feasa_wrap-text">
                <h2> Why do you need it?</h2>
                <span>
                  Our feasibility studies provide clients with a comprehensive,
                  data-informed assessment of their project's potential.
                  Throughout the process, Fruit Master Consulting offers expert
                  guidance to support strategic decisions that enhance
                  commercial success while staying aligned with the client's
                  core mission.
                </span>
              </div>
            </div>
          </div>
          <div className="feasibility">
            <h1>Our Feasibility services cover</h1>
            <div className="feasibility_wrap">
              <div className="feasibility_wrap-item">
                <img className="wrap-img" src="/penLamp.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>Concept Development</h2>
                  <span>
                    We value your vision and work closely with you to shape it
                    into a clear, actionable concept. At this stage, we help
                    define your core objectives, outline budget considerations,
                    and introduce you to a range of farm types and business
                    models. Through collaborative workshops and data-informed
                    discussions, we refine your ideas and provide practical
                    insights. By the end of this phase, you'll have a
                    well-defined project scope and a solid foundation for moving
                    forward.
                  </span>
                </div>
              </div>
              <div className="feasibility_wrap-item">
                <img className="wrap-img" src="/handLeaf.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>Market Research & Crop Selection</h2>
                  <span>
                    Using your project concept and target location as a
                    foundation, we engage with local farms, retailers, and
                    distributors to gather reliable insights on pricing and
                    consumer behavior. Our team can also explore market trends,
                    conduct store visits, engage with customers, and organize
                    focus groups. By the end of this phase, you’ll receive a
                    detailed market analysis to support informed crop selection
                    decisions.
                  </span>
                </div>
              </div>
              <div className="feasibility_wrap-item">
                <img className="wrap-img" src="/stategiya.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>Farm Design & Equipment Selection</h2>
                  <span>
                    Considering your project’s concept, site conditions, budget,
                    and crop choices, we identify the most suitable equipment
                    providers and guide you through a structured decision-making
                    process. Once selections are made, we develop a customized
                    farm layout that incorporates your chosen equipment and
                    operational flow. To help you better envision the final
                    result, we also offer visual representations and spatial
                    planning tools for your future farm.
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="bottom">
            <div className="bottom_wrap">
              <div className="feasibility_wrap-item">
                <img className="wrap-img" src="/toppp.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>Economic Analysis</h2>
                  <span>
                    At this stage, we develop a detailed financial model
                    tailored to your farm, including projections for ROI,
                    payback period, operating expenses, and capital
                    requirements. We also highlight critical financial metrics
                    and insights that can strengthen your business plan or
                    investor pitch. Our goal is to ensure the model is both
                    realistic and achievable—and we’ll continue refining it
                    until a viable path forward is established.
                  </span>
                </div>
              </div>

              <div className="feasibility_wrap-item">
                <img className="wrap-img" src="/lumpa.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>Sustainability Assessment</h2>
                  <span>
                    Sustainability can be complex to measure—but we’re here to
                    help you define it clearly for your project. Using a
                    structured framework, we assess a wide range of indicators
                    related to natural resource use and broader ESG
                    (Environmental, Social, and Governance) criteria. By the end
                    of this process, you'll gain a clear picture of where your
                    future operation excels, where it may fall short, and
                    actionable strategies to enhance its overall sustainability
                    impact.
                  </span>
                </div>
              </div>
            </div>

            <button>REQUEST OUR SERVICES</button>
          </div>
        </div>
      </div>
       <div style={{marginTop: "100px"}}>
        <OurPartners />
      </div>
    </>
  );
}

export default ConsaltingFeasabilty;
