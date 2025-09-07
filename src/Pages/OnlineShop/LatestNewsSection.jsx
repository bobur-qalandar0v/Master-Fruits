import React from "react";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";
import CostumerSaysSection from "../Agritourism/CostumerSaysSection";

function LatestNewsSection() {
  return (
    <>
      <div className="container">
        <div className="latest-news">
          <h1 className="latest-news-title">Latest News</h1>
          <div className="latest-news-cards">
            <div className="latest-news-item">
              <div className="item-img">
                <img src="/latestnews1.jpg" alt="img" />
                <div className="date">
                  <p className="number">23</p>
                  <p className="month">JAN</p>
                </div>
              </div>
              <div className="item-contents">
                <h3 className="item-title">
                  Curabitur porttitor orci eget neque accumsan venenatis.
                </h3>
                <p className="item-subtitle">
                  Nulla libero lorem, euismod venenatis nibh sed, sodales dictum
                  ex. Etiam nisi augue, malesuada et pulvinar at, posuere eu
                  neque.
                </p>
                <button className="item-readmore-btn">
                  Read More{" "}
                  <p>
                    <FooterArrowIcon color="#2DA884" />
                  </p>
                </button>
              </div>
            </div>
            <div className="latest-news-item">
              <div className="item-img">
                <img src="/latestnews2.jpg" alt="img" />
                <div className="date">
                  <p className="number">23</p>
                  <p className="month">JAN</p>
                </div>
              </div>
              <div className="item-contents">
                <h3 className="item-title">
                  Curabitur porttitor orci eget neque accumsan venenatis.
                </h3>
                <p className="item-subtitle">
                  Nulla libero lorem, euismod venenatis nibh sed, sodales dictum
                  ex. Etiam nisi augue, malesuada et pulvinar at, posuere eu
                  neque.
                </p>
                <button className="item-readmore-btn">
                  Read More{" "}
                  <p>
                    <FooterArrowIcon color="#2DA884" />
                  </p>
                </button>
              </div>
            </div>
            <div className="latest-news-item">
              <div className="item-img">
                <img src="/latestnews1.jpg" alt="img" />
                <div className="date">
                  <p className="number">23</p>
                  <p className="month">JAN</p>
                </div>
              </div>
              <div className="item-contents">
                <h3 className="item-title">
                  Curabitur porttitor orci eget neque accumsan venenatis.
                </h3>
                <p className="item-subtitle">
                  Nulla libero lorem, euismod venenatis nibh sed, sodales dictum
                  ex. Etiam nisi augue, malesuada et pulvinar at, posuere eu
                  neque.
                </p>
              </div>
              <button className="item-readmore-btn">
                Read More{" "}
                <p>
                  <FooterArrowIcon color="#2DA884" />
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LatestNewsSection;
