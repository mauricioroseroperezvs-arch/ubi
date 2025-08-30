
import React, { useState, useCallback } from 'react';
import { User, Page } from '../types';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownLeft, TrendingUp, History, PiggyBank } from 'lucide-react';
import { getFinancialAdvice } from '../services/geminiService';
import { PageWrapper } from '../components/common/PageWrapper';
import { UbiPayCardLogo } from '../components/icons/UbiPayCardLogo';

interface DashboardPageProps {
  user: User;
  setPage: (page: Page) => void;
}

const formatCurrency = (amount: number) => {
  return amount.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });
};

const QuickActionButton: React.FC<{ icon: React.ElementType, label: string, onClick: () => void }> = ({ icon: Icon, label, onClick }) => (
    <motion.div whileTap={{ scale: 0.95 }} className="flex flex-col items-center space-y-2" onClick={onClick}>
        <button className="flex items-center justify-center w-16 h-16 bg-card-light dark:bg-card-dark rounded-full shadow-sm hover:shadow-md transition-shadow">
            <Icon className="w-7 h-7 text-primary-light dark:text-primary-dark" />
        </button>
        <span className="text-sm font-medium text-text-light dark:text-text-dark">{label}</span>
    </motion.div>
);

const FinancialAdvisor: React.FC<{user: User}> = ({ user }) => {
    const [advice, setAdvice] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGetAdvice = useCallback(async () => {
        setIsLoading(true);
        setAdvice('');
        const newAdvice = await getFinancialAdvice(user);
        setAdvice(newAdvice);
        setIsLoading(false);
    }, [user]);

    return (
        <div className="mt-8 p-4 bg-secondary-light dark:bg-secondary-dark rounded-2xl">
            <h3 className="font-bold text-lg text-primary-light dark:text-primary-dark mb-2">Consejero IA</h3>
            {isLoading && <p className="text-text-secondary-light dark:text-text-secondary-dark animate-pulse">Pensando...</p>}
            {advice && <p className="text-text-light dark:text-text-dark">{advice}</p>}
            {!advice && !isLoading && <p className="text-text-secondary-light dark:text-text-secondary-dark">Obtén un consejo rápido sobre tus finanzas.</p>}
            <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={handleGetAdvice} 
                disabled={isLoading}
                className="mt-3 px-4 py-2 bg-primary-light dark:bg-primary-dark text-white rounded-lg font-semibold text-sm disabled:opacity-50"
            >
                {isLoading ? 'Generando...' : 'Obtener Consejo'}
            </motion.button>
        </div>
    );
};


export const DashboardPage: React.FC<DashboardPageProps> = ({ user, setPage }) => {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <PageWrapper>
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-light dark:text-text-dark">Hola, {user.name.split(' ')[0]}</h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark">Bienvenido a UbiPay</p>
        </div>
        <motion.button whileTap={{scale: 0.9}} onClick={() => setPage(Page.PROFILE)}>
          <img src={user.profilePicture} alt="Perfil" className="w-12 h-12 rounded-full border-2 border-primary-light dark:border-primary-dark" />
        </motion.button>
      </header>
      
      <motion.div
        layout
        className="relative w-full aspect-[1.586] bg-gradient-to-br from-primary-light to-purple-700 dark:from-primary-dark dark:to-purple-900 rounded-2xl shadow-lg p-6 flex flex-col justify-between text-white overflow-hidden"
      >
        <div className="flex justify-between items-start">
            <UbiPayCardLogo className="w-24 h-auto" />
             <button onClick={() => setShowBalance(!showBalance)} className="focus:outline-none z-10 p-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={showBalance ? "M15 12a3 3 0 11-6 0 3 3 0 016 0z" : "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"} />
                </svg>
            </button>
        </div>
        <div>
            <span className="text-sm text-white/80">Saldo disponible</span>
            <div className="mt-1 text-4xl font-bold tracking-wider">
              {showBalance ? formatCurrency(user.balance) : '••••••••'}
            </div>
        </div>
      </motion.div>

      <div className="mt-8 grid grid-cols-5 gap-2 md:gap-4">
        <QuickActionButton icon={ArrowUpRight} label="Enviar" onClick={() => setPage(Page.SEND)} />
        <QuickActionButton icon={ArrowDownLeft} label="Recibir" onClick={() => setPage(Page.RECEIVE)} />
        <QuickActionButton icon={TrendingUp} label="Invertir" onClick={() => setPage(Page.INVEST)} />
        <QuickActionButton icon={History} label="Historial" onClick={() => setPage(Page.HISTORY)} />
        <QuickActionButton icon={PiggyBank} label="Ahorros" onClick={() => setPage(Page.SAVINGS)} />
      </div>

      <FinancialAdvisor user={user} />
    </PageWrapper>
  );
};