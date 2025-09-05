import React from "react";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";

function AgritourismSection() {
  return (
    <>
      <div className="agritourismsection-section">
        <div className="agritourismsection-container">
          <div className="agritourismsection-left">
            <h1 className="agritourismsection-title">Agritourism</h1>
            <p className="agritourismsection-content">
              Just two hours from Tashkent on the way to historic iconic cities
              like Samarkand, Bukhara and Khiva, our farm is a perfect for
              stopover travelers.  Stroll through 7 hectares of sustainable
              orchards, sip fresh coffee, pick your own fresh fruit, and
              recharge before your next adventure! In Uzbekistan, agritourism is
              still a new concept, often mistaken for eco-tours or
              community-based tourism. At Fruit Master Consulting, we bring it
              to life in its fullest form — inviting visitors to step directly
              into the rhythms of a working farm. Here, you don’t just observe
              agriculture; you become part of it. Relax at our fully
              functioning farm café, where local flavors meet warm hospitality.
              Join a retreat or guided farm tour for a deeper connection to the
              land. Experience the joy of U-Pick harvesting, perfect for
              families and friends. For schools and groups, our educational
              tours turn agriculture into an inspiring, hands-on lesson. And for
              those who love to cook, our gastronomy and culinary classes blend
              farm-fresh ingredients with regional recipes, creating a true
              taste of Uzbekistan.
              <br /> Whether you join us for a few unhurried hours or an entire
              day, every visit is a chance to slow down, breathe in the fresh
              country air, and immerse yourself in the charm of farm life — or
              simply pause for a refreshing drink and a taste of the countryside
            </p>
            <button className="read-more-btn">
              Read more{" "}
              <span className="read-more-icon">
                <FooterArrowIcon color="white" />
              </span>
            </button>
          </div>
        </div>
        <div className="agritourismsection-right">
          <img src="/aboutimg.jpg" alt="img" />
        </div>
      </div>
    </>
  );
}

export default AgritourismSection;
