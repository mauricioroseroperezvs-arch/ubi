
import React, { useState, useEffect } from 'react';
import { User, AppData, Theme } from '../types';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components/common/PageWrapper';
import { Header } from '../components/common/Header';
import { Sun, Moon, Edit, Save } from 'lucide-react';

interface ProfilePageProps {
  currentUser: User;
  appData: AppData;
  setAppData: React.Dispatch<React.SetStateAction<AppData>>;
  onLogout: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  goBack: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ currentUser, appData, setAppData, onLogout, theme, setTheme, goBack }) => {
  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setName(currentUser.name);
    setPhone(currentUser.phone);
  }, [currentUser]);

  const handleSave = () => {
    const updatedUsers = appData.users.map(u =>
      u.id === currentUser.id ? { ...u, name, phone } : u
    );
    setAppData({ ...appData, users: updatedUsers });
    setIsEditing(false);
  };
  
  const toggleTheme = () => {
      const newTheme = theme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
  }

  return (
    <>
      <Header title="Perfil y Ajustes" onBack={goBack} />
      <PageWrapper>
        <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl shadow-md text-center">
          <img src={currentUser.profilePicture} alt="Perfil" className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary-light dark:border-primary-dark" />
          
          {isEditing ? (
            <div className="space-y-4">
              <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full text-center text-2xl font-bold bg-transparent focus:outline-none text-text-light dark:text-text-dark border-b-2 border-border-light dark:border-border-dark focus:border-primary-light dark:focus:border-primary-dark transition-colors" />
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full text-center text-text-secondary-light dark:text-text-secondary-dark bg-transparent focus:outline-none border-b-2 border-border-light dark:border-border-dark focus:border-primary-light dark:focus:border-primary-dark transition-colors" />
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">{name}</h2>
              <p className="text-text-secondary-light dark:text-text-secondary-dark">{currentUser.email}</p>
              <p className="text-text-secondary-light dark:text-text-secondary-dark">{phone}</p>
            </div>
          )}
        </div>
        
        <div className="mt-6 bg-card-light dark:bg-card-dark p-4 rounded-2xl shadow-md flex justify-between items-center">
          <span className="font-semibold text-text-light dark:text-text-dark">Editar Perfil</span>
           <motion.button whileTap={{ scale: 0.95 }} onClick={isEditing ? handleSave : () => setIsEditing(true)} className={`px-4 py-2 rounded-lg font-semibold flex items-center space-x-2 ${isEditing ? 'bg-green-500 text-white' : 'bg-secondary-light dark:bg-secondary-dark text-primary-light dark:text-primary-dark'}`}>
              {isEditing ? <><Save size={18}/> <span>Guardar</span></> : <><Edit size={18}/> <span>Editar</span></>}
            </motion.button>
        </div>

        <div className="mt-6 bg-card-light dark:bg-card-dark p-4 rounded-2xl shadow-md flex justify-between items-center">
          <span className="font-semibold text-text-light dark:text-text-dark">Modo Oscuro</span>
          <button onClick={toggleTheme} className="w-14 h-8 rounded-full bg-secondary-light dark:bg-secondary-dark flex items-center p-1 transition-colors">
              <motion.div layout className={`w-6 h-6 rounded-full flex items-center justify-center ${theme === 'dark' ? 'ml-6 bg-primary-dark' : 'bg-primary-light'}`}>
                 {theme === 'dark' ? <Moon size={16} className="text-white"/> : <Sun size={16} className="text-white"/>}
              </motion.div>
          </button>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onLogout}
          className="w-full mt-8 py-3 text-red-500 bg-red-100 dark:bg-red-900/50 dark:text-red-400 rounded-lg font-semibold hover:bg-red-200 dark:hover:bg-red-900 transition-colors"
        >
          Cerrar Sesión
        </motion.button>
      </PageWrapper>
    </>
  );
};
