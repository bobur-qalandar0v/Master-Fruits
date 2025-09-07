import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

function DashboardSwiper() {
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
          <img className="swiper-img" src="/swiperimg.jpg" alt="img" />
        </SwiperSlide>
        <SwiperSlide className="dashboardswiper-slide">
          <img className="swiper-img" src="/swiperimg.jpg" alt="img" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}

export default DashboardSwiper;
