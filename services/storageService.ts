
import { INITIAL_DATA } from '../constants';
import { AppData, Theme } from '../types';

const DATA_KEY = 'ubipay_data';
const THEME_KEY = 'ubipay_theme';
const SESSION_KEY = 'ubipay_session_user_id';

export const storageService = {
  initializeData: (): void => {
    if (!localStorage.getItem(DATA_KEY)) {
      localStorage.setItem(DATA_KEY, JSON.stringify(INITIAL_DATA));
    }
  },

  getAppData: (): AppData => {
    const data = localStorage.getItem(DATA_KEY);
    return data ? JSON.parse(data) : INITIAL_DATA;
  },

  saveAppData: (data: AppData): void => {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  },

  getTheme: (): Theme => {
    const theme = localStorage.getItem(THEME_KEY);
    return (theme as Theme) || 'light';
  },

  setTheme: (theme: Theme): void => {
    localStorage.setItem(THEME_KEY, theme);
  },
  
  setActiveUser: (userId: string): void => {
    sessionStorage.setItem(SESSION_KEY, userId);
  },

  getActiveUserId: (): string | null => {
    return sessionStorage.getItem(SESSION_KEY);
  },

  clearActiveUser: (): void => {
    sessionStorage.removeItem(SESSION_KEY);
  },
};
