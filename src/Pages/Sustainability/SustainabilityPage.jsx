import React from "react";
import PlayVideoIcon from "../../assets/icons/PlayVideoIcon";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";
import { Link } from "react-router-dom";

function SustainabilityPage() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Sustainability</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="sustain_wrap">
          <div className="sustain">
            <div className="video-carousel">
              <div className="video-slide">
                <div className="overlay">
                  <h2>
                    Promoting Land Sustainability <br /> and Stewardship
                  </h2>
                  <button className="play-btn">
                    <PlayVideoIcon color="white" width="20px" height="24px" />
                  </button>
                </div>
              </div>

              <br />
              <span>
                At Fruit Master Consulting, we champion climate-smart land
                management practices that preserve ecosystems, enhance soil
                health, and boost agricultural productivity. Through strategic
                research, stakeholder engagement, and practical fieldwork, we
                help communities and institutions implement sustainable land-use
                models tailored to their environmental and socio-economic
                conditions.
              </span>
            </div>
            <div className="sustain_right">
              <h3>Sustainability</h3>
              <span onClick={() => scrollToSection("water-usage")}>
                Water Usage
              </span>
              <span onClick={() => scrollToSection("solar-energy")}>
                Solar Energy
              </span>
              <span onClick={() => scrollToSection("precision-tech")}>
                Precision Technology
              </span>
              <span onClick={() => scrollToSection("climate-change")}>
                Climate Change
              </span>
              <span onClick={() => scrollToSection("account")}>
                Accountability
              </span>
              <span onClick={() => scrollToSection("soil-health")}>
                Soil Health
              </span>
              <span onClick={() => scrollToSection("our-code")}>
                Our Code of Conduct
              </span>
              <hr />
            </div>
          </div>
          <div className="water_use" id="water-usage">
            <div className="water_use-left">
              <h1>Limiting water use</h1>
              <p>
                With growing climate pressures and limited freshwater resources,
                optimizing water usage in agriculture is no longer optional—it's
                essential. By adopting smart irrigation techniques,
                drought-tolerant crops, and water-saving practices, we can
                maintain productivity while conserving this vital resource.
                Fruit Master Consulting helps farming communities and
                policymakers implement tailored water management strategies that
                balance food security with environmental stewardship.
              </p>
              <Link
                to="/sustainability/water-usage"
                className="read-more-btn-sustian"
              >
                Read more{" "}
                <p className="read-more-icon-sustian">
                  <FooterArrowIcon color="white" />
                </p>
              </Link>
            </div>
            <div className="water_use-right">
              <img src="/upickservice.png" alt="img" />
            </div>
          </div>
          <div className="water_use" id="solar-energy">
            <div className="water_use-right">
              <img src="/dala.png" alt="img" />
            </div>
            <div className="water_use-left">
              <h1>Solar energy</h1>
              <p>
                Solar energy is a reliable, renewable solution for powering
                today’s farms—cutting energy costs, minimizing carbon
                footprints, and supporting year-round productivity. As a pioneer
                in sustainable agriculture, Fruit Master Consulting has fully
                integrated solar energy at our own demonstration orchard, which
                now operates 90% on solar power. We guide other farms in
                adopting solar-powered irrigation, processing, and storage
                systems to advance both efficiency and environmental
                stewardship.
              </p>
              <Link
                to="/sustainability/solar-energy"
                className="read-more-btn-sustian"
              >
                Read more{" "}
                <p className="read-more-icon-sustian">
                  <FooterArrowIcon color="white" />
                </p>
              </Link>
            </div>
          </div>
          <div className="water_use" id="pricision-tech">
            <div className="water_use-left">
              <h1>Precision Technology</h1>
              <p>
                At Fruit Master Consulting, we integrate precision
                agriculturetechnologies to enhance productivity, reduce waste,
                and optimize resource use. Our demonstration farm features tools
                like soil moisture sensors, remote monitoring systems, water
                metered irrigation and weather monitoring station to support
                data-driven decisions in real time. These innovations help us
                fine-tune every stage of cultivation—from planting to
                harvest—ensuring efficient use of inputs and consistent crop
                quality. By adopting these advanced techniques, we not only
                increase profitability but also promote sustainable,
                climate-smart farming practices.
              </p>
              <Link
                to="/sustainability/technology"
                className="read-more-btn-sustian"
              >
                Read more{" "}
                <p className="read-more-icon-sustian">
                  <FooterArrowIcon color="white" />
                </p>
              </Link>
            </div>
            <div className="water_use-right">
              <img src="/kapalak.png" alt="img" />
            </div>
          </div>
          <div className="water_use" id="climate-change">
            <div className="water_use-right">
              <img src="/dala.png" alt="img" />
            </div>
            <div className="water_use-left">
              <h1>Addressing climate change</h1>
              <p>
                Fruit Master Consulting is committed to building
                climate-resilient agriculture. At our farm, we implement
                adaptive strategies such as drought-tolerant crops, soil health
                regeneration, water-saving irrigation systems, and solar-powered
                infrastructure. These efforts reduce our environmental footprint
                while strengthening food security in vulnerable regions. Through
                practical demonstrations and expert-led consulting, we help
                farmers and partners adapt to the realities of a changing
                climate—ensuring long-term sustainability and productivity.
              </p>
              <Link
                to="/sustainability/climate"
                className="read-more-btn-sustian"
              >
                Read more{" "}
                <p className="read-more-icon-sustian">
                  <FooterArrowIcon color="white" />
                </p>
              </Link>
            </div>
          </div>
          <div className="water_use" id="account">
            <div className="water_use-left">
              <h1>Accountability</h1>
              <p>
                At Fruit Master Consulting, we take full responsibility for our
                environmental impact. We actively uphold sustainability
                principles while ensuring full compliance with national and
                international regulations. Our commitment to continuous
                improvement means regularly monitoring our practices, aligning
                with evolving standards, and leading by example in responsible
                agriculture.
              </p>
              <Link
                to="/sustainability/accountability"
                className="read-more-btn-sustian"
              >
                Read more{" "}
                <p className="read-more-icon-sustian">
                  <FooterArrowIcon color="white" />
                </p>
              </Link>
            </div>
            <div className="water_use-right">
              <img src="/kapalak.png" alt="img" />
            </div>
          </div>
          <div className="water_use" id="soil-health">
            <div className="water_use-right">
              <img src="/dala.png" alt="img" />
            </div>
            <div className="water_use-left">
              <h1>Investing in soil health</h1>
              <p>
                At Fruit Master Consulting, we believe that healthy soil is the
                foundation of sustainable agriculture. Thriving soils support
                vigorous plant growth, which leads to more nutritious food,
                greater yields, and a more resilient food supply. By nurturing
                soil health, we also enhance biodiversity, reduce environmental
                degradation, and contribute to a healthier planet for future
                generations.
              </p>
              <Link
                to="/sustainability/soil-health"
                className="read-more-btn-sustian"
              >
                Read more{" "}
                <p className="read-more-icon-sustian">
                  <FooterArrowIcon color="white" />
                </p>
              </Link>
            </div>
          </div>
          <div className="water_use" id="our-code">
            <div className="water_use-left">
              <h1>Our Code of Conduct</h1>
              <p>
                Fruit Master Consulting is committed to integrity, transparency,
                and ethical responsibility in all that we do. Our Code of
                Conduct guides our interactions—with clients, partners,
                communities, and the environment—ensuring that our decisions
                uphold the highest standards of professionalism, fairness, and
                sustainability.
              </p>
              <button className="read-more-btn-sustian">
                Read more{" "}
                <p className="read-more-icon-sustian">
                  <FooterArrowIcon color="white" />
                </p>
              </button>
            </div>
            <div className="water_use-right">
              <img src="/kapalak.png" alt="img" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SustainabilityPage;
