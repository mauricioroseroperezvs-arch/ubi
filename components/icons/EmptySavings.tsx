
import React from 'react';

export const EmptySavings: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path className="text-border-light dark:text-border-dark" d="M85,30 A15,15 0 0,0 70,15 H30 A15,15 0 0,0 15,30 V50 H85 Z" />
            <path className="text-primary-light dark:text-primary-dark" d="M15,50 a10,10 0 0,0 10,10 H75 a10,10 0 0,0 10,-10 V30" />
            <path className="text-primary-light dark:text-primary-dark" d="M50,25 V20" />
            <circle className="text-yellow-500" cx="60" cy="40" r="5" fill="currentColor" />
        </g>
        <text x="50" y="75" fontFamily="Arial" fontSize="8" fill="currentColor" textAnchor="middle" className="text-text-secondary-light dark:text-text-secondary-dark">Crea tu primera meta</text>
    </svg>
);