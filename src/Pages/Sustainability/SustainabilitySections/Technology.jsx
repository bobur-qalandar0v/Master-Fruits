import React from "react";
import VideoCorusel from "../../HomePage/VideoCorusel";

function Technology() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Precision Technology</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="water">
          <h1>Precision Technology</h1>
          <h3>Responsible Water Stewardship Through Precision Technology</h3>
          <p>
            At Fruit Master Consulting, our commitment to sustainable
            agriculture is rooted in science, innovation, and stewardship. We
            believe that responsible water use starts with precision—which is
            why we have equipped our demonstration farm with a suite of
            cutting-edge technologies designed to optimize every drop.
          </p>
          <p>
            Our fields are managed using real-time soil moisture
            sensors, digital weather monitoring stations, automated
            water-metered drip irrigation, and remote field telemetry systems.
            These integrated tools allow us to analyze environmental data
            continuously, adjusting irrigation and field operations with
            pinpoint accuracy based on actual crop needs and weather forecasts.
          </p>
          <p>
            This approach minimizes water loss from over-irrigation and
            evaporation, reduces input waste, and helps maintain ideal growing
            conditions across all plots. By applying data-driven
            decision-making at each stage—from planting and nutrient scheduling
            to harvest—we ensure that productivity is maximized without
            compromising environmental sustainability.
          </p>
          <p>
            Our work showcases how precision agriculture is not just a tool for
            efficiency, but a cornerstone of climate-resilient farming. With
            every sensor, every data point, and every refined decision, we’re
            building a farming model that delivers high yields, protects natural
            resources, and sets a new standard for responsible water stewardship
            in agriculture.
          </p>

          <VideoCorusel />
        </div>
      </div>
    </>
  );
}

export default Technology;
