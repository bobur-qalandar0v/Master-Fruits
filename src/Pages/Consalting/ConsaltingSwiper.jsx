import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ourteam } from "../../constants/data";
import PrevIcon from "../../assets/icons/PrevIcon";
import NextIcon from "../../assets/icons/NextIcon";

const ConsultingSwiper = () => {
  return (
    <>
      <Swiper
        className="our-team-swiper"
        modules={[Navigation]}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        slidesPerView={4}
        watchSlidesProgress={true}
        spaceBetween={40}
      >
        {ourteam.map((item, idx) => (
          <SwiperSlide key={idx} className="our-team-swiperslide">
            <div className="card">
              <img className="card-img" src={item.img} alt={item.name} />
              <div className="content-wrap">
                <h3 className="card-title">{item.name}</h3>
                <p className="card-subtitle">{item.role}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button className="custom-prev">
        <PrevIcon style={{ transform: "rotate(180deg)" }} />
      </button>
      <button className="custom-next">
        <NextIcon />
      </button>
    </>
  );
};

export default ConsultingSwiper;
