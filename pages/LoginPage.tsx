
import React, { useState } from 'react';
import { UbiPayLogo } from '../components/icons/UbiPayLogo';
import { motion, AnimatePresence } from 'framer-motion';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterDetails extends LoginCredentials {
  name: string;
  phone: string;
}

interface LoginPageProps {
  onLoginAttempt: (credentials: LoginCredentials) => { success: boolean, error?: string };
  onRegisterAttempt: (details: RegisterDetails) => { success: boolean, error?: string };
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginAttempt, onRegisterAttempt }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = onLoginAttempt({ email, password });
    if (!result.success) {
      setError(result.error || 'Ocurrió un error inesperado.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = onRegisterAttempt({ name, email, phone, password });
     if (!result.success) {
      setError(result.error || 'Ocurrió un error inesperado.');
    }
  };
  
  const FormContent = () => (
    isLogin ? (
      <form onSubmit={handleLogin} className="space-y-6">
        <h2 className="text-2xl font-bold text-center text-text-light dark:text-text-dark">Iniciar Sesión</h2>
        <div>
          <input type="email" placeholder="Correo Electrónico" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark" />
        </div>
        <div>
          <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark" />
        </div>
        <motion.button whileTap={{ scale: 0.95 }} type="submit" className="w-full py-3 text-white bg-primary-light dark:bg-primary-dark rounded-lg font-semibold hover:opacity-90 transition-opacity">
          Entrar
        </motion.button>
      </form>
    ) : (
      <form onSubmit={handleRegister} className="space-y-4">
        <h2 className="text-2xl font-bold text-center text-text-light dark:text-text-dark">Crear Cuenta</h2>
        <div>
          <input type="text" placeholder="Nombre Completo" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark" />
        </div>
        <div>
          <input type="email" placeholder="Correo Electrónico" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark" />
        </div>
         <div>
          <input type="tel" placeholder="Número de Celular" value={phone} onChange={e => setPhone(e.target.value)} required className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark" />
        </div>
        <div>
          <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3 bg-input-light dark:bg-input-dark text-text-light dark:text-text-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark border border-border-light dark:border-border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark" />
        </div>
        <motion.button whileTap={{ scale: 0.95 }} type="submit" className="w-full py-3 text-white bg-primary-light dark:bg-primary-dark rounded-lg font-semibold hover:opacity-90 transition-opacity">
          Registrarse
        </motion.button>
      </form>
    )
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background-light dark:bg-background-dark p-4">
      <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
        <UbiPayLogo className="w-48 h-auto mb-8" />
      </motion.div>

      <motion.div 
        initial={{ y: 50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-md bg-card-light dark:bg-card-dark p-8 rounded-2xl shadow-lg"
      >
        {error && <p className="text-red-500 text-center mb-4 text-sm">{error}</p>}
        
        <AnimatePresence mode="wait">
            <motion.div
                key={isLogin ? 'login' : 'register'}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.3 }}
            >
                <FormContent />
            </motion.div>
        </AnimatePresence>
        
        <p className="mt-6 text-center text-text-secondary-light dark:text-text-secondary-dark">
          {isLogin ? "¿No tienes cuenta? " : "¿Ya tienes cuenta? "}
          <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="font-semibold text-primary-light dark:text-primary-dark hover:underline">
            {isLogin ? "Regístrate" : "Inicia Sesión"}
          </button>
        </p>
      </motion.div>
    </div>
  );
};
