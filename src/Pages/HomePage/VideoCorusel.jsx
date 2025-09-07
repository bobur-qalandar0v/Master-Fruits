import React, { useState } from "react";
import { slides } from "../../constants/data";
import PlayVideoIcon from "../../assets/icons/PlayVideoIcon";

function VideoCorusel() {
  const [current, setCurrent] = useState(0);
  const { thumbnail, title, subtitle } = slides[current];
  return (
    <>
      <div className="container">
        <div className="video-carousel">
          {/* <button className="arrow left" onClick={prevSlide}>
            &#8249;
          </button> */}

          <div
            className="video-slide"
            style={{ backgroundImage: `url(${thumbnail})` }}
          >
            <div className="overlay">
              <h2>{title}</h2>
              <p>{subtitle}</p>
              <button className="play-btn">
                <PlayVideoIcon color="white" width="20px" height="24px" />
              </button>
            </div>
          </div>

          {/* <button className="arrow right" onClick={nextSlide}>
            &#8250;
          </button> */}
        </div>
      </div>
    </>
  );
}

export default VideoCorusel;
