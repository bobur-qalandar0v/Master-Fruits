import React from "react";
import OurPartners from "../../HomePage/OurPartners";

function ConsaltingWorks() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Educational Programs & Workshops</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="feasa">
          <span>
            Fruit Master Consulting supports both first-time entrepreneurs and
            experienced operators in navigating the critical planning phases of
            launching or expanding farming ventures. Our goal is to help clients
            avoid common pitfalls, reduce delays, and establish a clear path to
            successful implementation.
          </span>
          <span>
            For those who have already selected a site and crop plan, our farm
            design service can be offered as a standalone solution. However,
            many clients are still in the early decision-making stages. In such
            cases, we typically recommend a comprehensive feasibility study,
            which integrates farm design along with market, technical, and
            financial assessments.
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
                <img className="design-img" src="/site.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>Site Analysis</h2>
                  <span>
                    We support you through the site evaluation process using our
                    structured assessment tools and a strategic decision-making
                    framework. Whether you're planning a greenhouse, indoor, or
                    open-field production system, our expertise ensures you
                    choose the most effective location for your investment.
                  </span>
                </div>
              </div>
              <div className="feasibility_wrap-item">
                <img className="design-img" src="/select.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>Equipment Selection</h2>
                  <span>
                    Fruit Master Consulting helps you identify leading equipment
                    providers and applies a structured, data-driven approach to
                    guide your selection. We tailor recommendations to fit your
                    budget, operational goals, site conditions, and crop
                    requirements.
                  </span>
                </div>
              </div>
              <div className="feasibility_wrap-item">
                <img className="design-img" src="/stategiya.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>3D Farm Model</h2>
                  <span>
                    Upon request we can create 3D visual models of your farm to
                    help you better understand spatial layout and operational
                    flow. These visualizations are useful for both internal
                    planning and external presentations, and are delivered in
                    .skp or .dwg file formats.
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="bottom bm">
            <div className="bottom_wrap">
              <div className="feasibility_wrap-item">
                <img className="design-img" src="/toppp.png" alt="img" />
                <div className="feasibility_wrap-text">
                  <h2>Farm Layout</h2>
                  <span>
                    We develop detailed designs of your farming systems,
                    infrastructure, and workflow, creating a layout that helps
                    you visualize how your operation will function at scale.
                    Final designs are delivered in .skp or .dwg formats for ease
                    of use and integration.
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

export default ConsaltingWorks;
