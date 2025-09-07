import React from "react";
import { Link } from "react-router-dom";
import HomeIcon from "../../assets/icons/HomeIcon";

function Education() {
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
                <p className="show-linkname">Education</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="water_wrap">
          <div className="water">
            <h1 className="asd">Education</h1>
            <p>
              At Fruit Master Consulting, education is at the heart of our
              vision for a more sustainable future. Our demonstration farm in
              the rural heartland of Syrdarya is designed as a multi-purpose
              space that combines sustainable agriculture, eco-tourism,
              agro-tourism, and cultural exchange. It serves as a living example
              of how farming, community, and the environment can coexist in
              balance.
            </p>
            <p>
              Our mission is to inspire and educate visitors and local
              communities on key topics such as:
            </p>
            <p>· Environmental protection and technologies,</p>
            <p>· Sustainable and regenerative farming methods,</p>
            <p>· Alternative health and self-sufficiency,</p>
            <p>· Progressive educational tools for a changing world.</p>
            <p>
              Through close cooperation with teachers, experts, and partners, as
              well as sharing our own practical experience, we
              provide horizon-opening opportunities for learning and awareness.
            </p>
            <p>
              Our holistic approach means working with nature, recognizing our
              interdependence, and acting today to shape a better tomorrow. By
              linking the global agricultural dialogue with the rich heritage
              and landscapes of Uzbekistan, we aim to act as a lighthouse of
              sustainable practices, connecting rural people with the wider
              world.
            </p>
            <p>
              For more information, please contact us at info@master-fruit.com 
            </p>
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

export default Education;
