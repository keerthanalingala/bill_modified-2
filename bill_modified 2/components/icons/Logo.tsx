import React from "react";

export const Logo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="50" cy="50" r="48" fill="#1D4ED8" />
    <text
      x="50%"
      y="54%"
      textAnchor="middle"
      fontSize="32"
      fontWeight="bold"
      fill="white"
      fontFamily="Arial, sans-serif"
      dy=".3em"
    >
      W
    </text>
  </svg>
);
