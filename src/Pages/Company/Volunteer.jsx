import React from "react";
import { Link } from "react-router-dom";
import HomeIcon from "../../assets/icons/HomeIcon";

function Volunteer() {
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
                <p className="show-linkname">Volunteering & Internships</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="water_wrap">
          <div className="water">
            <h1 className="asd">Volunteering & Internships</h1>
            <p>
              At Fruit Master Consulting, we open our doors year-round
              to volunteers and interns from Uzbekistan and around the world.
              Their support is invaluable — bringing fresh energy, new
              perspectives, and creative ideas that enrich our work and help us
              grow.
            </p>
            <p>In return, we offer a once-in-a-lifetime experience:</p>
            <p>· Hands-on practice in sustainable fruit and berry farming,</p>
            <p>
              · The opportunity to work on a farm that respects nature and
              embraces sustainability,
            </p>
            <p>
              · Participation in diverse and unique activities that go beyond
              agriculture,
            </p>
            <p>
              · Immersive cultural exchange in one of the most fascinating
              regions of Uzbekistan.
            </p>
            <p>
              This mutual exchange not only contributes to meaningful projects
              but also creates lifelong friendships and connectionsthat last
              well beyond the volunteering or internship period.
            </p>
            <p>
              We are proud to be part of the Helpx global volunteering and
              internship network, where applicants can apply for volunteer
              opportunities with us.
            </p>

            <p>
              For internship applications, please contact us directly
              at info@master-fruit.com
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

export default Volunteer;
