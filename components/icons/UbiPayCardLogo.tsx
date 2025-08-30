
import React from 'react';

export const UbiPayCardLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
        <text
            x="0"
            y="30"
            fontFamily="Arial, sans-serif"
            fontSize="30"
            fontWeight="bold"
            fill="white"
            opacity="0.8"
        >
            UbiPay
        </text>
    </svg>
);
