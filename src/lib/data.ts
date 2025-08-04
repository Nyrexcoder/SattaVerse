import { subDays, format, subMinutes } from 'date-fns';

export interface GameState {
  id: string;
  name: string;
}

export interface Result {
  date: string; // YYYY-MM-DD
  stateId: string;
  winningNumber: number | null;
}

export interface Wallet {
  balance: number;
  currency: string;
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string; // ISO 8601 format
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string; // Partially masked
  ifsc: string;
  isPrimary: boolean;
}


export const gameStates: GameState[] = [
  { id: 'delhi-bazar', name: 'Delhi Bazar' },
  { id: 'mumbai-royal', name: 'Mumbai Royal' },
  { id: 'kolkata-knight', name: 'Kolkata Knight' },
  { id: 'chennai-kings', name: 'Chennai Kings' },
  { id: 'pune-central', name: 'Pune Central' },
  { id: 'jaipur-city', name: 'Jaipur City' },
];

const today = new Date();
const yesterday = subDays(today, 1);

const generatePastResults = (): Result[] => {
  const results: Result[] = [];
  for (let i = 2; i < 30; i++) {
    const date = subDays(today, i);
    gameStates.forEach(state => {
      results.push({
        date: format(date, 'yyyy-MM-dd'),
        stateId: state.id,
        winningNumber: Math.floor(Math.random() * 100) + 1,
      });
    });
  }
  return results;
};


export const results: Result[] = [
  // Today's Results (partially declared)
  { date: format(today, 'yyyy-MM-dd'), stateId: 'delhi-bazar', winningNumber: Math.floor(Math.random() * 100) + 1 },
  { date: format(today, 'yyyy-MM-dd'), stateId: 'mumbai-royal', winningNumber: null },
  { date: format(today, 'yyyy-MM-dd'), stateId: 'kolkata-knight', winningNumber: Math.floor(Math.random() * 100) + 1 },
  { date: format(today, 'yyyy-MM-dd'), stateId: 'chennai-kings', winningNumber: null },
  { date: format(today, 'yyyy-MM-dd'), stateId: 'pune-central', winningNumber: null },
  { date: format(today, 'yyyy-MM-dd'), stateId: 'jaipur-city', winningNumber: Math.floor(Math.random() * 100) + 1 },

  // Yesterday's Results
  ...gameStates.map(state => ({
    date: format(yesterday, 'yyyy-MM-dd'),
    stateId: state.id,
    winningNumber: Math.floor(Math.random() * 100) + 1,
  })),

  // Historical Results
  ...generatePastResults(),
];

// Wallet and Transaction Data
export const walletData: Wallet = {
  balance: 1250.75,
  currency: 'INR',
};

export const transactionsData: Transaction[] = [
  { id: 'txn1', type: 'credit', amount: 500, description: 'Added via UPI', date: new Date().toISOString() },
  { id: 'txn2', type: 'debit', amount: 100, description: 'Bet on Delhi Bazar', date: subMinutes(new Date(), 30).toISOString() },
  { id: 'txn3', type: 'debit', amount: 50, description: 'Bet on Mumbai Royal', date: subDays(new Date(), 1).toISOString() },
  { id: 'txn4', type: 'credit', amount: 2000, description: 'Winnings from Kolkata Knight', date: subDays(new Date(), 2).toISOString() },
  { id: 'txn5', type: 'debit', amount: 1000, description: 'Withdrawal to Bank', date: subDays(new Date(), 3).toISOString() },
];

export const bankAccountsData: BankAccount[] = [
  { id: 'bank1', bankName: 'State Bank of India', accountNumber: 'XXXX-XXXX-1234', ifsc: 'SBIN0001234', isPrimary: true },
  { id: 'bank2', bankName: 'HDFC Bank', accountNumber: 'XXXX-XXXX-5678', ifsc: 'HDFC0005678', isPrimary: false },
];
