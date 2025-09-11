import React from "react";
import { Link } from "react-router-dom";
import ConsultingSwiper from "./ConsaltingSwiper";
import FAQ from "../HomePage/FAQ";
import OurPartners from "../HomePage/OurPartners";

function ConsaltingPage() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="consalting">
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Our Consulting</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="consalting-page">
        <div className="container">
          <div className="consalting-nav">
            <div className="nav-content">
              <p>
                Working with a diverse range of clients, our team of
                interdisciplinary “agritects” combines expertise in agriculture,
                technology, and business to deliver comprehensive solutions. We
                provide both technical and market-oriented support, including:
              </p>
            </div>
            <div className="nav-links">
              <div className="links-left">
                <button
                  className="consalting-links"
                  onClick={() => scrollToSection("Feasibility-services")}
                >
                  Feasibility services
                </button>
                <button
                  className="consalting-links"
                  onClick={() => scrollToSection("Farm & Facility Design")}
                >
                  Farm & Facility Design
                </button>
                <button
                  className="consalting-links"
                  onClick={() => scrollToSection("Investment Due Diligence")}
                >
                  Investment Due Diligence
                </button>
                <button
                  className="consalting-links"
                  onClick={() => scrollToSection("Market & Industry Research")}
                >
                  Market & Industry Research
                </button>
              </div>
              <div className="links-right">
                <button
                  className="consalting-links"
                  onClick={() => scrollToSection("Local Food System planning")}
                >
                  Local Food System planning
                </button>
                <button
                  className="consalting-links"
                  onClick={() => scrollToSection("Agritourism")}
                >
                  Agritourism
                </button>
                <button
                  className="consalting-links"
                  onClick={() => scrollToSection("Environmental Safeguarding")}
                >
                  Environmental Safeguarding
                </button>
                <button
                  className="consalting-links"
                  onClick={() =>
                    scrollToSection("Education & Workshops services")
                  }
                >
                  Education & Workshops services
                </button>
              </div>
            </div>
          </div>

          <div className="consalting-main">
            <h1 className="main-title">Overview Of Services</h1>
            <div className="consalting-main-cards">
              {/* Feasibility Assessments */}
              <div className="card-item-left" id="Feasibility-services">
                <img
                  className="left-img"
                  src="/FeasibilityAssessments.png"
                  alt="img"
                />
                <div className="left-title">
                  <h1>Feasibility Assessments</h1>
                  <p>
                    At Fruit Master Consulting, we believe that informed
                    planning is the cornerstone of successful agricultural
                    ventures. That’s why our guiding philosophy is simple: “Know
                    before you grow.” Before breaking ground, conducting a
                    comprehensive feasibility study is essential to avoid costly
                    missteps and ensure long-term viability. Our team works
                    alongside you every step of the way—from analyzing market
                    demand and refining your business concept, to evaluating
                    site suitability, recommending equipment, and identifying
                    financing options. With our data-driven approach and deep
                    industry insight, we help you make smart, confident
                    decisions—minimizing risk and maximizing impact from day
                    one.
                  </p>
                  <div className="left-more-info">
                    More info on{" "}
                    <Link
                      to="/consulting/feasibility-assessments"
                      className="main-links"
                    >
                      Feasibility Assessments
                    </Link>
                  </div>
                </div>
              </div>

              {/* Farm & Facility Design */}
              <div className="card-item-right" id="Farm & Facility Design">
                <div className="right-title">
                  <h1>Farm & Facility Design</h1>
                  <p>
                    Effective farm design begins with purpose-driven planning.
                    At Fruit Master Consulting, we apply a specialized design
                    approach that explores various options for integrating your
                    farm within its surrounding environment. We guide you
                    through essential decisions—covering market strategy,
                    business model, crop selection, technology, infrastructure
                    layout, automation, and beyond—to ensure your design aligns
                    with both operational goals and long-term vision.
                  </p>
                  <div className="right-more-info">
                    More info on{" "}
                    <Link
                      to="/consulting/farm-facility-design"
                      className="main-links"
                    >
                      Farm & Facility Design
                    </Link>
                  </div>
                </div>
                <img
                  className="right-img"
                  src="/FarmFacilityDesign.png"
                  alt="img"
                />
              </div>

              {/* Investment Due Diligence */}
              <div className="card-item-left" id="Investment Due Diligence">
                <img
                  className="left-img"
                  src="/InvestmentDueDiligence.png"
                  alt="img"
                />
                <div className="left-title">
                  <h1>Investment Due Diligence</h1>
                  <p>
                    Fruit Master Consulting supports investors in reducing risk
                    by evaluating the financial, technical, and operational
                    foundations of sustainable agriculture projects.
                  </p>
                  <div className="left-more-info">
                    More info on{" "}
                    <Link
                      to="/consulting/investment-due-diligence"
                      className="main-links"
                    >
                      Investment Due Diligence
                    </Link>
                  </div>
                </div>
              </div>

              {/* Market & Industry Research */}
              <div className="card-item-right" id="Market & Industry Research">
                <div className="right-title">
                  <h1>Market & Industry Research</h1>
                  <p>
                    Many industry reports tend to repeat outdated data and lack
                    meaningful context, making it difficult to extract
                    actionable insights. Our specialized service delivers
                    targeted, up-to-date intelligence tailored to your business
                    needs—empowering your team to make informed, strategic
                    decisions.
                  </p>
                  <div className="right-more-info">
                    More info on{" "}
                    <Link
                      to="/consulting/market-industry-research"
                      className="main-links"
                    >
                      Market & Industry Research
                    </Link>
                  </div>
                </div>
                <img
                  className="right-img"
                  src="/MarketIndustryResearch.png"
                  alt="img"
                />
              </div>

              {/* Local Food System planning */}
              <div className="card-item-left" id="Local Food System planning">
                <img
                  className="left-img"
                  src="/LocalFoodSystemplanning.png"
                  alt="img"
                />
                <div className="left-title">
                  <h1>Local Food System planning</h1>
                  <p>
                    Fruit Master Consulting works with rural communities,
                    government bodies, and economic development organizations to
                    strategically incorporate agriculture into policy frameworks
                    and development programs. Our comprehensive planning
                    services include stakeholder engagement and scenario-based
                    analysis to identify the most suitable agricultural models
                    for local conditions. Using our proprietary methodology, we
                    evaluate hundreds of viable approaches—aligning them with
                    the surrounding environment and community goals to support
                    food security, climate resilience, and sustainable growth.
                  </p>
                  <div className="left-more-info">
                    More info on{" "}
                    <Link
                      to="/consulting/local-food-system-planning"
                      className="main-links"
                    >
                      Local Food System planning
                    </Link>
                  </div>
                </div>
              </div>

              {/* Agritourism */}
              <div className="card-item-right" id="Agritourism">
                <div className="right-title">
                  <h1>Agritourism</h1>
                  <p>
                    Agritourism creates meaningful connections between visitors
                    and the landscapes, communities, and traditions that sustain
                    our food and fiber systems. Through interactive, educational
                    experiences—such as farm tours, hands-on workshops,
                    regenerative farming demonstrations, and seasonal
                    events—agritourism highlights the richness of rural life. It
                    plays a vital role in preserving agricultural heritage,
                    strengthening local food networks, and boosting rural
                    economic development.
                  </p>
                  <div className="right-more-info">
                    More info on{" "}
                    <Link to="/consulting/agroturizm" className="main-links">
                      Agritourism Services
                    </Link>
                  </div>
                </div>
                <img
                  className="right-img"
                  src="/AgritourismConsalting.png"
                  alt="img"
                />
              </div>

              {/* Environmental Safeguarding Strategies */}
              <div className="card-item-left" id="Environmental Safeguarding">
                <img
                  className="left-img"
                  src="/EnvironmentalSafeguardingStrategies.png"
                  alt="img"
                />
                <div className="left-title">
                  <h1>Environmental Safeguarding Strategies</h1>
                  <p>
                    Fruit Master Consulting integrates environmental protection
                    into the core of every agricultural and agritourism project
                    we support. Our Environmental Safeguarding Strategies are
                    designed to protect ecosystems, enhance biodiversity, and
                    promote responsible land use practices. Through
                    site-specific assessments and science-based planning, we
                    help clients reduce ecological impact while improving
                    long-term sustainability.
                  </p>
                  <div className="left-more-info">
                    More info on{" "}
                    <Link
                      to="/consulting/environmental-safeguarding-strategies"
                      className="main-links"
                    >
                      Environmental Safeguarding Strategies
                    </Link>
                  </div>
                </div>
              </div>

              {/* Educational Programs & Workshops */}
              <div
                className="card-item-right"
                id="Education & Workshops services"
              >
                <div className="right-title">
                  <h1>Educational Programs & Workshops</h1>
                  <p>
                    Led by Fruit Master Consulting at every stage, our workshops
                    are designed for a wide range of audiences—including
                    investors, development organizations, corporations, academic
                    institutions, and others—who are interested in exploring how
                    agriculture can align with their current initiatives or
                    long-term strategic vision.
                  </p>
                  <div className="right-more-info">
                    More info on{" "}
                    <Link
                      to="/consulting/educational-programs-workshops"
                      className="main-links"
                    >
                      Educational Programs & Workshops
                    </Link>
                  </div>
                </div>
                <img
                  className="right-img"
                  src="/EducationProgram.png"
                  alt="img"
                />
              </div>

              <div className="request-btn-wrap">
                <button>request our services</button>
              </div>
            </div>
          </div>
        </div>
        <div className="our-team">
          <div className="container">
            <div className="our-team-wrap">
              <h1 className="our-team-title">Our Team</h1>
              <p className="our-team-subtitle">
                For all our projects, we draw on a wide network of local and
                international experts with both Central Asian and global
                experience. Our team combines strong theoretical knowledge with
                practical expertise and a deep understanding of the regional
                business environment. Below, meet some of our key experts.
              </p>
              <div className="our-team-cards">
                <ConsultingSwiper />
              </div>
              <div style={{ marginTop: "80px" }}>
                <FAQ />
              </div>
            </div>
          </div>
          <div style={{ marginTop: "80px" }}>
            <OurPartners />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsaltingPage;
