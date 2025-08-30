
import React, { useState } from 'react';
import { User, AppData, TransactionType } from '../types';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components/common/PageWrapper';
import { Header } from '../components/common/Header';

interface SendMoneyPageProps {
  currentUser: User;
  appData: AppData;
  setAppData: React.Dispatch<React.SetStateAction<AppData>>;
  goBack: () => void;
}

export const SendMoneyPage: React.FC<SendMoneyPageProps> = ({ currentUser, appData, setAppData, goBack }) => {
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState(1); // 1: Form, 2: Confirm, 3: Success
  const [recipient, setRecipient] = useState<User | null>(null);
  const [error, setError] = useState('');

  const handleNext = () => {
    setError('');
    const recipientUser = appData.users.find(u => u.phone === phone && u.id !== currentUser.id);
    const numericAmount = parseFloat(amount);

    if (!recipientUser) {
      setError('El número de teléfono no está registrado o es el tuyo.');
      return;
    }
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Ingresa un monto válido.');
      return;
    }
    if (numericAmount > currentUser.balance) {
      setError('No tienes saldo suficiente para esta transferencia.');
      return;
    }

    setRecipient(recipientUser);
    setStep(2);
  };

  const handleConfirm = () => {
    if (!recipient) return;
    const numericAmount = parseFloat(amount);

    const updatedUsers = appData.users.map(u => {
      if (u.id === currentUser.id) {
        return {
          ...u,
          balance: u.balance - numericAmount,
          transactions: [...u.transactions, {
            id: `t${Date.now()}`,
            type: TransactionType.OUTCOME,
            amount: numericAmount,
            date: new Date().toISOString(),
            description: `Envío a ${recipient.name}`
          }]
        };
      }
      if (u.id === recipient.id) {
        return {
          ...u,
          balance: u.balance + numericAmount,
          transactions: [...u.transactions, {
            id: `t${Date.now()}`,
            type: TransactionType.INCOME,
            amount: numericAmount,
            date: new Date().toISOString(),
            description: `Recibido de ${currentUser.name}`
          }]
        };
      }
      return u;
    });

    setAppData({ ...appData, users: updatedUsers });
    setStep(3);
  };
  
  const formatCurrency = (value: number) => value.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });

  return (
    <>
      <Header title="Enviar Dinero" onBack={step === 1 ? goBack : () => setStep(step - 1)} />
      <PageWrapper>
        <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl shadow-md">
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="space-y-4">
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Número de celular del destinatario" className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark" />
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Monto a enviar" className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark" />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <motion.button whileTap={{ scale: 0.95 }} onClick={handleNext} className="w-full py-3 text-white bg-primary-light dark:bg-primary-dark rounded-lg font-semibold hover:opacity-90 transition-opacity">
                  Siguiente
                </motion.button>
              </div>
            </motion.div>
          )}
          {step === 2 && recipient && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <h2 className="text-xl font-semibold mb-2 text-text-light dark:text-text-dark">Confirmar Transferencia</h2>
              <img src={recipient.profilePicture} alt={recipient.name} className="w-20 h-20 rounded-full mx-auto my-4"/>
              <p className="text-text-secondary-light dark:text-text-secondary-dark">Enviarás</p>
              <p className="text-3xl font-bold my-2 text-text-light dark:text-text-dark">{formatCurrency(parseFloat(amount))}</p>
              <p className="text-text-secondary-light dark:text-text-secondary-dark">a</p>
              <p className="text-lg font-semibold text-text-light dark:text-text-dark">{recipient.name}</p>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{recipient.phone}</p>
              <motion.button whileTap={{ scale: 0.95 }} onClick={handleConfirm} className="w-full mt-6 py-3 text-white bg-primary-light dark:bg-primary-dark rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Confirmar Envío
              </motion.button>
            </motion.div>
          )}
          {step === 3 && (
             <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
               <div className="w-24 h-24 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
               </div>
               <h2 className="text-xl font-semibold text-text-light dark:text-text-dark">¡Envío Exitoso!</h2>
               <p className="text-text-secondary-light dark:text-text-secondary-dark mt-2">Se ha transferido {formatCurrency(parseFloat(amount))} a {recipient?.name}.</p>
               <motion.button whileTap={{ scale: 0.95 }} onClick={goBack} className="w-full mt-6 py-3 text-white bg-primary-light dark:bg-primary-dark rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Volver al Inicio
              </motion.button>
             </motion.div>
          )}
        </div>
      </PageWrapper>
    </>
  );
};
