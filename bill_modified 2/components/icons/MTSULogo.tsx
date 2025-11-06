import React from 'react';

export const MTSULogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <path 
        id="mt-logo-path" 
        d="M10 90V20h15L50 50 75 20h15v70H75V50L50 30 25 50v40z M120 90V40h-15V20h70v20h-15v50z" 
      />
    </defs>
    <use href="#mt-logo-path" stroke="#000" strokeWidth="12" strokeLinejoin="round" />
    <use href="#mt-logo-path" stroke="#FFF" strokeWidth="6" strokeLinejoin="round" />
    <use href="#mt-logo-path" fill="#007BFF" />
  </svg>
);