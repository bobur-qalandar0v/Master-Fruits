import React from "react";
import FooterEmailIcon from "../../assets/icons/FooterEmailIcon";
import FooterLocationIocn from "../../assets/icons/FooterLocationIcon";
import FooterPhoneIcon from "../../assets/icons/FooterPhoneIcon";
import TwitterIcon from "../../assets/icons/TwitterIcon";
import InstagramIcon from "../../assets/icons/InstagramIcon";
import YoutubeIcon from "../../assets/icons/YoutubeIcon";
import FaceBookIcon from "../../assets/icons/FaceBookIcon";
import FooterArrowIcon from "../../assets/icons/FooterArrowIcon";

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-wrap">
            <div className="footer-top">
              <div className="footer-logo">
                <a href="#">
                  <img
                    className="footer-logo-img"
                    src="./Logo.png"
                    alt="LOGO"
                  />
                </a>
                <p className="logo-text">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi
                  sit amet neque tortor.
                </p>
              </div>
              <div className="quick-link">
                <h2>Quick Links</h2>
                <div className="quicks-links">
                  <a href="#">Sustainability</a>
                  <a href="#">Blog</a>
                  <a href="#">About Us</a>
                  <a href="#">Contact Us</a>
                </div>
              </div>
              <div className="service-link">
                <h2>Services</h2>
                <div className="services-links">
                  <a href="#">Consulting</a>
                  <a href="#">Our farm</a>
                  <a href="#">Agritourism</a>
                  <a href="#">Online shop</a>
                </div>
              </div>
              <div className="contact-us">
                <h2>Contact Us</h2>
                <div className="contact-us-links">
                  <a className="contact-links" href="#">
                    <FooterEmailIcon />
                    hello@website.com
                  </a>
                  <a className="contact-links" href="#">
                    <span>
                      <FooterLocationIocn />
                    </span>
                    Riverside Building, County Hall, London SE1 7PB, United
                    Kingdom
                  </a>
                  <a className="contact-links" href="#">
                    <FooterPhoneIcon />
                    451-484-5939
                  </a>
                </div>
              </div>
              <div className="follow-us">
                <h2 className="title">Follow Us</h2>
                <div className="follow-us__icons">
                  <div className="icons-top">
                    <a href="#" className="twiter">
                      <TwitterIcon />
                    </a>
                    <a href="#" className="instagram">
                      <InstagramIcon />
                    </a>
                  </div>
                  <div className="icons-bottom">
                    <a href="#" className="facebook">
                      <FaceBookIcon />
                    </a>
                    <a href="#" className="youtube">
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
                    <FooterArrowIcon />
                  </div>
                </button>
              </div>
              <div className="bottom-content">
                <div className="bottom-left-content">
                  Copyright © 2025 Master Fruit . All Rights Reserved.
                </div>
                <div className="bottom-right-content">
                  <a className="bottom-links" href="#">
                    Terms & Conditions
                  </a>
                  <a className="bottom-links" href="#">
                    Privacy Policy
                  </a>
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
