import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const data = [
  {
    name: "Shakhnoza Sayfudinova",
    role: "Founder & General Director",
    img: "/OurTeam1.jpg",
  },
  {
    name: "Umid Sayfudinov",
    role: "Executive Director & Agriculture advisor",
    img: "/OurTeam2.jpg",
  },
  {
    name: "Timothy Mitchell (USA)",
    role: "Consultant - Agriculture systems",
    img: "/OurTeamEmpty.png",
  },
  {
    name: "Ryan Andrews (USA)",
    role: "Controlled irrigation system engineer",
    img: "/OurTeamEmpty.png",
  },
];

const ConsultingSwiper = () => {
  return (
    <div className="my-swiper">
      {/* <Swiper
        modules={[Navigation]}
        navigation
        slidesPerView={4}
        slidesPerGroup={1}
        spaceBetween={20}
        loop={false}
      >
        {data.map((item, idx) => (
          <SwiperSlide key={idx}>
            <div className="card">
              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.role}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper> */}
    </div>
  );
};

export default ConsultingSwiper;
