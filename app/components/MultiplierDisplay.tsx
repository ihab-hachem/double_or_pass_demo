'use client';

import { motion } from 'framer-motion';
import { MULTIPLIERS } from '../types';

interface MultiplierDisplayProps {
  currentStep: number;
  stake: number;
  potentialWin: number;
}

export default function MultiplierDisplay({
  currentStep,
  stake,
  potentialWin,
}: MultiplierDisplayProps) {
  const currentMultiplier = MULTIPLIERS[currentStep];
  const isHighMultiplier = currentMultiplier >= 5;

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-8">
      {/* Stake */}
      <div className="text-center">
        <div className="text-sm text-slate-400 mb-2 uppercase tracking-wider">
          Stake
        </div>
        <div className="text-2xl font-bold text-white">
          ${stake.toFixed(2)}
        </div>
      </div>

      {/* Multiplier */}
      <motion.div
        key={currentMultiplier}
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`text-center ${isHighMultiplier ? 'animate-pulse-glow' : ''}`}
      >
        <div className="text-sm text-slate-400 mb-2 uppercase tracking-wider">
          Multiplier
        </div>
        <motion.div
          animate={isHighMultiplier ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
          className={`text-5xl font-black font-display ${
            isHighMultiplier ? 'text-casino-gold neon-text' : 'text-casino-gold-light'
          }`}
        >
          {currentMultiplier.toFixed(1)}x
        </motion.div>
      </motion.div>

      {/* Potential Win */}
      <div className="text-center">
        <div className="text-sm text-slate-400 mb-2 uppercase tracking-wider">
          Potential Win
        </div>
        <motion.div
          key={potentialWin}
          initial={{ scale: 1.2, color: '#10b981' }}
          animate={{ scale: 1, color: '#fbbf24' }}
          transition={{ duration: 0.3 }}
          className="text-2xl font-bold text-casino-gold"
        >
          ${potentialWin.toFixed(2)}
        </motion.div>
      </div>
    </div>
  );
}
