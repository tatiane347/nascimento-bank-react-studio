import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 4L8 14v16c0 15.2 10.2 28.5 24 32 13.8-3.5 24-16.8 24-32V14L32 4z"
      fill="#0B192C"
      stroke="#D4AF37"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M22 42V22h4.2l11.6 13.4V22H42v20h-4.2L26.2 28.6V42H22z"
      fill="#D4AF37"
    />
  </svg>
);
