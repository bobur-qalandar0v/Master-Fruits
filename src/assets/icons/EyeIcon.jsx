import * as React from "react";
const EyeIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={15}
    fill="none"
    {...props}
  >
    <path
      stroke="#1A1A1A"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M1.667 7.5S4.697 1.667 10 1.667c5.303 0 8.333 5.833 8.333 5.833s-3.03 5.833-8.333 5.833c-5.303 0-8.333-5.833-8.333-5.833Z"
    />
    <path
      stroke="#1A1A1A"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5v0Z"
    />
  </svg>
);
export default EyeIcon;
