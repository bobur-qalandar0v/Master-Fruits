import React from "react";
import { Link } from "react-router-dom";
import HomeIcon from "../../assets/icons/HomeIcon";

function Company() {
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
                <p className="show-linkname">Company</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="water_wrap">
          <div className="water">
            <h1 className="asd">Fruit Master Consulting</h1>
            <p>
              Fruit Master Consulting is the commercial brand of A Master Fruit
              LLC, created to drive innovation, expertise, and sustainable
              growth in the agri-food sector. We specialize in delivering
              tailored consulting services, technical support, and market
              insights to empower producers, processors, and exporters in
              building more competitive and resilient businesses.
            </p>
            <p>
              Rooted in our deep understanding of agriculture and international
              trade, we help companies unlock new opportunities by
              combining scientific knowledge, practical field experience,
              and strategic advisory services. Whether it is improving
              cultivation practices, introducing innovative technologies, or
              connecting to global markets, Fruit Master Consulting acts as a
              trusted partner at every stage of the value chain.
            </p>
            <p>
              Our mission is simple yet ambitious: to accelerate the global
              transition toward smarter, more resilient agriculture by providing
              expert advisory services and innovative solutions that create
              lasting, sustainable impact.
            </p>
            <p>
              With a strong network of partners, industry experts, and
              international organizations, Fruit Master Consulting supports
              projects that foster sustainability, efficiency, and long-term
              value creation for farmers, agribusinesses, and communities alike.
            </p>
          </div>
          <div className="water_left">
            <Link to="/company" className="company">
              Company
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

export default Company;
