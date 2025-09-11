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
        </div>
      </div>
    </>
  );
}

export default VideoCorusel;
