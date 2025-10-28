
import React from 'react';

const BotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9.855 11.833a.75.75 0 1 0-1.21-1.002.75.75 0 0 0 1.21 1.002ZM14.145 11.833a.75.75 0 1 0-1.21-1.002.75.75 0 0 0 1.21 1.002ZM12 18a4.5 4.5 0 0 1-4.5-4.5h9a4.5 4.5 0 0 1-4.5 4.5Z"
      clipRule="evenodd"
    />
  </svg>
);

export default BotIcon;
