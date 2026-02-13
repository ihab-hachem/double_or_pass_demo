export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export interface GameState {
  balance: number;
  stake: number;
  multiplier: number;
  currentStep: number;
  bombIndex: number | null;
  selectedVault: number | null;
  gameStatus: GameStatus;
  remainingVaults: number[];
  potentialWin: number;
}

export const MULTIPLIERS = [1.4, 2.0, 3.0, 5.0, 10.0];

export const INITIAL_BALANCE = 1000;
