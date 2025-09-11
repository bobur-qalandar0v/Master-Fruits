import React from "react";
import AgritourismSwiper from "./AgritourismSwiper";
import AgritourismSection from "../HomePage/AgritourismSection";
import PlayVideoIcon from "../../assets/icons/PlayVideoIcon";
import { Link } from "react-router-dom";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";
import MyCalendar from "./Calendar";
import OurServicesSection from "./OurServicesSection";
import CostumerSaysSection from "./CostumerSaysSection";
import ContactUsSection from "../ContactUs/ContactUsSection";
import MapSection from "../ContactUs/MapSection";
import FAQ from "../HomePage/FAQ";

function AgritourismPage() {
  return (
    <div className="agritourism">
      <div className="agritourism-wrap">
        <div className="agritourism-swiper">
          <AgritourismSwiper />
          <div className="swiper-body">
            <p className="swiper-body__subtitle">Agritourism</p>
            <h1 className="swiper-body__title">
              Take a break — fresh air, fresh fruit, and real farm experiences
              await
            </h1>
          </div>
        </div>

        <AgritourismSection />

        <div className="our-services">
          <div className="container">
            <div className="our-services__wrap">
              <h1 className="our-services__title">Our Services</h1>
              <OurServicesSection />
            </div>
          </div>
        </div>

        <div className="container">
          <div className="upick-service">
            <div className="upick-service__left">
              <h1 className="left-title">u-pick service</h1>
              <p className="left-subtitle">
                There’s something unforgettable about picking your own fruit —
                feeling the sun on your back, breathing in the scent of ripe
                berries, and tasting the sweetness straight from the field.
                Our U-Pick service invites you to become part of the harvest,
                whether it’s raspberries, strawberries, figs, or pomegranates,
                depending on the season. <br />
                Perfect for families, friends, or solo adventurers, it’s an
                experience that blends fun with a deeper connection to where
                your food comes from. Wander through our orchards and berry
                rows, guided by our team, and fill your basket with the freshest
                produce of the day. And when your hands (and hearts) are full,
                relax at our farm café with a refreshing drink or a homemade
                treat — the perfect ending to a day spent in nature’s embrace.
              </p>
            </div>
            <div className="upick-service__right">
              <img className="right-img" src="/upickservice.png" alt="img" />
            </div>
          </div>
        </div>

        <div className="upick-works">
          <div className="container">
            <div className="upick-works-wrap">
              <div className="upick-works-left">
                <img className="left-img" src="/upickworks.jpg" alt="img" />
                <button className="play-btn">
                  <p className="btn-p">
                    <PlayVideoIcon color="#1a1a1a" width="30px" height="40px" />
                  </p>
                </button>
              </div>
              <div className="upick-works-right">
                <h1 className="right-title">How our U-Pick service works?</h1>
                <div className="step-one steps">
                  <div className="step-one-left">
                    <h1 className="step-one-number">01</h1>
                  </div>
                  <div className="step-one-content">
                    <h3 className="title">Step One</h3>
                    <p className="subtitle">
                      Book tickets online! We can become incredibly busy and
                      cannot allow entry to the farm without a pre-booked ticket
                      if we are fully booked.
                    </p>
                  </div>
                </div>
                <div className="step-two steps">
                  <div className="step-two-left">
                    <h1 className="step-two-number">02</h1>
                  </div>
                  <div className="step-two-content">
                    <h3 className="title">Step Two</h3>
                    <p className="subtitle">
                      Arrive at Fruit Master Consulting for your booked time,
                      head to our admissions kiosk and our team will provide
                      punnets for your fruit. (Please note if you plan to bring
                      your own containers these must be weighed at admissions
                      before entering the field). Large bags are not allowed
                      into our Pick Your Own fields.
                    </p>
                  </div>
                </div>
                <div className="step-three steps">
                  <div className="step-three-left">
                    <h1 className="step-three-number">03</h1>
                  </div>
                  <div className="step-three-content">
                    <h3 className="title">Step Three</h3>
                    <p className="subtitle">
                      Follow directions from our field stewards to our fruit
                      ready to pick. Please harvest different types of fruit in
                      separate punnets
                    </p>
                  </div>
                </div>
                <div className="step-four steps">
                  <div className="step-four-left">
                    <h1 className="step-four-number">04</h1>
                  </div>
                  <div className="step-four-content">
                    <h3 className="title">Step Four</h3>
                    <p className="subtitle">
                      Once finished, head back to our Farm Shop so your fruit
                      can be weighed. All fruit picked must be paid for.
                    </p>
                  </div>
                </div>
                <div className="step-five steps">
                  <div className="step-five-left">
                    <h1 className="step-five-number">05</h1>
                  </div>
                  <div className="step-five-content">
                    <h3 className="title">Step Five</h3>
                    <p className="subtitle">Take your fruit home to enjoy!</p>
                  </div>
                </div>
                <Link to="#" className="booknow_btn">
                  Book Now
                  <span className="booknow_icon">
                    <FooterArrowIcon color="white" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="no-our-services" style={{ margin: "100px 0" }}>
          <div className="container">
            <OurServicesSection />
          </div>
        </div>

        <div className="container">
          <MyCalendar />
        </div>

        <CostumerSaysSection />

        <div className="container" style={{ margin: "100px auto" }}>
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default AgritourismPage;
