'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameLayout from './components/GameLayout';
import VaultGrid from './components/VaultGrid';
import MultiplierDisplay from './components/MultiplierDisplay';
import ActionButtons from './components/ActionButtons';
import ResultModal from './components/ResultModal';
import LoadingScreen from './components/LoadingScreen';
import Notification from './components/Notification';
import { GameState, MULTIPLIERS, INITIAL_BALANCE } from './types';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    balance: INITIAL_BALANCE,
    stake: 0,
    multiplier: 0,
    currentStep: 0,
    bombIndex: null,
    selectedVault: null,
    gameStatus: 'idle',
    remainingVaults: [0, 1, 2, 3, 4],
    potentialWin: 0,
  });

  const [stakeInput, setStakeInput] = useState('10');
  const [isLoading, setIsLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [showActions, setShowActions] = useState(false);

  // Show notification at 5x multiplier
  useEffect(() => {
    if (gameState.currentStep === 3 && gameState.gameStatus === 'playing') {
      setShowNotification(true);
      const timer = setTimeout(() => setShowNotification(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [gameState.currentStep, gameState.gameStatus]);

  const startGame = () => {
    const stake = parseFloat(stakeInput);
    
    if (isNaN(stake) || stake <= 0) {
      alert('Please enter a valid stake amount');
      return;
    }

    if (stake > gameState.balance) {
      alert('Insufficient balance');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setGameState({
        ...gameState,
        stake,
        balance: gameState.balance - stake,
        gameStatus: 'playing',
        currentStep: 0,
        multiplier: MULTIPLIERS[0],
        bombIndex: Math.floor(Math.random() * 5),
        selectedVault: null,
        remainingVaults: [0, 1, 2, 3, 4],
        potentialWin: stake * MULTIPLIERS[0],
      });
      setIsLoading(false);
      setShowActions(false);
    }, 1500);
  };

  const handleVaultClick = (vaultIndex: number) => {
    if (gameState.gameStatus !== 'playing' || showActions) return;

    const isBomb = vaultIndex === gameState.bombIndex;

    setGameState({
      ...gameState,
      selectedVault: vaultIndex,
    });

    setTimeout(() => {
      if (isBomb) {
        // Player hit bomb - game over
        setGameState({
          ...gameState,
          gameStatus: 'lost',
          selectedVault: vaultIndex,
        });
      } else {
        // Safe vault - show actions
        const newRemainingVaults = gameState.remainingVaults.filter(
          (v) => v !== vaultIndex
        );
        setGameState({
          ...gameState,
          remainingVaults: newRemainingVaults,
          selectedVault: vaultIndex,
        });
        setShowActions(true);
      }
    }, 1000);
  };

  const handleDouble = () => {
    setShowActions(false);
    
    const nextStep = gameState.currentStep + 1;

    // Check if reached max multiplier (10x)
    if (nextStep >= MULTIPLIERS.length) {
      // Auto win at 10x
      const winAmount = gameState.stake * MULTIPLIERS[nextStep - 1];
      setGameState({
        ...gameState,
        balance: gameState.balance + winAmount,
        gameStatus: 'won',
        potentialWin: winAmount,
      });
      return;
    }

    // Continue to next step
    const newBombIndex = gameState.remainingVaults[
      Math.floor(Math.random() * gameState.remainingVaults.length)
    ];

    setGameState({
      ...gameState,
      currentStep: nextStep,
      multiplier: MULTIPLIERS[nextStep],
      bombIndex: newBombIndex,
      selectedVault: null,
      potentialWin: gameState.stake * MULTIPLIERS[nextStep],
    });
  };

  const handleCollect = () => {
    const winAmount = gameState.stake * gameState.multiplier;
    setGameState({
      ...gameState,
      balance: gameState.balance + winAmount,
      gameStatus: 'won',
      potentialWin: winAmount,
    });
    setShowActions(false);
  };

  const handlePlayAgain = () => {
    setGameState({
      ...gameState,
      stake: 0,
      multiplier: 0,
      currentStep: 0,
      bombIndex: null,
      selectedVault: null,
      gameStatus: 'idle',
      remainingVaults: [0, 1, 2, 3, 4],
      potentialWin: 0,
    });
    setShowActions(false);
  };

  return (
    <GameLayout balance={gameState.balance}>
      <div className="w-full max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Landing Screen */}
          {gameState.gameStatus === 'idle' && !isLoading && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center justify-center text-center"
            >
              {/* Title */}
              <motion.h1
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-6xl md:text-8xl font-black font-display text-casino-gold mb-4 neon-text"
              >
                Double or Pass
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-slate-300 mb-12 font-light"
              >
                How far will you go?
              </motion.p>

              {/* Stake Input */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="w-full max-w-md mb-8"
              >
                <label className="block text-sm text-slate-400 mb-3 uppercase tracking-wider">
                  Enter Stake
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-casino-gold">
                    $
                  </span>
                  <input
                    type="number"
                    value={stakeInput}
                    onChange={(e) => setStakeInput(e.target.value)}
                    className="w-full bg-slate-800/50 border-2 border-slate-700 rounded-xl px-12 py-4 text-2xl font-bold text-white focus:border-casino-gold focus:outline-none transition-colors"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>
                <p className="text-sm text-slate-500 mt-2">
                  Available: ${gameState.balance.toFixed(2)}
                </p>
              </motion.div>

              {/* Quick stake buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex gap-3 mb-8"
              >
                {[10, 50, 100, 250].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setStakeInput(amount.toString())}
                    disabled={amount > gameState.balance}
                    className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-300 hover:border-casino-gold hover:text-casino-gold transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    ${amount}
                  </button>
                ))}
              </motion.div>

              {/* Start Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startGame}
                className="relative overflow-hidden group w-full max-w-md"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-casino-gold-dark via-casino-gold to-casino-gold-light opacity-90 group-hover:opacity-100 transition-opacity gold-glow" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <div className="relative px-8 py-5 flex items-center justify-center gap-3">
                  <svg
                    className="w-6 h-6 text-slate-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-2xl font-black text-slate-900">Start Game</span>
                </div>
              </motion.button>

              {/* Multiplier Preview */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="mt-12 glass rounded-2xl px-8 py-6 border border-casino-gold/20"
              >
                <div className="text-sm text-slate-400 mb-3 uppercase tracking-wider">
                  Multiplier Ladder
                </div>
                <div className="flex gap-4 flex-wrap justify-center">
                  {MULTIPLIERS.map((mult, index) => (
                    <div
                      key={index}
                      className="text-center px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700"
                    >
                      <div className="text-xs text-slate-500 mb-1">Step {index + 1}</div>
                      <div className="text-lg font-bold text-casino-gold">{mult}x</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Loading Screen */}
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingScreen />
            </motion.div>
          )}

          {/* Game Screen */}
          {gameState.gameStatus === 'playing' && !isLoading && (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full"
            >
              <MultiplierDisplay
                currentStep={gameState.currentStep}
                stake={gameState.stake}
                potentialWin={gameState.potentialWin}
              />

              <VaultGrid
                remainingVaults={gameState.remainingVaults}
                selectedVault={gameState.selectedVault}
                bombIndex={gameState.bombIndex}
                onVaultClick={handleVaultClick}
                disabled={showActions}
              />

              <ActionButtons
                onDouble={handleDouble}
                onCollect={handleCollect}
                showActions={showActions}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result Modal */}
        <ResultModal
          show={gameState.gameStatus === 'won' || gameState.gameStatus === 'lost'}
          isWin={gameState.gameStatus === 'won'}
          amount={
            gameState.gameStatus === 'won'
              ? gameState.potentialWin
              : gameState.stake
          }
          onPlayAgain={handlePlayAgain}
        />

        {/* Notification */}
        <Notification
          show={showNotification}
          message="🔥 You've reached 5x! High risk, high reward!"
        />
      </div>
    </GameLayout>
  );
}
