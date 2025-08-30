
import React, { useState, useEffect, useMemo } from 'react';
import { storageService } from './services/storageService';
import { AppData, User, Page, Theme, TransactionType } from './types';
import { LoginPage, LoginCredentials, RegisterDetails } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { SendMoneyPage } from './pages/SendMoneyPage';
import { ReceiveMoneyPage } from './pages/ReceiveMoneyPage';
import { InvestmentsPage } from './pages/InvestmentsPage';
import { HistoryPage } from './pages/HistoryPage';
import { ProfilePage } from './pages/ProfilePage';
import { SavingsPage } from './pages/SavingsPage';
import { BottomNav } from './components/common/BottomNav';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [appData, setAppData] = useState<AppData>(() => {
    storageService.initializeData();
    return storageService.getAppData();
  });
  const [activeUserId, setActiveUserId] = useState<string | null>(storageService.getActiveUserId());
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);
  const [theme, setTheme] = useState<Theme>(storageService.getTheme());

  const currentUser = useMemo(() => {
    if (!activeUserId) return null;
    return appData.users.find(u => u.id === activeUserId) || null;
  }, [appData.users, activeUserId]);

  useEffect(() => {
    storageService.saveAppData(appData);
  }, [appData]);
  
  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    storageService.setTheme(theme);
  }, [theme]);
  
  const handleLoginAttempt = (credentials: LoginCredentials): { success: boolean; error?: string } => {
    const user = appData.users.find(u => u.email === credentials.email && u.password === credentials.password);
    if (user) {
      storageService.setActiveUser(user.id);
      setActiveUserId(user.id);
      setCurrentPage(Page.DASHBOARD);
      return { success: true };
    }
    return { success: false, error: 'Credenciales inválidas. Inténtalo de nuevo.' };
  };
  
  const handleRegisterAttempt = (details: RegisterDetails): { success: boolean; error?: string } => {
      if (appData.users.some(u => u.email === details.email)) {
          return { success: false, error: 'El correo electrónico ya está en uso.' };
      }
      if (appData.users.some(u => u.phone === details.phone)) {
          return { success: false, error: 'El número de teléfono ya está en uso.' };
      }

      const newUser: User = {
        id: `u${Date.now()}`,
        name: details.name,
        email: details.email,
        phone: details.phone,
        password: details.password,
        balance: 20000, // Welcome bonus
        investments: [],
        savingGoals: [],
        transactions: [{
          id: `t${Date.now()}`,
          type: TransactionType.INCOME,
          amount: 20000,
          date: new Date().toISOString(),
          description: 'Bono de bienvenida UbiPay'
        }],
        profilePicture: `https://i.pravatar.cc/150?u=${details.email}`
      };
      
      setAppData(prevData => ({ ...prevData, users: [...prevData.users, newUser] }));
      storageService.setActiveUser(newUser.id);
      setActiveUserId(newUser.id);
      setCurrentPage(Page.DASHBOARD);
      return { success: true };
  };


  const handleLogout = () => {
    storageService.clearActiveUser();
    setActiveUserId(null);
  };
  
  let pageToRender;
  if (currentUser) {
    switch (currentPage) {
      case Page.DASHBOARD:
        pageToRender = <DashboardPage key={Page.DASHBOARD} user={currentUser} setPage={setCurrentPage} />;
        break;
      case Page.SEND:
        pageToRender = <SendMoneyPage key={Page.SEND} currentUser={currentUser} appData={appData} setAppData={setAppData} goBack={() => setCurrentPage(Page.DASHBOARD)} />;
        break;
      case Page.RECEIVE:
        pageToRender = <ReceiveMoneyPage key={Page.RECEIVE} currentUser={currentUser} goBack={() => setCurrentPage(Page.DASHBOARD)} />;
        break;
      case Page.INVEST:
        pageToRender = <InvestmentsPage key={Page.INVEST} currentUser={currentUser} appData={appData} setAppData={setAppData} goBack={() => setCurrentPage(Page.DASHBOARD)} />;
        break;
      case Page.HISTORY:
        pageToRender = <HistoryPage key={Page.HISTORY} user={currentUser} goBack={() => setCurrentPage(Page.DASHBOARD)} />;
        break;
      case Page.PROFILE:
        pageToRender = <ProfilePage key={Page.PROFILE} currentUser={currentUser} appData={appData} setAppData={setAppData} onLogout={handleLogout} theme={theme} setTheme={setTheme} goBack={() => setCurrentPage(Page.DASHBOARD)} />;
        break;
      case Page.SAVINGS:
        pageToRender = <SavingsPage key={Page.SAVINGS} currentUser={currentUser} appData={appData} setAppData={setAppData} goBack={() => setCurrentPage(Page.DASHBOARD)} />;
        break;
      default:
        pageToRender = <DashboardPage key={Page.DASHBOARD} user={currentUser} setPage={setCurrentPage} />;
    }
  }


  return (
    <div className={`min-h-screen font-sans bg-background-light dark:bg-background-dark transition-colors duration-300`}>
      {!currentUser ? (
        <LoginPage onLoginAttempt={handleLoginAttempt} onRegisterAttempt={handleRegisterAttempt} />
      ) : (
        <main className="flex flex-col min-h-screen pb-16 md:pb-0">
          <AnimatePresence mode="wait">
            {pageToRender}
          </AnimatePresence>
          <BottomNav activePage={currentPage} setPage={setCurrentPage} />
        </main>
      )}
    </div>
  );
};

export default App;