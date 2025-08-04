import { subDays, format } from 'date-fns';

export interface GameState {
  id: string;
  name: string;
}

export interface Result {
  date: string; // YYYY-MM-DD
  stateId: string;
  winningNumber: number | null;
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
