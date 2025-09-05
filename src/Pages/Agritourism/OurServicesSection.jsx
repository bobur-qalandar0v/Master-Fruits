import React from "react";
import ReadMoreIcon from "../../assets/icons/ReadMoreIcon";

function OurServicesSection() {
  return (
    <>
      <div className="wrap__cards">
        <div className="wrap__item">
          <img
            className="wrap-img"
            src="/our-services1.png"
            alt="img"
          />
          <div className="wrap-content">
            <h2 className="content-title">Farm Cafe</h2>
            <p className="content-subtitle">
              Nestled in the heart of our orchards, the Farm Café is where the
              flavors of the land meet the warmth of rural hospitality. Whether
              you’re here for a farm tour, a weekend retreat, or simply passing
              by on your way to Samarkand, it’s the perfect place to pause,
              refresh, and connect.
            </p>
            <div className="content-btns">
              <button className="readmore-btn">
                Read more <ReadMoreIcon />
              </button>
              <button className="booknow-btn">Book Now</button>
            </div>
          </div>
        </div>
        <div className="wrap__item">
          <img
            className="wrap-img"
            src="/our-services2.png"
            alt="img"
          />
          <div className="wrap-content">
            <h2 className="content-title">Retreat or guided farm tour</h2>
            <p className="content-subtitle">
              Just a short two-hour drive from Tashkent and only minutes off the
              road to Samarkand, our farm is a refreshing stop for both local
              and international travelers. Whether you’re on a full-day
              excursion or pausing on your journey to one of Uzbekistan’s most
              iconic cities, our retreats and farm tours offer a unique window
              into the heart of
            </p>
            <div className="content-btns">
              <button className="readmore-btn">
                Read more <ReadMoreIcon />
              </button>
              <button className="booknow-btn">Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OurServicesSection;
