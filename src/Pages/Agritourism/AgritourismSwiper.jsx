import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

function AgritourismSwiper() {
  return (
    <>
      <Swiper
        modules={[Autoplay]}
        loop={true}
        speed={4000}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        className="mySwiper"
      >
        <SwiperSlide className="dashboardswiper-slide">
          <img className="swiper-img" src="/agritourismswiper.png" alt="img" />
        </SwiperSlide>
        <SwiperSlide className="dashboardswiper-slide">
          <img className="swiper-img" src="/agritourismswiper.png" alt="img" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}

export default AgritourismSwiper;
