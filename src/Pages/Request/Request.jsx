import React from "react";

function Request() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Request</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="request-wrap">
          <h1 className="request-title">
            THANK YOU FOR YOUR INTEREST IN FRUIT MASTER CONSULTING
          </h1>
          <p className="request-subtitle">
            Please send us your contact information with the short description
            of your request. We will get back to you as soon as we can!
          </p>
          <form className="form">
            <div className="first-last-name">
              <input
                className="first__name-input request-input"
                type="text"
                placeholder="First name"
              />
              <input
                className="last__name-input request-input"
                type="text"
                placeholder="Last name"
              />
            </div>
            <div className="email-phone__input">
              <input
                className="emal__input request-input"
                type="text"
                placeholder="Email Address"
              />
              <input
                className="phone__input request-input"
                type="tel"
                placeholder="Phone Number"
              />
            </div>
            <div>
              <textarea
                className="textarea__input request-input"
                placeholder="Your Message"
              ></textarea>
            </div>
            <div className="submit-button__wrap">
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Request;
