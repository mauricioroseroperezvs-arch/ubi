
export interface SavingGoal {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  investments: Investment[];
  transactions: Transaction[];
  savingGoals: SavingGoal[];
  password?: string;
  profilePicture?: string;
}

export interface Investment {
  id: string;
  packageId: string;
  amount: number;
  startDate: string;
  initialProfitability: number;
}

export enum TransactionType {
  INCOME = 'INCOME',
  OUTCOME = 'OUTCOME',
  INVESTMENT = 'INVESTMENT',
  SAVING = 'SAVING',
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: string;
  description: string;
}

export interface InvestmentPackage {
  id: string;
  name: string;
  minAmount: number;
  profitability: number;
  type: 'Fija' | 'Variable';
}

export interface AppData {
  users: User[];
  investmentPackages: InvestmentPackage[];
}

export enum Page {
  DASHBOARD,
  SEND,
  RECEIVE,
  INVEST,
  HISTORY,
  PROFILE,
  SAVINGS,
}

export type Theme = 'light' | 'dark';