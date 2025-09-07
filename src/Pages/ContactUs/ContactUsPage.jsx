import React from "react";
import MapSection from "./MapSection";
import HomeIcon from "../../assets/icons/HomeIcon";

function ContactUsPage() {
  return (
    <main className="main">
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
                <p className="show-linkname">Contact us</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="main-wrap">
          {/* Left Content */}
          <div className="left-content">
            {/* Location */}
            <div className="location-content">
              <div className="location-icon">
                {/* Location SVG */}
                <svg
                  width="34"
                  height="45"
                  viewBox="0 0 34 45"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.65625 43.2188H31.3438"
                    stroke="#2DA884"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 24.0938C18.6908 24.0938 20.3123 23.4221 21.5078 22.2266C22.7033 21.031 23.375 19.4095 23.375 17.7188C23.375 16.028 22.7033 14.4065 21.5078 13.2109C20.3123 12.0154 18.6908 11.3438 17 11.3438C15.3092 11.3438 13.6877 12.0154 12.4922 13.2109C11.2966 14.4065 10.625 16.028 10.625 17.7188C10.625 19.4095 11.2966 21.031 12.4922 22.2266C13.6877 23.4221 15.3092 24.0938 17 24.0938Z"
                    stroke="#2DA884"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M32.9375 17.7188C32.9375 32.0625 17 43.2188 17 43.2188C17 43.2188 1.0625 32.0625 1.0625 17.7188C1.0625 13.4919 2.74162 9.4381 5.73049 6.44924C8.71935 3.46037 12.7731 1.78125 17 1.78125C21.2269 1.78125 25.2807 3.46037 28.2695 6.44924C31.2584 9.4381 32.9375 13.4919 32.9375 17.7188Z"
                    stroke="#2DA884"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="location-name">
                Pakhtakor village, Dehkanabad, Mirzabad district, Syrdarya
                region
              </div>
            </div>

            {/* Email */}
            <div className="email-content">
              <div className="email-icon">
                {/* Email SVG */}
                <svg
                  width="52"
                  height="51"
                  viewBox="0 0 52 51"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0)">
                    <path
                      d="M48.95 5.9498H3.05C1.64172 5.9498 0.5 7.09142 0.5 8.4998V42.4998C0.5 43.908 1.64162 45.0498 3.05 45.0498H48.95C50.3583 45.0498 51.5 43.9081 51.5 42.4998V8.4998C51.5 7.09152 50.3584 5.9498 48.95 5.9498ZM49.8 42.4999C49.8 42.9693 49.4195 43.3498 48.95 43.3498H3.05C2.58054 43.3498 2.20003 42.9693 2.20003 42.4999V8.4998C2.20003 8.03034 2.58054 7.64983 3.05 7.64983H48.95C49.4195 7.64983 49.8 8.03034 49.8 8.4998V42.4999Z"
                      fill="#2DA884"
                    />
                    <path
                      d="M47.3244 9.35311L27.0943 26.0218C26.4619 26.5535 25.5388 26.5535 24.9064 26.0218L5.29703 9.54884C5.06444 9.3536 4.74529 9.29722 4.45991 9.40102C4.17453 9.50481 3.96614 9.75304 3.91335 10.0522C3.86056 10.3513 3.97132 10.6558 4.20391 10.851L23.8134 27.3231C25.0773 28.3873 26.9236 28.3873 28.1876 27.3231L47.797 10.8511C47.9697 10.7062 48.0777 10.4986 48.0973 10.274C48.1169 10.0494 48.0465 9.82615 47.9014 9.65353C47.7566 9.4807 47.549 9.37273 47.3244 9.35311Z"
                      fill="#2DA884"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0">
                      <rect
                        width="51"
                        height="51"
                        fill="white"
                        transform="translate(0.5)"
                      />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="email-name">info@master-fruit.com</div>
            </div>

            {/* Phone */}
            <div className="phone-number-content">
              <div className="phone-icon">
                {/* Phone SVG */}
                <svg
                  width="52"
                  height="51"
                  viewBox="0 0 52 51"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M31.9824 7.242C34.9244 8.03327 37.6069 9.58366 39.7611 11.7379C41.9154 13.8921 43.4658 16.5746 44.257 19.5166"
                    stroke="#2DA884"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M30.1865 13.95C31.9513 14.4248 33.5604 15.3549 34.8527 16.6472C36.145 17.9395 37.0751 19.5486 37.5499 21.3134"
                    stroke="#2DA884"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17.4625 25.6413C19.2621 29.3218 22.2449 32.2917 25.933 34.0755C26.2031 34.2034 26.5018 34.2587 26.7998 34.2359C27.0977 34.213 27.3846 34.1129 27.632 33.9453L33.0639 30.3252C33.3038 30.165 33.5799 30.0672 33.8671 30.0405C34.1544 30.0139 34.4437 30.0592 34.709 30.1725L44.8699 34.5284C45.215 34.675 45.5032 34.9298 45.691 35.2544C45.8788 35.579 45.9561 35.9558 45.9112 36.328C45.5895 38.8409 44.3631 41.1504 42.4616 42.8242C40.56 44.498 38.1135 45.4214 35.5802 45.4216C27.7558 45.4216 20.2518 42.3134 14.7191 36.7807C9.18637 31.248 6.07813 23.744 6.07812 15.9195C6.07836 13.3864 7.00185 10.9402 8.67571 9.0389C10.3496 7.1376 12.659 5.91156 15.1717 5.59033C15.544 5.54543 15.9208 5.6227 16.2454 5.81049C16.5699 5.99829 16.8247 6.28645 16.9713 6.63158L21.3307 16.8011C21.4428 17.0639 21.4883 17.3503 21.4632 17.6348C21.4381 17.9194 21.3431 18.1934 21.1867 18.4324L17.577 23.9476C17.4132 24.1959 17.3165 24.4825 17.2964 24.7794C17.2764 25.0762 17.3336 25.3732 17.4625 25.6413Z"
                    stroke="#2DA884"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="phone-numbers__wrap">
                <p className="numbers">+99897 7335605</p>
                <p className="numbers">+99897 5885605</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="right-content">
            <div className="right-header">
              <h2 className="right-title">Contact Us</h2>
              <p className="right-subtitle">
                Feel free to contact us anytime. We will get back to you as soon
                as we can!
              </p>
            </div>
            <div className="right-main">
              <form>
                <div className="form-wrap">
                  <div className="inputs-wrap">
                    <div className="top-inputs">
                      <input
                        className="name-input"
                        type="text"
                        placeholder="Name"
                      />
                      <input
                        className="email-input"
                        type="email"
                        placeholder="Email"
                      />
                    </div>
                    <textarea
                      className="textarea-input"
                      placeholder="Your Message"
                    ></textarea>
                  </div>
                  <div className="submit-button__wrap">
                    <button type="submit" className="submit-btn">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <MapSection />
    </main>
  );
}

export default ContactUsPage;
