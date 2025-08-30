
import React, { useState } from 'react';
import { User, AppData, SavingGoal, TransactionType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { PageWrapper } from '../components/common/PageWrapper';
import { Header } from '../components/common/Header';
import { EmptySavings } from '../components/icons/EmptySavings';
import { Plus, Trash2 } from 'lucide-react';

interface SavingsPageProps {
  currentUser: User;
  appData: AppData;
  setAppData: React.Dispatch<React.SetStateAction<AppData>>;
  goBack: () => void;
}

const formatCurrency = (amount: number) => amount.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });

const SavingGoalCard: React.FC<{
    goal: SavingGoal;
    onAddFunds: (goalId: string, amount: number) => void;
    onDelete: (goalId: string) => void;
    userBalance: number;
}> = ({ goal, onAddFunds, onDelete, userBalance }) => {
    const progress = (goal.savedAmount / goal.targetAmount) * 100;

    const handleAddFunds = () => {
        const amountString = prompt(`¿Cuánto quieres abonar a "${goal.name}"?\nTu saldo es: ${formatCurrency(userBalance)}`);
        if (amountString) {
            const amount = parseFloat(amountString);
            if (!isNaN(amount) && amount > 0) {
                if (amount > userBalance) {
                    alert('No tienes saldo suficiente.');
                } else {
                    onAddFunds(goal.id, amount);
                }
            } else {
                alert('Por favor, ingresa un monto válido.');
            }
        }
    };
    
    return (
        <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-sm space-y-3">
            <div className="flex justify-between items-start">
                <h3 className="font-bold text-text-light dark:text-text-dark">{goal.name}</h3>
                 <motion.button whileTap={{ scale: 0.9 }} onClick={() => onDelete(goal.id)} className="p-1 text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                </motion.button>
            </div>
            <div>
                <div className="flex justify-between text-sm text-text-secondary-light dark:text-text-secondary-dark">
                    <span>{formatCurrency(goal.savedAmount)}</span>
                    <span>{formatCurrency(goal.targetAmount)}</span>
                </div>
                <div className="w-full bg-input-light dark:bg-input-dark rounded-full h-2.5 mt-1">
                    <motion.div
                        className="bg-primary-light dark:bg-primary-dark h-2.5 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>
             <motion.button whileTap={{ scale: 0.95 }} onClick={handleAddFunds} className="w-full py-2 text-sm text-white bg-primary-light dark:bg-primary-dark rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Abonar Dinero
            </motion.button>
        </motion.div>
    );
};


export const SavingsPage: React.FC<SavingsPageProps> = ({ currentUser, appData, setAppData, goBack }) => {
    const [showForm, setShowForm] = useState(false);
    const [goalName, setGoalName] = useState('');
    const [targetAmount, setTargetAmount] = useState('');

    const handleCreateGoal = (e: React.FormEvent) => {
        e.preventDefault();
        const numericAmount = parseFloat(targetAmount);
        if (goalName.trim() && !isNaN(numericAmount) && numericAmount > 0) {
            const newGoal: SavingGoal = {
                id: `sg${Date.now()}`,
                name: goalName,
                targetAmount: numericAmount,
                savedAmount: 0,
            };
            
            const updatedUsers = appData.users.map(u => u.id === currentUser.id ? { ...u, savingGoals: [...u.savingGoals, newGoal] } : u);
            setAppData({ ...appData, users: updatedUsers });

            setGoalName('');
            setTargetAmount('');
            setShowForm(false);
        }
    };

    const handleAddFunds = (goalId: string, amount: number) => {
        const newTransaction = {
            id: `t${Date.now()}`,
            type: TransactionType.SAVING,
            amount,
            date: new Date().toISOString(),
            description: `Abono a meta: ${currentUser.savingGoals.find(g => g.id === goalId)?.name}`
        };

        const updatedUsers = appData.users.map(u => {
            if (u.id === currentUser.id) {
                return {
                    ...u,
                    balance: u.balance - amount,
                    transactions: [...u.transactions, newTransaction],
                    savingGoals: u.savingGoals.map(g => g.id === goalId ? { ...g, savedAmount: g.savedAmount + amount } : g)
                };
            }
            return u;
        });

        setAppData({ ...appData, users: updatedUsers });
    };

    const handleDeleteGoal = (goalId: string) => {
       if (!confirm("¿Seguro que quieres eliminar esta meta? El dinero ahorrado volverá a tu saldo principal.")) return;

        const goalToDelete = currentUser.savingGoals.find(g => g.id === goalId);
        if (!goalToDelete) return;

        const fundsToReturn = goalToDelete.savedAmount;
        
        let newTransaction;
        if (fundsToReturn > 0) {
            newTransaction = {
                id: `t${Date.now()}`,
                type: TransactionType.INCOME,
                amount: fundsToReturn,
                date: new Date().toISOString(),
                description: `Devolución de meta: ${goalToDelete.name}`
            };
        }

        const updatedUsers = appData.users.map(u => {
            if (u.id === currentUser.id) {
                const updatedUser = {
                     ...u,
                    balance: u.balance + fundsToReturn,
                    savingGoals: u.savingGoals.filter(g => g.id !== goalId),
                    transactions: u.transactions
                };
                if(newTransaction) {
                    updatedUser.transactions = [...updatedUser.transactions, newTransaction];
                }
                return updatedUser;
            }
            return u;
        });

        setAppData({ ...appData, users: updatedUsers });
    };

  return (
    <>
      <Header title="Metas de Ahorro" onBack={goBack} />
      <PageWrapper>
        <div className="flex justify-end mb-4 -mt-2">
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setShowForm(!showForm)} className="flex items-center space-x-2 px-4 py-2 text-white bg-primary-light dark:bg-primary-dark rounded-lg font-semibold text-sm">
                <Plus size={18} />
                <span>{showForm ? 'Cancelar' : 'Crear Meta'}</span>
            </motion.button>
        </div>

        <AnimatePresence>
            {showForm && (
                <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleCreateGoal}
                    className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-sm mb-4 space-y-3 overflow-hidden"
                >
                    <input type="text" value={goalName} onChange={e => setGoalName(e.target.value)} placeholder="Nombre de la meta (ej. Vacaciones)" required className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark border border-border-light dark:border-border-dark rounded-lg"/>
                    <input type="number" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} placeholder="Monto objetivo" required className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark border border-border-light dark:border-border-dark rounded-lg"/>
                    <motion.button whileTap={{ scale: 0.95 }} type="submit" className="w-full py-2 text-white bg-green-500 rounded-lg font-semibold">Guardar Meta</motion.button>
                </motion.form>
            )}
        </AnimatePresence>

        <div className="space-y-4">
            {currentUser.savingGoals.length > 0 ? (
                currentUser.savingGoals.map(goal => (
                    <SavingGoalCard key={goal.id} goal={goal} onAddFunds={handleAddFunds} onDelete={handleDeleteGoal} userBalance={currentUser.balance} />
                ))
            ) : (
                <div className="flex flex-col items-center justify-center text-center text-text-secondary-light dark:text-text-secondary-dark pt-16">
                    <EmptySavings className="w-40 h-auto" />
                    <p className="mt-4">Aquí verás tus metas de ahorro.</p>
                </div>
            )}
        </div>
      </PageWrapper>
    </>
  );
};
