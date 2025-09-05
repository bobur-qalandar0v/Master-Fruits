import * as React from "react";
const PlayVideoIcon = ({ props, color, width, height }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 21 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M0.471191 0V24L20.4712 12L0.471191 0Z" fill={color} />
  </svg>
);
export default PlayVideoIcon;
