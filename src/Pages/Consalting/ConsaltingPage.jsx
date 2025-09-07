import React from "react";
import { Link } from "react-router-dom";
import ConsultingSwiper from "./ConsaltingSwiper";

function ConsaltingPage() {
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
                <Link className="consalting-links" to="#">
                  Feasibility services
                </Link>
                <Link className="consalting-links" to="#">
                  Farm & Facility Design
                </Link>
                <Link className="consalting-links" to="#">
                  Investment Due Diligence
                </Link>
                <Link className="consalting-links" to="#">
                  Market & Industry Research
                </Link>
              </div>
              <div className="links-right">
                <Link className="consalting-links" to="#">
                  Local Food System planning
                </Link>
                <Link className="consalting-links" to="#">
                  Agritourism
                </Link>
                <Link className="consalting-links" to="#">
                  Environmental Safeguarding
                </Link>
                <Link className="consalting-links" to="#">
                  Education & Workshops services
                </Link>
              </div>
            </div>
          </div>

          <div className="consalting-main">
            <h1 className="main-title">Overview Of Services</h1>
            <div className="consalting-main-cards">
              {/* Feasibility Assessments */}
              <div className="card-item-left">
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
                    <Link to="#" className="main-links">
                      Feasibility Assessments
                    </Link>
                  </div>
                </div>
              </div>

              {/* Farm & Facility Design */}
              <div className="card-item-right">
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
                    <Link to="#" className="main-links">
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
              <div className="card-item-left">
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
                    <Link to="#" className="main-links">
                      Investment Due Diligence
                    </Link>
                  </div>
                </div>
              </div>

              {/* Market & Industry Research */}
              <div className="card-item-right">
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
                    <Link to="#" className="main-links">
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
              <div className="card-item-left">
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
                    <Link to="#" className="main-links">
                      Local Food System planning
                    </Link>
                  </div>
                </div>
              </div>

              {/* Agritourism */}
              <div className="card-item-right">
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
                    <Link to="#" className="main-links">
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
              <div className="card-item-left">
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
                    <Link to="#" className="main-links">
                      Environmental Safeguarding Strategies
                    </Link>
                  </div>
                </div>
              </div>

              {/* Educational Programs & Workshops */}
              <div className="card-item-right">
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
                    <Link to="#" className="main-links">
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
              <div className="our-team-swiper">
                <ConsultingSwiper />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsaltingPage;
