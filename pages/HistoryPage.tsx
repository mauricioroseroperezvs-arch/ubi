
import React, { useState, useMemo } from 'react';
import { User, Transaction, TransactionType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { PageWrapper } from '../components/common/PageWrapper';
import { Header } from '../components/common/Header';
import { ArrowUpCircle, ArrowDownCircle, DollarSign, PiggyBank } from 'lucide-react';
import { EmptyHistory } from '../components/icons/EmptyHistory';

interface HistoryPageProps {
  user: User;
  goBack: () => void;
}

const transactionIcons = {
  [TransactionType.INCOME]: <ArrowDownCircle className="w-6 h-6 text-green-500" />,
  [TransactionType.OUTCOME]: <ArrowUpCircle className="w-6 h-6 text-red-500" />,
  [TransactionType.INVESTMENT]: <DollarSign className="w-6 h-6 text-blue-500" />,
  [TransactionType.SAVING]: <PiggyBank className="w-6 h-6 text-purple-500" />,
};

const formatCurrency = (amount: number) => {
  return amount.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });
};

const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
  const isIncome = transaction.type === TransactionType.INCOME;
  const sign = transaction.type === TransactionType.OUTCOME || transaction.type === TransactionType.INVESTMENT || transaction.type === TransactionType.SAVING ? '-' : '+';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex items-center justify-between py-4"
    >
      <div className="flex items-center space-x-4">
        {transactionIcons[transaction.type]}
        <div>
          <p className="font-semibold text-text-light dark:text-text-dark">{transaction.description}</p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{new Date(transaction.date).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>
      <p className={`font-bold ${isIncome ? 'text-green-500' : 'text-text-light dark:text-text-dark'}`}>
        {sign}{formatCurrency(transaction.amount)}
      </p>
    </motion.div>
  );
};

export const HistoryPage: React.FC<HistoryPageProps> = ({ user, goBack }) => {
  const [filter, setFilter] = useState<TransactionType | 'ALL'>('ALL');
  
  const filteredTransactions = useMemo(() => {
    return user.transactions
      .filter(t => filter === 'ALL' || t.type === filter)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [user.transactions, filter]);
  
  const FilterButton: React.FC<{ label: string, type: TransactionType | 'ALL' }> = ({ label, type }) => (
    <button
      onClick={() => setFilter(type)}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
        filter === type
          ? 'bg-primary-light text-white dark:bg-primary-dark'
          : 'bg-card-light text-primary-light dark:bg-card-dark dark:text-primary-dark'
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <Header title="Historial" onBack={goBack} />
      <PageWrapper>
        <div className="flex space-x-2 overflow-x-auto pb-2 mb-2 -mt-4">
          <FilterButton label="Todos" type="ALL" />
          <FilterButton label="Ingresos" type={TransactionType.INCOME} />
          <FilterButton label="Egresos" type={TransactionType.OUTCOME} />
          <FilterButton label="Inversiones" type={TransactionType.INVESTMENT} />
          <FilterButton label="Ahorros" type={TransactionType.SAVING} />
        </div>

        <div className="divide-y divide-border-light dark:divide-border-dark">
          <AnimatePresence>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map(tx => <TransactionItem key={tx.id} transaction={tx} />)
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center text-center text-text-secondary-light dark:text-text-secondary-dark pt-16">
                <EmptyHistory className="w-40 h-auto" />
                <p className="mt-4">No hay transacciones para este filtro.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PageWrapper>
    </>
  );
};