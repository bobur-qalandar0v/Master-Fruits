import * as React from "react";
const Calendar = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={17}
    fill="none"
    {...props}
  >
    <path
      stroke="#2DA884"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.25 2.5H2.75A1.5 1.5 0 0 0 1.25 4v10.5a1.5 1.5 0 0 0 1.5 1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V4a1.5 1.5 0 0 0-1.5-1.5ZM11 1v3M5 1v3M1.25 7h13.5"
    />
  </svg>
);
export default Calendar;
