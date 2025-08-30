
import { AppData, TransactionType } from './types';

export const INITIAL_DATA: AppData = {
  users: [
    {
      id: "u001",
      name: "Mauro Rodríguez",
      email: "mauro@gmail.com",
      phone: "3001234567",
      password: "password123",
      balance: 1200000,
      investments: [],
      savingGoals: [],
      transactions: [
        { id: 't001', type: TransactionType.INCOME, amount: 1500000, date: new Date(Date.now() - 86400000 * 5).toISOString(), description: 'Salario' },
        { id: 't002', type: TransactionType.OUTCOME, amount: 300000, date: new Date(Date.now() - 86400000 * 2).toISOString(), description: 'Compra online' }
      ],
      profilePicture: 'https://picsum.photos/seed/mauro/200'
    },
    {
      id: "u002",
      name: "Andrea Pérez",
      email: "andrea@gmail.com",
      phone: "3209876543",
      password: "password123",
      balance: 800000,
      investments: [],
      savingGoals: [],
      transactions: [
        { id: 't003', type: TransactionType.INCOME, amount: 1000000, date: new Date(Date.now() - 86400000 * 6).toISOString(), description: 'Salario' },
        { id: 't004', type: TransactionType.OUTCOME, amount: 200000, date: new Date(Date.now() - 86400000 * 1).toISOString(), description: 'Cena con amigos' }
      ],
      profilePicture: 'https://picsum.photos/seed/andrea/200'
    }
  ],
  investmentPackages: [
    {
      id: "p001",
      name: "Inversión Rápida 30D",
      minAmount: 50000,
      profitability: 4.5,
      type: "Fija"
    },
    {
      id: "p002",
      name: "Fondo Cripto Express",
      minAmount: 100000,
      profitability: 7.8,
      type: "Variable"
    },
    {
      id: "p003",
      name: "Acciones Internacionales",
      minAmount: 150000,
      profitability: 6.2,
      type: "Variable"
    }
  ]
};