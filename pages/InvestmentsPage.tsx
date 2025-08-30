
import React, { useState, useEffect } from 'react';
import { User, InvestmentPackage, AppData, TransactionType, Investment } from '../types';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components/common/PageWrapper';
import { Header } from '../components/common/Header';
import { EmptyInvestments } from '../components/icons/EmptyInvestments';

interface InvestmentsPageProps {
  currentUser: User;
  appData: AppData;
  setAppData: React.Dispatch<React.SetStateAction<AppData>>;
  goBack: () => void;
}

const formatCurrency = (amount: number) => {
  return amount.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });
};

const InvestmentPackageCard: React.FC<{
  pkg: InvestmentPackage;
  onInvest: (pkg: InvestmentPackage) => void;
  userBalance: number;
}> = ({ pkg, onInvest, userBalance }) => {
  const canInvest = userBalance >= pkg.minAmount;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-sm"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-text-light dark:text-text-dark">{pkg.name}</h3>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Mínimo: {formatCurrency(pkg.minAmount)}</p>
        </div>
        <div className={`text-lg font-bold ${pkg.profitability > 0 ? 'text-green-500' : 'text-red-500'}`}>
          {pkg.profitability.toFixed(2)}%
        </div>
      </div>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => onInvest(pkg)}
        disabled={!canInvest}
        className="w-full mt-4 py-2 text-white bg-primary-light dark:bg-primary-dark rounded-lg font-semibold text-sm disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
      >
        Invertir
      </motion.button>
    </motion.div>
  );
};

const MyInvestmentCard: React.FC<{ 
  investment: Investment, 
  currentPackage: InvestmentPackage | undefined 
}> = ({ investment, currentPackage }) => {
    if (!currentPackage) return null;
    
    const profit = investment.amount * ((currentPackage.profitability - investment.initialProfitability) / 100);
    const profitColor = profit >= 0 ? 'text-green-500' : 'text-red-500';

    return (
        <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-sm">
            <h3 className="font-bold text-text-light dark:text-text-dark">{currentPackage.name}</h3>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Invertido: {formatCurrency(investment.amount)}</p>
            <p className={`text-lg font-bold ${profitColor}`}>
                {profit >= 0 ? '+' : ''}{formatCurrency(profit)}
            </p>
            <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                Rentabilidad actual: {currentPackage.profitability.toFixed(2)}%
            </p>
        </div>
    );
};


export const InvestmentsPage: React.FC<InvestmentsPageProps> = ({ currentUser, appData, setAppData, goBack }) => {
  const [activeTab, setActiveTab] = useState('packages');
  const [dynamicPackages, setDynamicPackages] = useState<InvestmentPackage[]>(appData.investmentPackages);

  useEffect(() => {
    const interval = setInterval(() => {
      setDynamicPackages(prevPackages =>
        prevPackages.map(pkg => {
          if (pkg.type === 'Variable') {
            const change = (Math.random() - 0.5) * 0.1;
            return { ...pkg, profitability: Math.max(0, pkg.profitability + change) };
          }
          return pkg;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  
  const handleInvest = (pkg: InvestmentPackage) => {
    const amountToInvest = pkg.minAmount;
    if (currentUser.balance < amountToInvest) {
        alert("Saldo insuficiente");
        return;
    }

    const newInvestment: Investment = {
        id: `inv${Date.now()}`,
        packageId: pkg.id,
        amount: amountToInvest,
        startDate: new Date().toISOString(),
        initialProfitability: pkg.profitability,
    };

    const newTransaction = {
        id: `t${Date.now()}`,
        type: TransactionType.INVESTMENT,
        amount: amountToInvest,
        date: new Date().toISOString(),
        description: `Inversión en ${pkg.name}`
    };

    const updatedUsers = appData.users.map(u => {
        if (u.id === currentUser.id) {
            return {
                ...u,
                balance: u.balance - amountToInvest,
                investments: [...u.investments, newInvestment],
                transactions: [...u.transactions, newTransaction]
            };
        }
        return u;
    });
    
    setAppData({ ...appData, users: updatedUsers });
    setActiveTab('myInvestments');
  };

  return (
    <>
      <Header title="Inversiones" onBack={goBack} />
      <PageWrapper>
        <div className="flex border-b border-border-light dark:border-border-dark mb-4 -mt-4">
          <TabButton label="Paquetes" activeTab={activeTab} setActiveTab={setActiveTab} tabName="packages" />
          <TabButton label="Mis Inversiones" activeTab={activeTab} setActiveTab={setActiveTab} tabName="myInvestments" />
        </div>

        {activeTab === 'packages' && (
          <div className="space-y-4">
            {dynamicPackages.map(pkg => (
              <InvestmentPackageCard key={pkg.id} pkg={pkg} onInvest={handleInvest} userBalance={currentUser.balance} />
            ))}
          </div>
        )}
        
        {activeTab === 'myInvestments' && (
          <div className="space-y-4">
              {currentUser.investments.length > 0 ? (
                   currentUser.investments.map(inv => {
                      const currentPackage = dynamicPackages.find(p => p.id === inv.packageId);
                      return <MyInvestmentCard key={inv.id} investment={inv} currentPackage={currentPackage} />
                  })
              ) : (
                  <div className="flex flex-col items-center justify-center text-center text-text-secondary-light dark:text-text-secondary-dark pt-16">
                    <EmptyInvestments className="w-40 h-auto" />
                    <p className="mt-4">Aquí verás tus inversiones activas.</p>
                  </div>
              )}
          </div>
        )}
      </PageWrapper>
    </>
  );
};

const TabButton: React.FC<{ label: string; activeTab: string; tabName: string; setActiveTab: (name: string) => void; }> = ({ label, activeTab, tabName, setActiveTab }) => (
  <button
    onClick={() => setActiveTab(tabName)}
    className={`px-4 py-2 font-semibold text-lg relative transition-colors ${
      activeTab === tabName ? 'text-primary-light dark:text-primary-dark' : 'text-text-secondary-light dark:text-text-secondary-dark'
    }`}
  >
    {label}
    {activeTab === tabName && (
      <motion.div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-light dark:bg-primary-dark" layoutId="tab-underline" />
    )}
  </button>
);
