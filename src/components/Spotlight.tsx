import React from 'react';

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export const Spotlight: React.FC<SpotlightProps> = ({
  className = '',
  fill = 'white',
}) => {
  return (
    <svg
      className={`animate-pulse pointer-events-none absolute z-[1] h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <circle cx="1894.5" cy="1421" r="1262" fill={fill} fillOpacity="0.15" />
      <circle cx="1894.5" cy="1421" r="840" fill={fill} fillOpacity="0.1" />
      <circle cx="1894.5" cy="1421" r="420" fill={fill} fillOpacity="0.05" />
    </svg>
  );
};
