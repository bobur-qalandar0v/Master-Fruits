import React from "react";
import { Link } from "react-router-dom";
import HomeIcon from "../../assets/icons/HomeIcon";

function Pragramms() {
  return (
    <>
    <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <p style={{ display: "flex", alignItems: "center" }}>
                  <HomeIcon />
                </p>
                <p
                  style={{
                    fontSize: "20px",
                    color: "#666666",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {"> "}
                </p>
                <p className="show-linkname">Development Programms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="water_wrap">
          <div className="water">
            <h1 className="asd">Development & Research Cooperation</h1>
            <p>
              At Fruit Master Consulting, we place strong emphasis
              on development and research cooperation as a driver of smarter,
              more resilient agriculture in Uzbekistan and beyond. We believe
              that progress comes through collaboration, and we actively seek
              partnerships that allow us to exchange knowledge, implement
              innovative practices, and adapt international experiences to local
              realities.
            </p>
            <p>Our role is to bridge global expertise with local needs by:</p>
            <p>
              · Participating in development programmes that align with our
              mission,
            </p>
            <p>
              · Introducing and adapting good practices from other countries,
            </p>
            <p>
              · Collaborating with research institutions, universities,
              companies, and NGOs,
            </p>
            <p>
              · Supporting projects that create sustainable value for farmers,
              businesses, and communities.
            </p>
            <p>
              By engaging in joint initiatives, Fruit Master Consulting
              contributes to building a stronger, more innovative agricultural
              sector that benefits both people and the environment.
            </p>
            <p>For partnership opportunities, please contact us at:</p>
            <p>info@master-fruit.com </p>
          </div>
          <div className="water_left">
            <Link to={"/company"} className="company">
              <span>Company</span>
            </Link>
            <Link to={"/development-programms"} className="development">
              <span>Development Programs</span>
            </Link>

            <Link to={"/education"} className="education">
              <span>Education </span>
            </Link>
            <Link to={"/volunteer"} className="volun">
              <span>Volunteer & Internships</span>
            </Link>
            <div className="hr"></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Pragramms;
