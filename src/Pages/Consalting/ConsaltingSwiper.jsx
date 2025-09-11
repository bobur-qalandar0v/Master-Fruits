import React from "react";
import { ourteam } from "../../constants/data";

const ConsultingSwiper = () => {
  return (
    <>
      {ourteam.map((item) => (
        <div className="our-team-item">
          <div className="team-left">
            <img src={item.img} alt="img" />
          </div>
          <div className="team-right">
            <h2 className="team-name">{item.name}</h2>
            <p className="team-job">{item.role}</p>
          </div>
        </div>
      ))}
    </>
  );
};

export default ConsultingSwiper;
