
import React from 'react';

export const EmptyHistory: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" fillRule="evenodd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path className="stroke-current text-border-light dark:text-border-dark" d="M25 15h50v60H25z" transform="rotate(-10 50 45)"/>
      <path className="stroke-current text-primary-light dark:text-primary-dark" d="M35 5h30v70H35z" />
      <path className="stroke-current text-text-secondary-light dark:text-text-secondary-dark" d="M45 20h10M45 30h10M45 40h10M45 50h10M45 60h10" />
    </g>
    <text x="50" y="50" fontFamily="Arial" fontSize="8" fill="currentColor" textAnchor="middle" className="text-text-secondary-light dark:text-text-secondary-dark" transform="translate(0 25)">Sin movimientos</text>
  </svg>
);
