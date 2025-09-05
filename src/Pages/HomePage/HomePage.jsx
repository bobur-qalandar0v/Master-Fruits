import React, { useState } from "react";
import { Link } from "react-router-dom";
import DashboardSwiper from "./DashboardSwiper";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";
import { consultingcards, slides } from "../../constants/data";
import OurFarm1Icon from "../../assets/icons/OurFarm1Icon";
import OurFarm3Icon from "../../assets/icons/OurFarm3Icon";
import OurFarm2Icon from "../../assets/icons/OurFarm2Icon";
import Agritourism1Icon from "../../assets/icons/Agritoursm1Icon";
import Agritourism2Icon from "../../assets/icons/Agritourism2Icon";
import HeaderSolarDashboardIcon from "../../assets/icons/HeaderSolarDashboardIcon";
import PlayVideoIcon from "../../assets/icons/PlayVideoIcon";

import "swiper/css";
import "swiper/css/navigation";

function HomePage() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const { thumbnail, title, subtitle } = slides[current];
  return (
    <section className="home">
      <div className="home-wrap">
        <div className="home-swiper">
          <DashboardSwiper />
          <div className="swiper-body">
            <p className="swiper-body__subtitle">Our mission</p>
            <h1 className="swiper-body__title">
              We build green and clean environment
            </h1>
          </div>
          <div className="body-container">
            <div className="body-bottom">
              <h3 className="bottom-title">What drives us</h3>
              <p className="bottom-subtitle">
                is knowing that what is good for our clients today may not be
                good enough for them tomorrow.
              </p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <div className="about-container">
            <div className="about-left">
              <h1 className="about-title">About Us</h1>
              <p className="about-content">
                Lorem ipsum dolor sit amet consectetur. Nulla aliquet libero
                lectus tristique phasellus habitant. Praesent neque porttitor
                nibh in. Maecenas sem egestas dolor amet morbi in. Eu sagittis
                lectus feugiat nibh vel malesuada pretium consequat. Tortor
                ornare tempor diam tempor volutpat. Tortor tortor ultricies
                fringilla enim congue. Tortor ullamcorper iaculis aliquam augue
                scelerisque mauris commodo aenean. A in vel elementum nunc etiam
                orci ornare id mollis. Non vestibulum cursus a sagittis quis
                nunc. Nunc.
              </p>
              <button className="read-more-btn">
                Read more{" "}
                <span className="read-more-icon">
                  <FooterArrowIcon color="white" />
                </span>
              </button>
            </div>
          </div>
          <div className="about-right">
            <img src="/aboutimg.jpg" alt="img" />
          </div>
        </div>

        <div className="consulting-section">
          <div className="consulting-backimg"></div>
          <div className="container">
            <div className="consulting-contents">
              <div className="consulting-title">
                Consulting services we offer
              </div>
              <div className="consulting-cards-wrap">
                {consultingcards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div className="consulting-cards-item" key={item.id}>
                      <div className="icon-wrap">
                        <Icon />
                      </div>
                      <div className="title-wrap">
                        <h2 className="card-title">{item.title}</h2>
                      </div>
                      <div className="card-subtitle">{item.subtitle}</div>
                    </div>
                  );
                })}
              </div>
              <Link to="/consalting" className="read-more-btn">
                Read more{" "}
                <span className="read-more-icon">
                  <FooterArrowIcon color="white" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="our-farm-section">
          <div className="our-farm-left">
            <img className="our-farm-img" src="/ourfarm.png" alt="img" />
          </div>
          <div className="our-farm-container">
            <div className="our-farm-right">
              <h1 className="our-farm-title">Our farm</h1>
              <p className="our-farm-subtitle">
                Ut suscipit egestas suscipit. Sed posuere pellentesque nunc,
                ultrices consectetur velit dapibus eu. Mauris sollicitudin
                dignissim diam, ac mattis eros accumsan rhoncus. Curabitur
                auctor bibendum nunc eget elementum.
              </p>
              <div className="right-main">
                <div className="section">
                  <div className="section-icon">
                    <OurFarm1Icon />
                  </div>
                  <div className="title-wrap">
                    <h3 className="section-title">
                      Innovative farming solutions
                    </h3>
                    <p className="section-subtitle">
                      100% healthy & Fresh food.
                    </p>
                  </div>
                </div>
                <div className="section">
                  <div className="section-icon">
                    <OurFarm2Icon />
                  </div>
                  <div className="title-wrap">
                    <h3 className="section-title">
                      Fruit and berry cultivation
                    </h3>
                    <p className="section-subtitle">Our happy customer</p>
                  </div>
                </div>
                <div className="section">
                  <div className="section-icon">
                    <OurFarm3Icon />
                  </div>
                  <div className="title-wrap">
                    <h3 className="section-title">
                      Educational programs & workshops
                    </h3>
                    <p className="section-subtitle">
                      Free shipping with discount
                    </p>
                  </div>
                </div>
              </div>
              <Link to="/our-farm" className="read-more-btn">
                Read more{" "}
                <span className="read-more-icon">
                  <FooterArrowIcon color="white" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="agritourism-section">
            <h1 className="agritourism-title">Agritourism</h1>
            <div className="agritourism-subtitle-wrap">
              <p className="agritourism__subtitle">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
                hendrerit suscipit egestas. Nunc eget congue ante. Vivamus ut
                sapien et ex volutpat tincidunt eget at felis.
              </p>
              <Link to="/agritouirsm" className="read-more-btn">
                Read more{" "}
                <span className="read-more-icon">
                  <FooterArrowIcon color="white" />
                </span>
              </Link>
            </div>
            <div className="agritourism-main">
              <div className="main-left">
                <div className="top">
                  <div className="top-icon">
                    <Agritourism1Icon />
                  </div>
                  <h1 className="top-title">
                    Guided <span style={{ color: "#2da884" }}>farm</span> tours
                  </h1>
                  <p className="top-subtitle">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Vivamus hendrerit suscipit egestas. Nunc eget congue ante.
                    Vivamus ut sapien et ex volutpat tincidunt eget at felis.
                  </p>
                </div>
                <div className="bottom">
                  <div className="bottom-icon">
                    <Agritourism2Icon />
                  </div>
                  <h1 className="main-bottom-title">
                    <span style={{ color: "#2da884" }}>U-pick</span> experiences
                  </h1>
                  <p className="bottom-subtitle">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Vivamus hendrerit suscipit egestas. Nunc eget congue ante.
                    Vivamus ut sapien et ex volutpat tincidunt eget at felis.
                  </p>
                </div>
              </div>
              <div className="main-right">
                <img
                  className="mainright-img"
                  src="/agritourism.png"
                  alt="img"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="sustainability-section">
          <div className="sustainability-backimg"></div>
          <div className="container">
            <div className="sustainability-content">
              <h1 className="sustainability-title">Sustainability</h1>
              <p className="sustainability-subtitle">
                Our core values & green initiatives “We believe in farming that
                nurtures the land, protects nature, and builds a greener future
                for the next generations.”
              </p>
              <div className="sustainability-btns">
                <button className="solar-dashboard">
                  Solar Dashboard
                  <span className="solar-dashboard-icon">
                    <HeaderSolarDashboardIcon color="#fff" />
                  </span>
                </button>
                <Link to="/sustainability" className="read-more-btn">
                  Read more{" "}
                  <span className="read-more-icon">
                    <FooterArrowIcon color="white" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="video-carousel">
            <button className="arrow left" onClick={prevSlide}>
              &#8249;
            </button>

            <div
              className="video-slide"
              style={{ backgroundImage: `url(${thumbnail})` }}
            >
              <div className="overlay">
                <h2>{title}</h2>
                <p>{subtitle}</p>
                <button className="play-btn">
                  <PlayVideoIcon color="white" width="20px" height="24px" />
                </button>
              </div>
            </div>

            <button className="arrow right" onClick={nextSlide}>
              &#8250;
            </button>
          </div>
        </div>
        <div className="container">{/* <FAQ /> */}</div>
      </div>
    </section>
  );
}

export default HomePage;
