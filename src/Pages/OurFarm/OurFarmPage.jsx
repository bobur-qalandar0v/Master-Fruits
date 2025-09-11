import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AgritourismSwiper from "../Agritourism/AgritourismSwiper";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";
import { contents } from "../../constants/data";

function OurFarmPage() {
  const navigate = useNavigate();

  const [activeFruit, setActiveFruit] = useState("Raspberry");

  const handleShopNav = () => {
    navigate("/contact-us");
  };

  return (
    <>
      <div className="swiper-wrap">
        <AgritourismSwiper />
        <div className="swiper-body">
          <p className="swiper-body__subtitle">Agritourism</p>
          <h1 className="swiper-body__title">
            Take a break — fresh air, fresh fruit, and real farm experiences
            await
          </h1>
        </div>
      </div>
      <div className="farm_text-text">
        <div className="container">
          <div className="farm_text-wrap">
            {Object.keys(contents).map((fruit) => (
              <p
                key={fruit}
                onMouseEnter={() => setActiveFruit(fruit)}
                className={activeFruit === fruit ? "active" : ""}
              >
                {fruit}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="container">
        <div className="farm">
          <div className="farm_wrap">
            <div className="farm_text">
              <div className="farm_text-img">
                <img
                  src={contents[activeFruit].img}
                  alt={contents[activeFruit].title}
                />
              </div>
              <div className="mouseenter-text">
                <h1>{contents[activeFruit].title}</h1>
                <span>
                  Our two-hectare raspberry fields are home to the Polka variety
                  — sweet, everbearing berries harvested from mid-May to
                  mid-December. Fresh from the field or preserved as frozen
                  berries and custom-made jam, each product carries the taste of
                  our land and the care of our hands. We grow our berries with
                  deep care for the land and its water resources, safeguarding
                  biodiversity and following Integrated Pest Management (IPM)
                  strategies to minimize pesticide use. Explore our online
                  store to enjoy the harvest year-round.
                </span>
                {contents[activeFruit].title === "Farm Shop & Online Store" ||
                contents[activeFruit].title === "Agritourism" ? (
                  <button className="shopnow-btn">
                    Shop Now{" "}
                    <p className="shopnow-icon">
                      <FooterArrowIcon color="white" />
                    </p>
                  </button>
                ) : (
                  <div className="buttons">
                    <button
                      className="shopnow-btn"
                      onClick={() => handleShopNav()}
                    >
                      Shop Now{" "}
                      <p className="shopnow-icon">
                        <FooterArrowIcon color="white" />
                      </p>
                    </button>
                    <button className="recipe">Recipe</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="farm_gallery">
        <div className="container">
          <div className="farm_gallery-wrap">
            <div className="farm_gallery-item1">
              <img src="/Tree.png" alt="img" className="farm_gallery-img1" />
              <img src="/Tree1.png" alt="img" className="farm_gallery-img2" />
            </div>
            <div className="farm_gallery-item2">
              <img src="/Tree2.png" alt="img" className="farm_gallery-img3" />
              <div className="item2-right-wrap">
                <img src="/Qush.png" alt="img" className="farm_gallery-img4" />
                <img
                  src="/Qumliq.png"
                  alt="img"
                  className="farm_gallery-img5"
                />
              </div>
            </div>
            <div className="farm_gallery-item3">
              <img src="/Tog.png" alt="img" className="farm_gallery-img6" />
              <img src="/Tog1.png" alt="img" className="farm_gallery-img7 " />
            </div>
            <button className="button">
              View All{" "}
              <span
                className="read-more-icon"
                style={{ transform: "rotate(180deg)" }}
              >
                <FooterArrowIcon color="white" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default OurFarmPage;
