import React from "react";
import FooterEmailIcon from "../../assets/icons/FooterEmailIcon";
import FooterLocationIocn from "../../assets/icons/FooterLocationIcon";
import FooterPhoneIcon from "../../assets/icons/FooterPhoneIcon";
import TwitterIcon from "../../assets/icons/TwitterIcon";
import InstagramIcon from "../../assets/icons/InstagramIcon";
import YoutubeIcon from "../../assets/icons/YoutubeIcon";
import FaceBookIcon from "../../assets/icons/FaceBookIcon";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-wrap">
            <div className="footer-top">
              <div className="footer-logo">
                <Link to="/">
                  <img className="footer-logo-img" src="/Logo.png" alt="LOGO" />
                </Link>
                <p className="logo-text">
                  “Fruit Master Consulting” is the commercial brand of “A Master
                  Fruit LLC”, under which the company conducts its business
                  activities and provides consulting services. 
                </p>
              </div>
              <div className="contact-us">
                <h2>Contact Us</h2>
                <div className="contact-us-links">
                  <a
                    href="mailto:info@master-fruit.com"
                    className="contact-links"
                  >
                    <FooterEmailIcon />
                    hello@website.com
                  </a>
                  <a
                    href="https://maps.google.com/maps?ll=7.450925,80.63395&z=16&t=m&hl=en&gl=US&mapclient=embed&q=Alayaya%20Matale%20Sri%20Lanka"
                    className="contact-links"
                  >
                    <span>
                      <FooterLocationIocn />
                    </span>
                    Pakhtakor village, Mirzabad district, Syrdarya region,
                    Uzbekistan 120903
                  </a>
                  <a href="tel:+998 97 733 56 05" className="contact-links">
                    <FooterPhoneIcon />
                    +998 97 733 56 05
                    <br />
                    +998 97 588 56 05
                  </a>
                </div>
              </div>
              <div className="quick-link">
                <h2>Quick Links</h2>
                <div className="quicks-links">
                  <Link to="/sustainability">Sustainability</Link>
                  <Link to="/blog">Blog</Link>
                  <Link to="/about-us">About Us</Link>
                  <Link to="/contact-us">Contact Us</Link>
                </div>
              </div>
              <div className="more-link">
                <h2>Services</h2>
                <div className="more-links">
                  <Link to="/company">Company</Link>
                  <Link to="/development-programms">Development Programs</Link>
                  <Link to="/education">Education</Link>
                  <Link to="/volunteer">Volunteer & Internships</Link>
                </div>
              </div>
              <div className="follow-us">
                <h2 className="title">Follow Us</h2>
                <div className="follow-us__icons">
                  <div className="icons-top">
                    <a className="twiter">
                      <TwitterIcon />
                    </a>
                    <a className="instagram">
                      <InstagramIcon />
                    </a>
                  </div>
                  <div className="icons-bottom">
                    <a className="facebook">
                      <FaceBookIcon />
                    </a>
                    <a className="youtube">
                      <YoutubeIcon />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <div className="line">
                <button className="arrow-btn">
                  <div className="btn-icon">
                    <FooterArrowIcon color="white" />
                  </div>
                </button>
              </div>
              <div className="bottom-content">
                <div className="bottom-left-content">
                  Copyright © 2025 Master Fruit . All Rights Reserved.
                </div>
                <div className="bottom-right-content">
                  <Link to="/terms-of-services" className="bottom-links">
                    Terms & Conditions
                  </Link>
                  <Link to="/privacy-policy" className="bottom-links">
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
