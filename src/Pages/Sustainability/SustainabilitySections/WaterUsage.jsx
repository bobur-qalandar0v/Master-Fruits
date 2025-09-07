import React from "react";
import VideoCorusel from "../../HomePage/VideoCorusel";

function WaterUsage() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Water Usage</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="water">
          <h1>Water Usage</h1>
          <p>
            At Fruit Master Consulting, we recognize that irrigated agriculture
            plays a vital role in securing the nation's food supply, especially
            in climate-sensitive regions. While we benefit from proximity to the
            Syrdarya River, we are deeply committed to sustainable water
            management to safeguard this critical resource for future
            generations. Our approach combines cutting-edge technology, smart
            infrastructure, and strict regulatory compliance to maximize
            irrigation efficiency and crop performance.
          </p>
          <div className="water_item">
            <h3>Precision Irrigation Based on Data</h3>
            <p>
              We apply custom irrigation schedules tailored to each field's
              needs by continuously analyzing real-time weather data and soil
              moisture levels. Through historical trends and current
              environmental indicators, our agronomists and farm managers adjust
              irrigation hourly, daily, and monthly, ensuring each crop receives
              exactly the amount of water it requires—no more, no less.
            </p>
          </div>
          <div className="water_item">
            <h3>Efficient Systems and Equipment</h3>
            <p>
              Our fields are equipped with high-performance drip irrigation
              systems that drastically reduce water loss through evaporation and
              over-application. These systems are maintained meticulously and
              monitored 24/7 to identify and resolve leaks or inefficiencies as
              soon as they occur.
            </p>
          </div>
          <div className="water_item">
            <h3>Water Regulation and Accountability</h3>
            <p>
              Fruit Master Consulting operates under official irrigation permits
              issued by water monitoring authorities, specifying exact water
              usage allowances. We track every liter of water through digital
              meters and submit monthly usage reports to the regulatory body,
              reinforcing our dedication to transparent and lawful resource use.
            </p>
          </div>
          <div className="water_item">
            <h3>Smart Tools and Mulching Innovation</h3>
            <p>
              Our farm integrates advanced irrigation software and telemetry
              systems to optimize water delivery, ensuring crops thrive while
              conserving groundwater. Additionally, we employ mulching
              fabric across our orchards to retain soil moisture and reduce
              surface evaporation—extending the impact of each drop we use.
            </p>
          </div>
          <VideoCorusel />
          <p>
            As part of the KOICA–GGGI Green Rehabilitation Investment Project
            for Karakalpakstan, our team provided technical expertise and
            developed scalable green concept models that led to the installation
            of drip and overhead-hose reel irrigation systems across 400
            hectares in four districts of the Republic of Karakalpakstan. This
            milestone marks a major advancement in water-efficient agriculture
            for the region.
          </p>
          <p>
            In another groundbreaking initiative, through the Climate Smart Rice
            Cultivation Project implemented for GIZ Uzbekistan’s ECO-ARAL
            program, we successfully demonstrated that rice—a traditionally
            water-intensive crop—can be cultivated using drip irrigation with
            just 10,000 m³ of water per hectare, compared to the
            conventional 25,000–30,000 m³. This achievement not only challenged
            long-held assumptions about rice farming in Uzbekistan but also led
            to a government resolution endorsing and subsidizing drip irrigation
            in rice production, setting a precedent for climate-resilient
            agriculture nationwide.
          </p>
          <p>
            These successes reflect our ongoing mission to transform
            agricultural practices through innovation, sustainability, and
            policy influence.
          </p>
        </div>
      </div>
    </>
  );
}

export default WaterUsage;
