
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  title: string;
  onBack: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack }) => {
  return (
    <header className="flex items-center p-4 md:p-6">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onBack}
        className="mr-4 p-2 rounded-full hover:bg-secondary-light dark:hover:bg-secondary-dark transition-colors"
        aria-label="Volver"
      >
        <ArrowLeft className="h-6 w-6 text-text-light dark:text-text-dark" />
      </motion.button>
      <h1 className="text-2xl font-bold text-text-light dark:text-text-dark">{title}</h1>
    </header>
  );
};
