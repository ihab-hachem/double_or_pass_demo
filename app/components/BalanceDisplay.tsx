'use client';

import { motion } from 'framer-motion';

interface BalanceDisplayProps {
  balance: number;
}

export default function BalanceDisplay({ balance }: BalanceDisplayProps) {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-6 right-6 z-50"
    >
      <div className="glass gold-glow rounded-2xl px-6 py-3 border-2 border-casino-gold/30">
        <div className="text-xs text-casino-gold-light mb-1 font-medium tracking-wider uppercase">
          Balance
        </div>
        <motion.div
          key={balance}
          initial={{ scale: 1.2, color: '#fcd34d' }}
          animate={{ scale: 1, color: '#fbbf24' }}
          transition={{ duration: 0.3 }}
          className="text-2xl font-bold font-display text-casino-gold"
        >
          ${balance.toFixed(2)}
        </motion.div>
      </div>
    </motion.div>
  );
}
