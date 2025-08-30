
import React from 'react';
import { User } from '../types';
import { PageWrapper } from '../components/common/PageWrapper';
import { Header } from '../components/common/Header';
import { motion } from 'framer-motion';

interface ReceiveMoneyPageProps {
  currentUser: User;
  goBack: () => void;
}

export const ReceiveMoneyPage: React.FC<ReceiveMoneyPageProps> = ({ currentUser, goBack }) => {
  return (
    <>
      <Header title="Recibir Dinero" onBack={goBack} />
      <PageWrapper>
        <div className="flex flex-col items-center text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: 'spring' }}
            className="bg-card-light dark:bg-card-dark p-6 rounded-2xl shadow-md"
          >
            <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
              Muestra este código QR para recibir una transferencia.
            </p>
            <div className="bg-white p-4 rounded-lg">
                <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ubipay:${currentUser.phone}`} 
                    alt="QR Code"
                    className="w-48 h-48 mx-auto"
                />
            </div>
          </motion.div>

          <div className="mt-8 w-full max-w-sm">
            <p className="text-text-secondary-light dark:text-text-secondary-dark">
                O comparte tu número de celular:
            </p>
            <p className="text-xl font-mono p-4 my-2 bg-secondary-light dark:bg-secondary-dark rounded-lg text-text-light dark:text-text-dark">
                {currentUser.phone}
            </p>
          </div>
        </div>
      </PageWrapper>
    </>
  );
};
