
import React from 'react';

export const EmptyInvestments: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path className="stroke-current text-border-light dark:text-border-dark" d="M10,70 L90,70" />
            <path className="stroke-current text-border-light dark:text-border-dark" d="M10,10 L10,70" />
            <polyline className="stroke-current text-primary-light dark:text-primary-dark" points="20,60 35,40 50,50 65,30 80,45" />
            <circle className="stroke-current text-green-500 fill-current text-green-200 dark:text-green-700" cx="80" cy="45" r="3" />
        </g>
        <text x="50" y="75" fontFamily="Arial" fontSize="8" fill="currentColor" textAnchor="middle" className="text-text-secondary-light dark:text-text-secondary-dark">Aún no has invertido</text>
    </svg>
);
