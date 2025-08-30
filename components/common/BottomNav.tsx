import React from 'react';
import { Page } from '../../types';
import { motion } from 'framer-motion';
import { Home, TrendingUp, History as HistoryIcon, User } from 'lucide-react';

interface BottomNavProps {
  activePage: Page;
  setPage: (page: Page) => void;
}

const navItems = [
  { page: Page.DASHBOARD, label: 'Inicio', icon: Home },
  { page: Page.INVEST, label: 'Invertir', icon: TrendingUp },
  { page: Page.HISTORY, label: 'Historial', icon: HistoryIcon },
  { page: Page.PROFILE, label: 'Perfil', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activePage, setPage }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card-light dark:bg-card-dark border-t border-border-light dark:border-border-dark md:hidden">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = activePage === item.page;
          return (
            <button
              key={item.label}
              onClick={() => setPage(item.page)}
              className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${
                isActive ? 'text-primary-light dark:text-primary-dark' : 'text-text-secondary-light dark:text-text-secondary-dark'
              }`}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs mt-1">{item.label}</span>
              {isActive && (
                <motion.div
                  className="absolute bottom-1 h-1 w-8 bg-primary-light dark:bg-primary-dark rounded-full"
                  layoutId="underline"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};