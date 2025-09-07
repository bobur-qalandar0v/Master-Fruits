import * as React from "react";
const FoodIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}
  >
    <path
      stroke="#B3B3B3"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="m16.159 10.675-5.975 5.975a1.667 1.667 0 0 1-2.359 0L.667 9.5V1.167H9l7.159 7.158a1.667 1.667 0 0 1 0 2.35v0Z"
    />
    <path
      stroke="#B3B3B3"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M4.834 5.333h.008"
    />
  </svg>
);
export default FoodIcon;
