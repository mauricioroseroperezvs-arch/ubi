
import React from 'react';

export const UbiPayLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#c084fc" />
        <stop offset="100%" stopColor="#8a2be2" />
      </linearGradient>
    </defs>
    <text
      x="10"
      y="40"
      fontFamily="Arial, sans-serif"
      fontSize="40"
      fontWeight="bold"
      fill="url(#logoGradient)"
    >
      UbiPay
    </text>
  </svg>
);
